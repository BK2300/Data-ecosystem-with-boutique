"""Render the BPMN models to SVG with bpmn-js (the library behind bpmn.io and Camunda Modeler), so GitHub can show them.

usage: python render.py ../../docs/03-architecture/bpmn [--png OUT_DIR]

Every *.bpmn file in the folder gets a *.svg next to it. The script stops with an error if bpmn-js reports a problem
while reading a model. Run `npx bpmnlint <file>` in this folder first to check the models against the BPMN rules.
Needs `npm install` in this folder and Playwright for Python (see apps/webshop/requirements-dev.txt).
"""
import pathlib
import sys

from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
LIB = HERE / "node_modules" / "bpmn-js" / "dist" / "bpmn-viewer.production.min.js"

READ = """async xml => {
  const v = new BpmnJS({ container: '#c' });
  try {
    const { warnings } = await v.importXML(xml);
    const { svg } = await v.saveSVG();
    return { svg, warnings: warnings.map(w => w.message) };
  } catch (e) {
    return { error: String(e), warnings: (e.warnings || []).map(w => w.message) };
  } finally { v.destroy(); }
}"""


def main():
    folder = pathlib.Path(sys.argv[1]).resolve()
    png = pathlib.Path(sys.argv[sys.argv.index("--png") + 1]).resolve() if "--png" in sys.argv else None
    files = sorted(folder.glob("*.bpmn"))
    if not files:
        sys.exit(f"no .bpmn files in {folder}")
    bad = 0
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": 1600, "height": 1000})
        pg.set_content('<div id="c" style="width:3000px;height:2000px"></div>')
        pg.add_script_tag(path=str(LIB))
        for f in files:
            r = pg.evaluate(READ, f.read_text(encoding="utf-8"))
            if r.get("error") or r["warnings"]:
                bad += 1
                print(f"FAIL {f.name}: {r.get('error', '')} {r['warnings']}")
                continue
            svg = f.with_suffix(".svg")
            svg.write_text(r["svg"], encoding="utf-8")
            print(f"ok   {f.name} -> {svg.name}")
            if png:
                png.mkdir(parents=True, exist_ok=True)
                shot = b.new_page(device_scale_factor=1.5)
                shot.set_content(f'<body style="margin:0;background:#fff">{r["svg"]}</body>')
                shot.locator("svg").first.screenshot(path=str(png / f.with_suffix(".png").name))
                shot.close()
        b.close()
    sys.exit(1 if bad else 0)


if __name__ == "__main__":
    main()
