"""Industry plate illustrations (800×600). Each function returns a complete SVG string."""
import math
from artkit import *  # noqa: F401,F403


def star(cx, cy, r, fill=EMBER, stroke="none"):
    pts = []
    for i in range(10):
        ang = math.radians(-90 + i * 36)
        rad = r if i % 2 == 0 else r * 0.45
        pts.append(f"{cx + rad * math.cos(ang):.1f},{cy + rad * math.sin(ang):.1f}")
    return f'<polygon points="{" ".join(pts)}" fill="{fill}" stroke="{stroke}" stroke-width="1.4" stroke-linejoin="round"/>'


def pin(cx, tip_y, color, hole=PAPER2, scale=1.0, stroke=INK):
    """Map pin with its tip at (cx, tip_y)."""
    r = 34 * scale
    top = tip_y - 86 * scale
    d = (
        f"M{cx} {tip_y} C{cx - 10 * scale} {tip_y - 16 * scale} {cx - r} {tip_y - 46 * scale} {cx - r} {top} "
        f"A{r} {r} 0 1 1 {cx + r} {top} C{cx + r} {tip_y - 46 * scale} {cx + 10 * scale} {tip_y - 16 * scale} {cx} {tip_y} Z"
    )
    return (
        f'<path d="{d}" fill="{color}" stroke="{stroke}" stroke-width="2.6" stroke-linejoin="round"/>'
        f'<circle cx="{cx}" cy="{top}" r="{12 * scale}" fill="{hole}"/>'
    )


# ---------------------------------------------------------------------------
# 08 — Insurance & Financial Services
# ---------------------------------------------------------------------------
def insurance_financial():
    body = f"""
<circle cx="400" cy="296" r="204" stroke="{INK}" stroke-opacity=".12" stroke-width="1.2" stroke-dasharray="3 8"/>

<!-- ledger stack -->
<g transform="rotate(-9 268 320)">
  <rect x="150" y="262" width="212" height="142" rx="18" fill="{SKY}" stroke="{INK}" stroke-width="2.4"/>
  <rect x="138" y="240" width="212" height="142" rx="18" fill="{INK3}" stroke="{INK}" stroke-width="2.4"/>
  <rect x="128" y="216" width="212" height="146" rx="18" fill="{INK}" fill-opacity=".12" transform="translate(7 9)"/>
  {card(122, 208, 212, 146, rx=18, sw=2.6)}
  <rect x="122" y="208" width="212" height="40" rx="18" fill="{INK}"/>
  <rect x="122" y="228" width="212" height="20" fill="{INK}"/>
  {T(144, 234, "LEDGER", size=10, fill=PAPER, op=0.85, ls=2.6)}
  <circle cx="308" cy="228" r="7" fill="{EMBER}"/>
  {bars(144, 266, [130, 96, 118, 72], h=8, gap=9, op=0.22)}
</g>

<!-- shield -->
<g transform="rotate(5 492 288)">
  <path d="M492 132L614 174V288C614 362 562 414 492 438C422 414 370 362 370 288V174Z" fill="{INK}" fill-opacity=".14" transform="translate(8 10)"/>
  <path d="M492 132L614 174V288C614 362 562 414 492 438C422 414 370 362 370 288V174Z" fill="{INK}"/>
  <path d="M492 154L594 190V288C594 344 556 388 492 412Z" fill="{EMBER}"/>
  <path d="M492 132L614 174V288C614 362 562 414 492 438C422 414 370 362 370 288V174Z" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M492 154L594 190V288C594 344 556 388 492 412C440 393 404 358 394 318" stroke="{PAPER2}" stroke-opacity=".55" stroke-width="2" stroke-linejoin="round"/>
  <path d="M446 284l32 32 60-68" stroke="{PAPER2}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
</g>

<!-- coin stack -->
<g>
  <ellipse cx="290" cy="480" rx="62" ry="18" fill="{INK}"/>
  <ellipse cx="290" cy="464" rx="62" ry="18" fill="{SKY}" stroke="{INK}" stroke-width="2.4"/>
  <ellipse cx="290" cy="444" rx="62" ry="18" fill="{INK}"/>
  <ellipse cx="290" cy="428" rx="62" ry="18" fill="{EMBER}" stroke="{INK}" stroke-width="2.4"/>
  <ellipse cx="290" cy="408" rx="62" ry="18" fill="{INK}"/>
  <ellipse cx="290" cy="392" rx="62" ry="18" fill="{PAPER}" stroke="{INK}" stroke-width="2.4"/>
  <path d="M290 382v20M280 392h20" stroke="{EMBERINK}" stroke-width="3" stroke-linecap="round"/>
</g>

{chip(150, 476, "PROTECTION", fill=INK, stroke=INK, color=PAPER, h=25, size=9)}
{chip(560, 470, "GROWTH", fill=EMBER, stroke=INK, h=26, size=9.4)}

<g fill="{SKY}"><circle cx="652" cy="150" r="5"/><circle cx="676" cy="188" r="2.8"/></g>
<g fill="{EMBER}"><circle cx="170" cy="160" r="4.4"/></g>
<path d="M150 196v18M141 205h18" stroke="{INK}" stroke-width="2.4" stroke-linecap="round" stroke-opacity=".55"/>
"""
    return frame(
        "08",
        "INDUSTRY / INSURANCE & FINANCIAL SERVICES",
        "Insurance and financial services plate",
        "A fanned stack of ledger cards sits beside a two-tone shield with a check mark and a stack of coins.",
        body,
        warm=True,
        ghost="08",
    )


