"""Draw the process landscape (level 0) as an SVG: management, core and support processes, and which BPMN model
covers each one.

usage: python landscape.py ../../docs/03-architecture/bpmn/process-landscape.svg
"""
import sys
from xml.sax.saxutils import escape

GREEN, GREEN_LIGHT, INK, GREY, BLUE, BLUE_BG = "#2f6b4f", "#e6f2ea", "#1a1a1a", "#6b6b6b", "#1f5f8b", "#e8f0fb"
W, X0 = 1200, 150
FONT = 'font-family="Arial, Helvetica, sans-serif"'

# id, name, models (empty = not modelled yet), note
MANAGEMENT = [("M1", "Plan bouquets and prices", [], "One price per bouquet (A18)"),
              ("M2", "Plan capacity and peak days", [], "Daily limits in the admin (A4, A16)"),
              ("M3", "Follow up on sales", [], "Dashboard, roadmap phase 7")]
CORE = [("C1", "Be found", [], "Google, website (strategy)"),
        ("C2", "Take the order", ["BP-01", "BP-02", "BP-03"], "Portal today, webshop to-be"),
        ("C3", "Prepare", ["BP-02", "BP-04"], "Print sheets, bind bouquets"),
        ("C4", "Deliver or hand over", ["BP-02", "BP-04"], "Driving list, slips, status"),
        ("C5", "After-sales", ["BP-03", "BP-05"], "Receipt, cancel, refund")]
SUPPORT = [("S1", "Payments and bookkeeping", ["BP-03", "BP-05"], "MobilePay, invoices"),
           ("S2", "Buy flowers and materials", [], "Interview question 3"),
           ("S3", "Webshop and admin", ["BP-02", "BP-03", "BP-05"], "The automated lanes"),
           ("S4", "Privacy and data deletion", [], "Nightly job (ADR 0005)")]


def text(x, y, s, size=13, weight="normal", fill=INK, anchor="start", extra=""):
    return f'<text x="{x}" y="{y}" {FONT} font-size="{size}" font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"{extra}>{escape(s)}</text>'


def pills(x, y, models, center=False):
    out, w = [], 52
    total = len(models) * (w + 6) - 6
    x = x - total / 2 if center else x
    for m in models:
        out.append(f'<rect x="{x}" y="{y}" width="{w}" height="20" rx="10" fill="{BLUE_BG}" stroke="{BLUE}" stroke-width="1"/>')
        out.append(text(x + w / 2, y + 14, m, 11, "bold", BLUE, "middle"))
        x += w + 6
    return out


def box_row(items, y, h, label):
    out = [text(24, y + h / 2 + 5, label, 13, "bold", GREY)]
    gap = 16
    bw = (W - X0 - 30 - gap * (len(items) - 1)) / len(items)
    for i, (pid, name, models, note) in enumerate(items):
        x = X0 + i * (bw + gap)
        dash = '' if models else ' stroke-dasharray="5 4"'
        out.append(f'<rect x="{x}" y="{y}" width="{bw}" height="{h}" rx="8" fill="#f6f7f8" stroke="#9aa4ad" stroke-width="1.2"{dash}/>')
        out.append(text(x + 14, y + 24, f"{pid}  {name}", 13.5, "bold"))
        out.append(text(x + 14, y + 44, note, 12, "normal", GREY))
        out += pills(x + 14, y + h - 30, models) if models else [text(x + 14, y + h - 15, "Not modelled yet", 11, "normal", GREY, extra=' font-style="italic"')]
    return out


def core_row(y, h):
    out = [text(24, y + h / 2 + 5, "Core", 13, "bold", GREY)]
    n, notch = len(CORE), 22
    cw = (W - X0 - 30 + notch * (n - 1)) / n
    for i, (pid, name, models, note) in enumerate(CORE):
        x = X0 + i * (cw - notch)
        pts = [(x, y), (x + cw - notch, y), (x + cw, y + h / 2), (x + cw - notch, y + h), (x, y + h)]
        if i:
            pts.append((x + notch, y + h / 2))
        d = " ".join(f"{px:.1f},{py:.1f}" for px, py in pts)
        if models:
            out.append(f'<polygon points="{d}" fill="{GREEN}" stroke="#ffffff" stroke-width="2.5" stroke-linejoin="round"/>')
            col, sub = "#ffffff", "#d7eadf"
        else:
            out.append(f'<polygon points="{d}" fill="{GREEN_LIGHT}" stroke="{GREEN}" stroke-width="1.2" stroke-dasharray="5 4"/>')
            col, sub = GREEN, GREEN
        cx = x + (cw - notch) / 2 + (notch / 2 if i else 0)
        out.append(text(cx, y + h / 2 - 6, f"{pid}  {name}", 14, "bold", col, "middle"))
        out.append(text(cx, y + h / 2 + 14, note, 11.5, "normal", sub, "middle"))
        out += pills(cx, y + h + 10, models, center=True) if models else [text(cx, y + h + 24, "Not modelled yet", 11, "normal", GREY, "middle", ' font-style="italic"')]
    return out


def main(path):
    h_total = 560
    o = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{h_total}" viewBox="0 0 {W} {h_total}">',
         f'<rect width="{W}" height="{h_total}" fill="#ffffff"/>',
         text(24, 34, "Blomsterhuset: process landscape (level 0)", 18, "bold"),
         text(24, 56, "What the shop does, and which BPMN model in this folder describes each part. December 2026.", 12.5, "normal", GREY)]
    o += box_row(MANAGEMENT, 80, 96, "Management")
    o.append(text(X0, 214, "From: a customer who wants to send flowers", 12, "normal", GREY))
    o.append(text(W - 30, 214, "To: a bouquet delivered on time, and a customer who orders again", 12, "normal", GREY, "end"))
    o += core_row(226, 88)
    o += box_row(SUPPORT, 368, 96, "Support")
    ly = 500
    o.append(f'<rect x="{X0}" y="{ly}" width="26" height="16" rx="3" fill="{GREEN}"/>')
    o.append(text(X0 + 34, ly + 13, "Modelled in BPMN", 12, "normal", GREY))
    o.append(f'<rect x="{X0 + 170}" y="{ly}" width="26" height="16" rx="3" fill="{GREEN_LIGHT}" stroke="{GREEN}" stroke-dasharray="4 3"/>')
    o.append(text(X0 + 204, ly + 13, "Not modelled yet", 12, "normal", GREY))
    o += pills(X0 + 340, ly - 2, ["BP-0x"])
    o.append(text(X0 + 400, ly + 13, "The model that describes it (see 04-business-processes.md)", 12, "normal", GREY))
    o.append("</svg>")
    with open(path, "w", encoding="utf-8") as f:
        f.write("\n".join(o) + "\n")


if __name__ == "__main__":
    main(sys.argv[1])
