"""Collect every Danish text the shop shows (text, placeholder, aria-label, title, alt, page titles) by running
the full flow test with a collector attached, then visiting every page and dialog.

usage: python scripts/i18n_harvest.py PREVIEW_HTML [OUT.json] [--lang en]
       (default OUT: site/i18n/harvest-da.json; with --lang en it lists what is still Danish)"""
import json
import os
import pathlib
import sys

args = [x for x in sys.argv[1:] if not x.startswith("--") and x != "en"]
html = args[0]
out = args[1] if len(args) > 1 else str(pathlib.Path(__file__).resolve().parents[1] / "site/i18n/harvest-da.json")
EN = "--lang" in sys.argv
H = {}

COLLECT = r"""(()=>{
 const S=new Set();let q=[],tm=0;
 const push=(s,k)=>{s=s.replace(/\s+/g,' ').trim();if(!s||!/[a-zA-ZæøåÆØÅ]/.test(s))return;const key=k+s;if(S.has(key))return;S.add(key);q.push([k,s,location.hash]);if(!tm)tm=setTimeout(flush,30)};
 const flush=()=>{tm=0;const a=q;q=[];if(a.length&&window.__hv)window.__hv(a)};
 const bad='script,style,.admw,#odl,.notr';
 const skip=el=>!el||!!el.closest(bad);
 const A=['placeholder','aria-label','title','alt'];
 const scan=root=>{
  if(root.nodeName=='TITLE')return;
  if(root.nodeType==3){if(!skip(root.parentElement))push(root.nodeValue,'t');return}
  if(root.nodeType!=1||skip(root))return;
  for(const el of [root,...root.querySelectorAll('*')]){if(el.closest(bad))continue;
   for(const a of A){const v=el.getAttribute(a);if(v)push(v,'a')}
   for(const n of el.childNodes)if(n.nodeType==3)push(n.nodeValue,'t')}
 };
 const start=()=>{scan(document.body);push(document.title,'T');
  /* read the nodes a moment later, so a translation made in the same moment is what we see */
  let pend=new Set();const later=()=>{const a=[...pend];pend=new Set();a.forEach(n=>n.isConnected&&scan(n));push(document.title,'T')};
  new MutationObserver(ms=>{for(const m of ms){
   if(m.type=='childList'){if(m.target.nodeName=='TITLE'){pend.add(m.target);continue}m.addedNodes.forEach(n=>pend.add(n))}
   else if(m.type=='characterData'){if(m.target.parentElement&&m.target.parentElement.nodeName=='TITLE')pend.add(m.target);else pend.add(m.target)}
   else if(m.type=='attributes')pend.add(m.target)}
   setTimeout(later,0)})
  .observe(document,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:A});
  setInterval(flush,200)};
 document.readyState=='loading'?document.addEventListener('DOMContentLoaded',start):start();
})();"""

src = (pathlib.Path(__file__).resolve().parents[1] / "tests/ui/flow.py").read_text()
src = src.replace('html = sys.argv[1]', 'html = HTML')
if EN:
    src = src.replace(""":has-text('Tak for alt')""", ":first-child")
hook = ('    _ctx = b.new_context(viewport={"width": 1280, "height": 900}, locale="da-DK", timezone_id="Europe/Copenhagen")\n'
        '    _ctx.expose_binding("__hv", lambda s, a: [H.setdefault((k, t), h) for k, t, h in a])\n'
        '    _ctx.add_init_script(COLLECT)\n'
        + ('    _ctx.add_init_script("try{localStorage.setItem(\'bh-lang\',\'en\')}catch(_){}")\n' if EN else '') +
        '    pg = _ctx.new_page()\n')
old = '    pg = b.new_context(viewport={"width": 1280, "height": 900}, locale="da-DK", timezone_id="Europe/Copenhagen").new_page()\n'
assert old in src
src = src.replace(old, hook)
EXTRA = r'''
    # ---- extra visits: every page, menus, dialogs, error states
    def v(h, ms=350):
        pg.goto(url + h); pg.wait_for_timeout(ms)
    routes = pg.evaluate("Object.keys(COL)") + ["", "sadan", "kasse", "faq", "handelsbetingelser", "privatliv", "om", "gaver", "erhverv", "bryllup-snak", "tak", "findesikke"]
    for r in routes:
        v("#/" + r)
    for i in pg.evaluate("P.map(p=>p.id)"):
        v(f"#/p/{i}", 250)
        if pg.locator("#addb").count():
            pg.click("#addb"); pg.wait_for_timeout(250)
            pg.keyboard.press("Escape"); pg.wait_for_timeout(100)
    v("#/")
    pg.set_viewport_size({"width": 390, "height": 800}); pg.wait_for_timeout(200)
    if pg.locator("#mbtn").is_visible():
        pg.click("#mbtn"); pg.wait_for_timeout(300); pg.keyboard.press("Escape")
    pg.set_viewport_size({"width": 1280, "height": 900})
    v("#/gaver", 500)
    for a in pg.evaluate("[...document.querySelectorAll('.acard[data-a]')].map(e=>e.dataset.a)"):
        pg.click(f".acard[data-a='{a}']"); pg.wait_for_timeout(250)
        if pg.locator("#aok").is_visible():
            pg.click("#aok"); pg.wait_for_timeout(250)
        pg.keyboard.press("Escape"); pg.wait_for_timeout(150)
        v("#/gaver", 300)
    # checkout in each mode, sent empty to show every error
    for pid in (2, 8):
        pg.evaluate("localStorage.removeItem('bh-cart')"); v(f"#/p/{pid}")
        pg.click("#addb"); pg.wait_for_timeout(300)
        if pg.locator("#dlgo").is_visible():
            pg.click("#dlgo"); pg.wait_for_timeout(500)
        for sel in ("input[name=lv][value=afh]", "input[name=lv][value=lev]", "input[name=ct][value=bis]", "input[name=ct][value=hjem]"):
            if pg.locator(sel).count():
                pg.check(sel, force=True); pg.wait_for_timeout(200)
                pg.click("button.pay"); pg.wait_for_timeout(300)
        for pc in ("9999", "2300", "2750", "8000"):
            if pg.locator("#rp").count():
                pg.fill("#rp", pc); pg.wait_for_timeout(150)
    v("#/bryllup-snak", 400)
    if pg.locator("#wf button").count():
        pg.click("#wf button.btn"); pg.wait_for_timeout(300)
    b.close()
'''
src = src.replace("    b.close()\n", EXTRA, 1) if False else src
# run the extra visits just before the final close (last occurrence)
i = src.rfind("    b.close()\n")
src = src[:i] + EXTRA + src[i + len("    b.close()\n"):]
g = {"__name__": "__main__", "HTML": html, "H": H, "COLLECT": COLLECT, "LANGTEST": not EN}
cwd = os.getcwd()
try:
    exec(compile(src, "flow-harvest", "exec"), g)
except SystemExit:
    pass
rows = sorted({(k, t) for (k, t) in H})
json.dump([{"k": k, "t": t, "h": H[(k, t)]} for k, t in rows], open(out, "w"), ensure_ascii=False, indent=0)
print(len(rows), "texts")