# ---------------------------------------------------------------------------
# 09 — Healthcare
# ---------------------------------------------------------------------------
def healthcare():
    body = f"""
<circle cx="400" cy="298" r="204" stroke="{INK}" stroke-opacity=".12" stroke-width="1.2" stroke-dasharray="3 8"/>

<!-- faint background cross -->
<path d="M628 118v64M596 150h64" stroke="{INK}" stroke-opacity=".16" stroke-width="14" stroke-linecap="round"/>
<path d="M168 430v44M146 452h44" stroke="{INK}" stroke-opacity=".14" stroke-width="10" stroke-linecap="round"/>

<!-- protected conversation card -->
<rect x="276" y="196" width="284" height="224" rx="28" fill="{INK}" fill-opacity=".12" transform="translate(8 10)"/>
{card(270, 188, 284, 224, fill=PAPER2, rx=28, sw=2.6)}
<rect x="270" y="188" width="284" height="58" rx="28" fill="{INK}"/>
<rect x="270" y="218" width="284" height="28" fill="{INK}"/>
<circle cx="308" cy="217" r="15" fill="{SKY}" stroke="{PAPER2}" stroke-width="2.4"/>
<circle cx="308" cy="212" r="5" fill="{INK}"/>
<path d="M299 226c2-6 16-6 18 0" stroke="{INK}" stroke-width="2.2" stroke-linecap="round"/>
<rect x="336" y="208" width="92" height="8" rx="4" fill="{PAPER}" fill-opacity=".85"/>
<rect x="336" y="223" width="60" height="7" rx="3.5" fill="{PAPER}" fill-opacity=".4"/>
<circle cx="522" cy="217" r="7" fill="{EMBER}"/>

{bars(298, 268, [150, 108], h=8, gap=9, op=0.22)}

<!-- privacy badge -->
<g transform="translate(540 186)">
  <circle cx="0" cy="0" r="34" fill="{EMBER}" stroke="{INK}" stroke-width="2.6"/>
  <rect x="-13" y="-4" width="26" height="20" rx="5" fill="{INK}"/>
  <path d="M-8 -4v-6a8 8 0 0 1 16 0v6" stroke="{INK}" stroke-width="3.6" stroke-linecap="round"/>
  <circle cx="0" cy="6" r="3" fill="{EMBER}"/>
</g>

<!-- message bubble under card -->
<path d="M300 412h150a20 20 0 0 1 20 20v12a20 20 0 0 1-20 20h-86l-26 22 5-22h-43a20 20 0 0 1-20-20v-12a20 20 0 0 1 20-20z" fill="{SKY}" stroke="{INK}" stroke-width="2.4"/>
<circle cx="324" cy="438" r="6" fill="{INK}"/>
<rect x="342" y="434" width="100" height="8" rx="4" fill="{INK}" fill-opacity=".3"/>

<!-- heartbeat line -->
<path d="M112 322H250L280 264L318 372L352 300L376 330H472L500 288L524 322H688" stroke="{PAPER2}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M112 322H250L280 264L318 372L352 300L376 330H472L500 288L524 322H688" stroke="{EMBER}" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="318" cy="372" r="7" fill="{EMBER2}" stroke="{PAPER2}" stroke-width="2.6"/>
<circle cx="688" cy="322" r="6" fill="{EMBER}"/>

<g fill="{EMBER}"><circle cx="164" cy="180" r="4.4"/></g>
<g fill="{SKY}"><circle cx="632" cy="440" r="5"/><circle cx="656" cy="474" r="2.8"/></g>
{chip(150, 506, "PRIVACY · CONSENT", fill=INK, stroke=INK, color=PAPER, h=26, size=9)}
"""
    return frame(
        "09",
        "INDUSTRY / HEALTHCARE",
        "Healthcare plate",
        "A heartbeat line runs across a protected conversation card with a profile header and an ember padlock badge.",
        body,
        warm=False,
        ghost="09",
    )


