"""Shared drawing helpers for Twin Bridge 'print plate' illustrations."""
from html import escape

INK = "#0B2160"
INK2 = "#12307E"
INK3 = "#1E4BC0"
PAPER = "#E9F0FF"
PAPER2 = "#FFFFFF"
PAPER3 = "#D5E2FF"
EMBER = "#2563FF"
EMBER2 = "#6EA8FF"
EMBERINK = "#1846C7"
SKY = "#9AD8FF"
MUTED = "#4E5F82"
MONO = "'JetBrains Mono','Courier New',monospace"
SERIF = "'Plus Jakarta Sans','Manrope',system-ui,sans-serif"


def T(x, y, s, size=11, fill=INK, op=0.8, anchor="start", weight=500, ls=2.2, font=MONO):
    return (
        f'<text x="{x}" y="{y}" font-family="{font}" font-size="{size}" font-weight="{weight}" '
        f'letter-spacing="{ls}" fill="{fill}" fill-opacity="{op}" text-anchor="{anchor}">{escape(s)}</text>'
    )


def chip(x, y, label, fill=PAPER2, stroke=INK, color=INK, h=27, size=9.4, ls=1.7, w=None, sw=1.5):
    """Pill label. Coordinates are the top-left corner."""
    if w is None:
        w = len(label) * (size * 0.64 + ls) + 26
    return (
        f'<g><rect x="{x}" y="{y}" width="{w:.0f}" height="{h}" rx="{h/2}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
        + T(x + w / 2, y + h / 2 + size * 0.36, label, size=size, fill=color, op=0.92, anchor="middle", ls=ls)
        + "</g>"
    )


def card(x, y, w, h, fill=PAPER2, stroke=INK, rx=14, sw=2, extra=""):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" {extra}/>'


def bars(x, y, widths, h=6, gap=7, fill=INK, op=0.2):
    out = []
    for i, w in enumerate(widths):
        out.append(
            f'<rect x="{x}" y="{y + i * (h + gap)}" width="{w}" height="{h}" rx="{h/2}" fill="{fill}" fill-opacity="{op if i else min(1, op + 0.25)}"/>'
        )
    return "".join(out)


def gear(cx, cy, r_out, r_in, r_hole, teeth, fill=INK, stroke="none", sw=0, tooth=0.46, rot=0.0):
    """Gear outline as a path: alternating root and tip arcs."""
    import math

    pts = []
    step = 360.0 / teeth
    for i in range(teeth):
        a = rot + i * step
        half = step * tooth / 2
        root = step / 2 - half * 1.0
        r1 = a - root
        r2 = a - half
        r3 = a + half
        r4 = a + root
        for ang, rad in ((r1, r_in), (r2, r_in), (r2, r_out), (r3, r_out), (r3, r_in), (r4, r_in)):
            pts.append((cx + rad * math.cos(math.radians(ang)), cy + rad * math.sin(math.radians(ang))))
    d = "M" + " L".join(f"{px:.1f} {py:.1f}" for px, py in pts) + " Z"
    hole = ""
    if r_hole:
        hole = f'<circle cx="{cx}" cy="{cy}" r="{r_hole}" fill="{PAPER2}" stroke="{INK}" stroke-width="2"/>'
    return f'<path d="{d}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"/>' + hole


def frame(no, kind, title, desc, body, warm=True, ghost=None):
    ghost = ghost or no
    glow_a = EMBER if warm else SKY
    glow_b = "#FF7A4D" if warm else SKY
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600" fill="none" role="img" aria-labelledby="t d">
<title id="t">{escape(title)}</title>
<desc id="d">{escape(desc)}</desc>
<defs>
  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
    <path d="M40 0H0V40" stroke="{INK}" stroke-opacity=".055" stroke-width="1"/>
  </pattern>
  <radialGradient id="disc" cx="50%" cy="48%" r="52%">
    <stop offset="0%" stop-color="{glow_a}" stop-opacity=".30"/>
    <stop offset="62%" stop-color="{glow_a}" stop-opacity=".07"/>
    <stop offset="100%" stop-color="{glow_a}" stop-opacity="0"/>
  </radialGradient>
  <ellipse id="shadow-proxy" cx="0" cy="0" rx="1" ry="1"/>
  <marker id="ah" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
    <path d="M0 0L10 5L0 10z" fill="{INK}"/>
  </marker>
  <marker id="ah-ember" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
    <path d="M0 0L10 5L0 10z" fill="{EMBER}"/>
  </marker>
  <marker id="ah-paper" viewBox="0 0 10 10" refX="7.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
    <path d="M0 0L10 5L0 10z" fill="{PAPER}"/>
  </marker>
</defs>
<rect width="800" height="600" fill="{PAPER2}"/>
<rect width="800" height="600" fill="url(#grid)"/>
<circle cx="400" cy="298" r="236" fill="url(#disc)"/>
<ellipse cx="400" cy="512" rx="212" ry="15" fill="{INK}" fill-opacity=".07"/>
{body}
<g>
  <path d="M26 44V26H44M756 26H774V44M26 556V574H44M774 556V574H756" stroke="{INK}" stroke-opacity=".38" stroke-width="1.4" stroke-linecap="round"/>
  {T(60, 39, "TBT / PLATE " + no, size=10, op=0.5, ls=2.4)}
  {T(740, 39, "TWIN BRIDGE TECHNOLOGIES", size=10, op=0.5, ls=2.4, anchor="end")}
  <path d="M60 562H420" stroke="{INK}" stroke-opacity=".16" stroke-width="1"/>
  {T(60, 551, kind, size=9.6, fill=EMBERINK, op=0.95, ls=2.4)}
  {T(740, 551, "FIG. " + no, size=9.6, op=0.5, ls=2.4, anchor="end")}
  <text x="746" y="130" font-family="{SERIF}" font-size="128" fill="{INK}" fill-opacity=".05" text-anchor="end">{ghost}</text>
</g>
</svg>
'''