# ---------------------------------------------------------------------------
# 10 — E-commerce & Retail
# ---------------------------------------------------------------------------
def ecommerce():
    scallops = ""
    for i in range(6):
        x = 172 + i * 66
        scallops += f'<path d="M{x} 214a33 33 0 0 0 66 0z" fill="{"#2563FF" if i % 2 == 0 else PAPER}" stroke="{INK}" stroke-width="2.4"/>'
    awning = ""
    for i in range(6):
        x = 172 + i * 66
        color = EMBER if i % 2 == 0 else PAPER2
        awning += f'<path d="M{180 + i * 66} 150h66l6 60h-78z" fill="{color}" stroke="{INK}" stroke-width="2.4" stroke-linejoin="round"/>'

    body = f"""
<circle cx="400" cy="298" r="208" stroke="{INK}" stroke-opacity=".12" stroke-width="1.2" stroke-dasharray="3 8"/>

<!-- storefront -->
<rect x="206" y="222" width="322" height="256" rx="12" fill="{INK}" fill-opacity=".1" transform="translate(8 10)"/>
<rect x="198" y="212" width="322" height="260" rx="12" fill="{INK}"/>
<rect x="222" y="252" width="178" height="34" rx="10" fill="{PAPER}"/>
{T(240, 275, "THE GOODS", size=11, fill=INK, op=0.82, ls=3)}
<!-- window -->
<rect x="222" y="306" width="178" height="140" rx="10" fill="{SKY}"/>
<path d="M244 446L318 306H346L272 446Z" fill="{PAPER2}" fill-opacity=".35"/>
<path d="M310 446H311M311 306V446" stroke="{INK}" stroke-width="4"/>
<rect x="222" y="306" width="178" height="140" rx="10" stroke="{INK}" stroke-width="3"/>
<!-- door -->
<rect x="424" y="306" width="78" height="166" rx="8" fill="{INK3}" stroke="{PAPER}" stroke-opacity=".35" stroke-width="2.4"/>
<rect x="438" y="322" width="50" height="60" rx="6" fill="{SKY}" fill-opacity=".8"/>
<circle cx="446" cy="408" r="6" fill="{EMBER2}"/>

<!-- awning -->
{awning}
{scallops}

<!-- shopping bag -->
<g transform="rotate(-7 232 446)">
  <path d="M176 416C176 372 256 372 256 416" stroke="{INK}" stroke-width="7" stroke-linecap="round"/>
  <path d="M166 412H266L280 492Q282 504 270 504H162Q150 504 152 492Z" fill="{INK}" fill-opacity=".14" transform="translate(8 9)"/>
  <path d="M160 406H260L274 486Q276 498 264 498H156Q144 498 146 486Z" fill="{EMBER}" stroke="{INK}" stroke-width="2.8" stroke-linejoin="round"/>
  <circle cx="196" cy="448" r="8" fill="{PAPER2}"/>
  <rect x="212" y="442" width="42" height="8" rx="4" fill="{INK}" fill-opacity=".35"/>
  <rect x="212" y="456" width="30" height="7" rx="3.5" fill="{INK}" fill-opacity=".2"/>
</g>

<!-- notifications -->
<g transform="rotate(6 616 164)">
  <rect x="556" y="146" width="134" height="56" rx="18" fill="{INK}" fill-opacity=".1"/>
  {card(550, 138, 134, 56, rx=18, sw=2.2)}
  <circle cx="576" cy="166" r="12" fill="{EMBER}"/>
  <path d="M570 166l4 4 8-9" stroke="{INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  {bars(596, 156, [64, 42], h=6, gap=7, op=0.24)}
</g>
<g transform="rotate(-4 634 246)">
  <rect x="580" y="226" width="124" height="54" rx="18" fill="{INK}" fill-opacity=".1"/>
  {card(574, 218, 124, 54, rx=18, sw=2.2)}
  <circle cx="600" cy="245" r="12" fill="{SKY}" stroke="{INK}" stroke-width="2"/>
  {bars(620, 235, [58, 38], h=6, gap=7, op=0.24)}
</g>
<!-- heart bubble -->
<g transform="rotate(8 640 340)">
  <rect x="600" y="310" width="76" height="58" rx="20" fill="{EMBER}" stroke="{INK}" stroke-width="2.6"/>
  <path d="M622 378l-8 18 26-16" fill="{EMBER}" stroke="{INK}" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M638 352c-6-7-17-3-17 6 0 9 17 18 17 18s17-9 17-18c0-9-11-13-17-6z" fill="{PAPER2}" stroke="{INK}" stroke-width="2" stroke-linejoin="round"/>
</g>

{chip(560, 426, "RETAIL READY", fill=INK, stroke=INK, color=PAPER, h=26, size=9.2)}
<g fill="{SKY}"><circle cx="152" cy="176" r="5"/><circle cx="676" cy="128" r="4" fill="{EMBER}"/></g>
"""
    return frame(
        "10",
        "INDUSTRY / E-COMMERCE & RETAIL",
        "E-commerce and retail plate",
        "A small storefront with a striped ember awning and display window sits behind an ember shopping bag, with order notification bubbles floating beside it.",
        body,
        warm=False,
        ghost="10",
    )


# ---------------------------------------------------------------------------
# 11 — Transportation & Logistics
# ---------------------------------------------------------------------------
def logistics():
    body = f"""
<!-- map panel -->
<rect x="170" y="128" width="466" height="348" rx="28" fill="{INK}" fill-opacity=".1" transform="translate(8 10)"/>
{card(162, 120, 466, 348, rx=28, sw=2.6)}
<!-- roads -->
<g stroke="{INK}" stroke-opacity=".12" stroke-width="10" stroke-linecap="round">
  <path d="M162 250H628"/><path d="M300 120V468"/><path d="M500 120V468"/>
</g>
<g stroke="{SKY}" stroke-opacity=".75" stroke-width="10" stroke-linecap="round">
  <path d="M162 420C260 400 340 430 420 380S560 260 628 246"/>
</g>

<!-- planned route -->
<path d="M252 372C300 300 360 290 404 310C470 340 528 250 566 206" stroke="{EMBER}" stroke-width="4.4" stroke-dasharray="10 12" stroke-linecap="round" marker-end="url(#ah-ember)"/>

<!-- pins -->
{pin(246, 404, INK, hole=PAPER2, scale=0.82)}
{pin(570, 228, EMBER, hole=PAPER2, scale=0.82)}
<ellipse cx="246" cy="410" rx="26" ry="6" fill="{INK}" fill-opacity=".18"/>
<ellipse cx="570" cy="234" rx="26" ry="6" fill="{INK}" fill-opacity=".18"/>

<!-- truck -->
<g transform="translate(404 318) rotate(-10)">
  <ellipse cx="0" cy="46" rx="92" ry="10" fill="{INK}" fill-opacity=".14"/>
  <!-- trailer -->
  <rect x="-100" y="-42" width="126" height="72" rx="10" fill="{INK}"/>
  <rect x="-86" y="-28" width="98" height="44" rx="6" fill="none" stroke="{PAPER}" stroke-opacity=".25" stroke-width="2" stroke-dasharray="6 6"/>
  <!-- cab -->
  <path d="M26 -28H66L96 4V30H26Z" fill="{EMBER}" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>
  <path d="M40 -18H64L80 2H40Z" fill="{PAPER2}"/>
  <rect x="-100" y="24" width="196" height="8" rx="4" fill="{INK}"/>
  <!-- wheels -->
  <circle cx="-62" cy="34" r="17" fill="{INK}" stroke="{PAPER2}" stroke-width="4"/>
  <circle cx="58" cy="34" r="17" fill="{INK}" stroke="{PAPER2}" stroke-width="4"/>
  <circle cx="-62" cy="34" r="5" fill="{EMBER}"/>
  <circle cx="58" cy="34" r="5" fill="{EMBER}"/>
  <!-- speed lines -->
  <g stroke="{INK}" stroke-width="3.4" stroke-linecap="round" stroke-opacity=".5">
    <path d="M-128 -22h20M-138 0h28M-126 22h18"/>
  </g>
</g>

<!-- corner labels -->
{chip(190, 148, "PICK-UP", h=25, size=8.8)}
{chip(510, 398, "DELIVERED", fill=INK, stroke=INK, color=PAPER, h=25, size=8.8)}
<g fill="{SKY}"><circle cx="676" cy="156" r="5"/></g>
<g fill="{EMBER}"><circle cx="152" cy="214" r="4.4"/></g>
<g fill="{PAPER2}"><circle cx="300" cy="190" r="4"/><circle cx="520" cy="180" r="4"/><circle cx="212" cy="330" r="4"/></g>
"""
    return frame(
        "11",
        "INDUSTRY / TRANSPORTATION & LOGISTICS",
        "Transportation and logistics plate",
        "A stylised road map holds two location pins joined by a dashed ember route, with a delivery truck travelling between them.",
        body,
        warm=True,
        ghost="11",
    )


# ---------------------------------------------------------------------------
# 12 — Professional & Local Services
# ---------------------------------------------------------------------------
def local_services():
    awning = ""
    for i in range(5):
        x = 262 + i * 44
        color = SKY if i % 2 == 0 else PAPER2
        awning += f'<path d="M{x + 6} 190h44l5 44h-54z" fill="{color}" stroke="{INK}" stroke-width="2.4" stroke-linejoin="round"/>'
    scallops = ""
    for i in range(5):
        x = 262 + i * 44
        scallops += f'<path d="M{x + 1} 234a24 24 0 0 0 48 0z" fill="{"#9AD8FF" if i % 2 == 0 else PAPER2}" stroke="{INK}" stroke-width="2.4"/>'

    # Calendar dots + review stars are prebuilt (nested f-strings are not allowed in 3.11).
    booking_dots = ""
    for r in range(3):
        for c in range(5):
            is_hit = r == 1 and c == 2
            fill = EMBER if is_hit else (INK if (r + c) % 3 else SKY)
            op = 1 if is_hit else 0.26
            booking_dots += f'<circle cx="{562 + c * 24}" cy="{224 + r * 22}" r="5.5" fill="{fill}" fill-opacity="{op}"/>'
    stars = "".join(star(152 + i * 23, 432, 8.5) for i in range(5))

    body = f"""
<circle cx="400" cy="298" r="206" stroke="{INK}" stroke-opacity=".12" stroke-width="1.2" stroke-dasharray="3 8"/>

<!-- shop facade -->
<rect x="252" y="200" width="208" height="268" rx="10" fill="{INK}" fill-opacity=".1" transform="translate(8 10)"/>
<rect x="244" y="190" width="208" height="270" rx="10" fill="{PAPER2}" stroke="{INK}" stroke-width="2.8"/>
<rect x="268" y="262" width="160" height="12" rx="6" fill="{INK}" fill-opacity=".22"/>
<rect x="268" y="284" width="110" height="10" rx="5" fill="{INK}" fill-opacity=".12"/>
<rect x="336" y="356" width="76" height="104" rx="8" fill="{INK}"/>
<rect x="352" y="372" width="44" height="44" rx="6" fill="{SKY}"/>
<circle cx="396" cy="412" r="5" fill="{EMBER2}"/>
{awning}
{scallops}

<!-- big service pin with wrench -->
<path d="M400 470C384 438 318 384 318 310A82 82 0 1 1 482 310C482 384 416 438 400 470Z" fill="{INK}" fill-opacity=".16" transform="translate(8 10)"/>
<path d="M400 470C384 438 318 384 318 310A82 82 0 1 1 482 310C482 384 416 438 400 470Z" fill="{EMBER}" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>
<circle cx="400" cy="310" r="50" fill="{PAPER2}" stroke="{INK}" stroke-width="2.6"/>
<g transform="rotate(-42 400 310)">
  <rect x="392" y="296" width="16" height="52" rx="8" fill="{INK}"/>
  <circle cx="400" cy="284" r="21" fill="{INK}"/>
  <path d="M388 270L400 286L412 270L406 258H394Z" fill="{PAPER2}"/>
</g>

<!-- booking card -->
<g transform="rotate(6 618 226)">
  <rect x="548" y="168" width="144" height="128" rx="18" fill="{INK}" fill-opacity=".12"/>
  {card(540, 160, 144, 128, rx=18, sw=2.6)}
  <rect x="540" y="160" width="144" height="38" rx="18" fill="{INK}"/>
  <rect x="540" y="180" width="144" height="18" fill="{INK}"/>
  {T(558, 185, "BOOKING", size=9.4, fill=PAPER, op=0.85, ls=2.4)}
  {booking_dots}
</g>

<!-- review card -->
<g transform="rotate(-7 204 436)">
  <rect x="134" y="414" width="148" height="88" rx="16" fill="{INK}" fill-opacity=".1"/>
  {card(128, 406, 148, 88, rx=16, sw=2.4)}
  {stars}
  {bars(146, 452, [108, 72], h=6, gap=7, op=0.22)}
</g>

{chip(150, 186, "LOCAL PROS", fill=INK, stroke=INK, color=PAPER, h=26, size=9.2)}
<g fill="{SKY}"><circle cx="660" cy="404" r="5"/><circle cx="640" cy="440" r="2.8"/></g>
<g fill="{EMBER}"><circle cx="152" cy="318" r="4.4"/></g>
"""
    return frame(
        "12",
        "INDUSTRY / PROFESSIONAL & LOCAL SERVICES",
        "Professional and local services plate",
        "A small shop facade with a sky striped awning stands behind a large ember location pin containing a wrench, with booking and review cards beside it.",
        body,
        warm=False,
        ghost="12",
    )


# ---------------------------------------------------------------------------
# 13 — Small & Medium-Sized Businesses
# ---------------------------------------------------------------------------
def smb():
    pillars = [
        (196, 366, 88, INK3, "SKY"),
        (312, 286, 88, INK, "EMBER"),
        (428, 204, 88, EMBER, "INK"),
    ]
    pillar_svg = ""
    for i, (x, top, w, color, dot) in enumerate(pillars):
        pillar_svg += f'<rect x="{x}" y="{top}" width="{w}" height="{476 - top}" rx="10" fill="{color}"/>'
        pillar_svg += f'<rect x="{x}" y="{top}" width="{w}" height="10" rx="5" fill="{PAPER}" fill-opacity=".25"/>'
        rows = 5
        for r in range(rows):
            for c in range(3):
                y = top + 26 + r * 26
                if y < 452:
                    lit = (r + c + i) % 4 == 0
                    pillar_svg += f'<rect x="{x + 14 + c * 22}" y="{y}" width="14" height="12" rx="3" fill="{dot}" fill-opacity="{0.9 if lit else 0.28}"/>'

    body = f"""
<circle cx="400" cy="298" r="206" stroke="{INK}" stroke-opacity=".12" stroke-width="1.2" stroke-dasharray="3 8"/>

<!-- rising cable -->
<path d="M96 420C190 340 300 232 470 166C540 138 610 130 686 142" stroke="{INK}" stroke-width="3.6" stroke-linecap="round" marker-end="url(#ah)"/>
<path d="M96 420C190 340 300 232 470 166C540 138 610 130 686 142" stroke="{EMBER}" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 14"/>

<!-- support towers under the cable -->
<path d="M240 366V350M356 286V262M472 204V186" stroke="{INK}" stroke-width="2.6" stroke-linecap="round"/>
<circle cx="240" cy="348" r="6" fill="{EMBER}" stroke="{INK}" stroke-width="2"/>
<circle cx="356" cy="260" r="6" fill="{EMBER}" stroke="{INK}" stroke-width="2"/>
<circle cx="472" cy="184" r="6" fill="{PAPER2}" stroke="{INK}" stroke-width="2.4"/>

{pillar_svg}

<!-- baseline -->
<path d="M140 476H676" stroke="{INK}" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round"/>
{T(240, 502, "START", size=9, op=0.5, anchor="middle", ls=2)}
{T(356, 502, "BUILD", size=9, op=0.5, anchor="middle", ls=2)}
{T(472, 502, "GROW", size=9, fill=EMBERINK, op=0.95, anchor="middle", ls=2)}

<!-- support blocks -->
<g>
  <rect x="566" y="412" width="104" height="64" rx="14" fill="{SKY}" stroke="{INK}" stroke-width="2.6"/>
  <rect x="580" y="356" width="104" height="56" rx="14" fill="{PAPER2}" stroke="{INK}" stroke-width="2.6"/>
  <rect x="594" y="306" width="76" height="50" rx="14" fill="{EMBER}" stroke="{INK}" stroke-width="2.6"/>
  <path d="M584 384h72M592 412h56" stroke="{INK}" stroke-opacity=".25" stroke-width="2" stroke-linecap="round"/>
</g>

<!-- little flag at top -->
<path d="M516 204V150" stroke="{INK}" stroke-width="3.4" stroke-linecap="round"/>
<path d="M516 152L552 162L516 174Z" fill="{EMBER}" stroke="{INK}" stroke-width="2.2" stroke-linejoin="round"/>

{chip(560, 240, "FLEXIBLE SUPPORT", fill=INK, stroke=INK, color=PAPER, h=26, size=9)}

<g fill="{SKY}"><circle cx="150" cy="170" r="5"/><circle cx="128" cy="206" r="2.8"/></g>
<g fill="{EMBER}"><circle cx="690" cy="250" r="4.4"/></g>
"""
    return frame(
        "13",
        "INDUSTRY / SMALL & MEDIUM-SIZED BUSINESSES",
        "Small and medium-sized businesses plate",
        "Three growing building pillars rise from left to right under a curving cable with an arrow, flanked by stacked support blocks and a flag.",
        body,
        warm=True,
        ghost="13",
    )


INDUSTRY_ART = {
    "insurance-financial": insurance_financial,
    "healthcare": healthcare,
    "ecommerce-retail": ecommerce,
    "transportation-logistics": logistics,
    "professional-local-services": local_services,
    "small-medium-businesses": smb,
}
