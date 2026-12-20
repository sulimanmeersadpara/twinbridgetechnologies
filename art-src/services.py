"""Service plate illustrations (800×600). Each function returns a complete SVG string."""
import math
from artkit import *  # noqa: F401,F403


# ---------------------------------------------------------------------------
# 01 — Lead Generation
# ---------------------------------------------------------------------------
def lead_generation():
    body = f"""
<circle cx="400" cy="298" r="202" stroke="{INK}" stroke-opacity=".13" stroke-width="1.2" stroke-dasharray="3 8"/>

<!-- incoming prospect cards -->
<g transform="rotate(-10 252 150)">
  <rect x="192" y="124" width="128" height="64" rx="14" fill="{INK}" fill-opacity=".1"/>
  {card(186, 118, 128, 64)}
  <circle cx="210" cy="144" r="10" fill="{SKY}" stroke="{INK}" stroke-width="2"/>
  {bars(228, 132, [66, 44])}
</g>
<g transform="rotate(4 409 112)">
  <rect x="350" y="86" width="130" height="64" rx="14" fill="{INK}" fill-opacity=".1"/>
  {card(344, 80, 130, 64)}
  <circle cx="368" cy="106" r="10" fill="{EMBER}" stroke="{INK}" stroke-width="2"/>
  {bars(386, 94, [68, 46])}
</g>
<g transform="rotate(11 566 162)">
  <rect x="510" y="136" width="124" height="64" rx="14" fill="{INK}" fill-opacity=".1"/>
  {card(504, 130, 124, 64)}
  <circle cx="528" cy="156" r="10" fill="{INK}"/>
  {bars(546, 144, [62, 40])}
</g>

<!-- dashed feed lines -->
<g stroke="{INK}" stroke-opacity=".4" stroke-width="1.6" stroke-dasharray="2 7" stroke-linecap="round">
  <path d="M262 194C282 214 300 224 324 230"/>
  <path d="M406 148V198"/>
  <path d="M548 202C528 218 506 224 482 230"/>
</g>

<!-- funnel -->
<path d="M276 206L356 372H444L524 206Z" fill="{INK}"/>
<path d="M302 252L498 252L483 288L317 288Z" fill="{EMBER}"/>
<path d="M328 226L370 352" stroke="{PAPER}" stroke-opacity=".1" stroke-width="12" stroke-linecap="round"/>
<ellipse cx="400" cy="206" rx="124" ry="19" fill="{INK3}" stroke="{PAPER}" stroke-opacity=".38" stroke-width="2"/>
<circle cx="352" cy="234" r="4" fill="{SKY}"/>
<circle cx="436" cy="228" r="5" fill="{EMBER2}"/>
<circle cx="398" cy="320" r="4.5" fill="{PAPER}"/>
<circle cx="384" cy="344" r="3.4" fill="{SKY}"/>
<circle cx="418" cy="352" r="3" fill="{EMBER2}"/>
<rect x="376" y="372" width="48" height="22" rx="4" fill="{INK}"/>
<circle cx="400" cy="412" r="5" fill="{EMBER}"/>
<circle cx="389" cy="430" r="3.4" fill="{SKY}"/>
<circle cx="411" cy="438" r="3" fill="{EMBER}"/>
<path d="M400 446C420 474 456 474 482 452" stroke="{INK}" stroke-width="2.2" stroke-dasharray="2 7" stroke-linecap="round" marker-end="url(#ah)"/>

<!-- qualified card -->
<rect x="494" y="406" width="204" height="88" rx="16" fill="{INK}" fill-opacity=".12"/>
{card(488, 398, 204, 88, rx=16)}
<circle cx="522" cy="442" r="17" fill="{EMBER}"/>
<path d="M514 442l6 6 11-12" stroke="{INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
{T(550, 432, "QUALIFIED LEAD", size=10.4, op=0.9, ls=2)}
{bars(550, 444, [104, 68], h=6, gap=7, op=0.22)}
{T(550, 476, "ROUTED TO SALES", size=8.2, op=0.45, ls=1.8)}

<!-- nurture card -->
<rect x="156" y="412" width="168" height="84" rx="16" fill="{INK}" fill-opacity=".07"/>
<rect x="150" y="406" width="168" height="84" rx="16" fill="{PAPER2}" stroke="{INK}" stroke-opacity=".38" stroke-width="1.8" stroke-dasharray="5 6"/>
<circle cx="178" cy="433" r="11" stroke="{INK}" stroke-opacity=".5" stroke-width="2"/>
{bars(198, 421, [88, 56], op=0.2)}
{T(168, 472, "NURTURE", size=9.4, op=0.5, ls=2.2)}

<!-- scope chips -->
{chip(108, 258, "AUDIENCE RESEARCH")}
{chip(108, 297, "PROSPECT OUTREACH")}
{chip(108, 336, "LEAD QUALIFICATION")}
<g stroke="{INK}" stroke-opacity=".45" stroke-width="1.6" stroke-linecap="round">
  <path d="M270 271.5H303"/><path d="M270 310.5H324"/><path d="M270 349.5H343"/>
</g>
<g fill="{EMBER}">
  <circle cx="304" cy="271.5" r="3.4"/><circle cx="325" cy="310.5" r="3.4"/><circle cx="344" cy="349.5" r="3.4"/>
</g>

{chip(586, 312, "SALES-READY", fill=EMBER, stroke=INK)}
<path d="M604 341C596 370 584 384 572 396" stroke="{EMBER}" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round" marker-end="url(#ah-ember)"/>

<!-- small accents -->
<g fill="{EMBER}"><circle cx="128" cy="180" r="4"/></g>
<g fill="{SKY}"><circle cx="700" cy="262" r="5"/><circle cx="682" cy="300" r="2.6"/></g>
<path d="M130 220v18M121 229h18" stroke="{EMBER}" stroke-width="2.4" stroke-linecap="round"/>
"""
    return frame(
        "01",
        "SERVICE / LEAD GENERATION",
        "Lead generation plate",
        "A funnel collects prospect cards, highlights them in ember, and routes a qualified lead card to sales while unqualified prospects move to nurture.",
        body,
        warm=True,
    )


# ---------------------------------------------------------------------------
# 02 — Marketing Solutions
# ---------------------------------------------------------------------------
def marketing_solutions():
    def arc(r):
        a = 42
        x1 = 402 + r * math.cos(math.radians(-a))
        y1 = 296 + r * math.sin(math.radians(-a))
        x2 = 402 + r * math.cos(math.radians(a))
        y2 = 296 + r * math.sin(math.radians(a))
        return f"M{x1:.1f} {y1:.1f} A{r} {r} 0 0 1 {x2:.1f} {y2:.1f}"

    def profile(x, y, accent, rot, cxr, cyr):
        return f"""
<g transform="rotate({rot} {cxr} {cyr})">
  <rect x="{x + 6}" y="{y + 8}" width="122" height="76" rx="16" fill="{INK}" fill-opacity=".1"/>
  {card(x, y, 122, 76, rx=16)}
  <circle cx="{x + 28}" cy="{y + 30}" r="12" fill="{accent}" stroke="{INK}" stroke-width="2"/>
  {bars(x + 50, y + 18, [56, 38], h=6, gap=7, op=0.22)}
  <rect x="{x + 16}" y="{y + 54}" width="90" height="6" rx="3" fill="{INK}" fill-opacity=".1"/>
</g>"""

    body = f"""
<!-- broadcast rings -->
<path d="{arc(112)}" stroke="{EMBER}" stroke-width="5" stroke-linecap="round"/>
<path d="{arc(158)}" stroke="{INK}" stroke-width="4" stroke-linecap="round" stroke-opacity=".85"/>
<path d="{arc(204)}" stroke="{INK}" stroke-width="3" stroke-linecap="round" stroke-opacity=".3"/>

<!-- megaphone -->
<g transform="translate(316 302) rotate(-16)">
  <path d="M-36 58L6 58L14 122Q14 136 0 136L-24 136Q-36 136 -36 122Z" fill="{INK}"/>
  <path d="M-16 84V112M-2 84V112" stroke="{PAPER}" stroke-opacity=".28" stroke-width="4" stroke-linecap="round"/>
  <rect x="-172" y="-52" width="66" height="104" rx="20" fill="{INK}"/>
  <path d="M-118 -50L62 -98L62 98L-118 50Z" fill="{INK}"/>
  <path d="M-116 -32L56 -70L56 -48L-116 -6Z" fill="{INK3}"/>
  <path d="M-12 -74.5L20 -87.3L20 87.3L-12 74.5Z" fill="{EMBER}"/>
  <ellipse cx="64" cy="0" rx="25" ry="99" fill="{EMBER}" stroke="{INK}" stroke-width="3"/>
  <ellipse cx="70" cy="0" rx="8" ry="74" fill="{INK}" fill-opacity=".3"/>
  <path d="M-150 -20H-128" stroke="{PAPER}" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"/>
</g>

<!-- audience profiles -->
{profile(574, 150, SKY, -7, 635, 188)}
{profile(596, 262, EMBER, 0, 657, 300)}
{profile(574, 374, INK, 7, 635, 412)}

<!-- value note -->
<g transform="rotate(-6 214 444)">
  <rect x="138" y="404" width="164" height="92" rx="16" fill="{INK}" fill-opacity=".1"/>
  {card(132, 397, 164, 92, rx=16)}
  {chip(148, 412, "VALUE", fill=EMBER, stroke=INK, h=25, size=9.2)}
  {bars(148, 452, [116, 78], h=6, gap=8, op=0.22)}
</g>

<!-- accents -->
<path d="M132 176v20M122 186h20" stroke="{EMBER}" stroke-width="2.6" stroke-linecap="round"/>
<circle cx="172" cy="232" r="4" fill="{SKY}"/>
<circle cx="704" cy="482" r="5" fill="{EMBER}"/>
<circle cx="560" cy="500" r="3" fill="{INK}" fill-opacity=".4"/>
"""
    return frame(
        "02",
        "SERVICE / MARKETING SOLUTIONS",
        "Marketing solutions plate",
        "A megaphone broadcasts three widening message rings toward three audience profile cards, with a value proposition note in the corner.",
        body,
        warm=True,
    )


# ---------------------------------------------------------------------------
# 03 — Advertising Solutions
# ---------------------------------------------------------------------------
def advertising_solutions():
    bar_heights = [20, 34, 26, 44, 36, 58, 70]
    bars_svg = ""
    for i, h in enumerate(bar_heights):
        x = 534 + i * 22
        color = EMBER if i in (3, 6) else (SKY if i == 0 else INK)
        op = 1 if i in (3, 6) else (1 if i == 0 else (0.3 if i % 2 else 0.18))
        bars_svg += f'<rect x="{x}" y="{466 - h}" width="14" height="{h}" rx="4" fill="{color}" fill-opacity="{op}"/>'

    body = f"""
<!-- billboard -->
<rect x="262" y="190" width="300" height="176" rx="22" fill="{INK}" fill-opacity=".14"/>
{card(254, 180, 300, 176, fill=INK, rx=22)}
<circle cx="330" cy="262" r="60" stroke="{EMBER2}" stroke-opacity=".35" stroke-width="1.6" stroke-dasharray="3 7"/>
<circle cx="330" cy="262" r="43" fill="{EMBER}"/>
<circle cx="330" cy="262" r="22" fill="none" stroke="{INK}" stroke-width="5"/>
<circle cx="330" cy="262" r="7" fill="{INK}"/>
<rect x="400" y="212" width="126" height="13" rx="6.5" fill="{PAPER}"/>
<rect x="400" y="235" width="92" height="13" rx="6.5" fill="{PAPER}" fill-opacity=".55"/>
<rect x="400" y="262" width="56" height="12" rx="6" fill="{EMBER}"/>
{T(400, 304, "PROMOTIONAL MESSAGE", size=8.4, fill=PAPER, op=0.62, ls=1.9)}
<path d="M322 356V432M486 356V432" stroke="{INK}" stroke-width="5" stroke-linecap="round"/>
<path d="M282 434H526" stroke="{INK}" stroke-width="5" stroke-linecap="round"/>

<!-- targeting reticle -->
<circle cx="248" cy="344" r="44" stroke="{PAPER2}" stroke-width="9"/>
<circle cx="248" cy="344" r="44" stroke="{EMBER}" stroke-width="3"/>
<g stroke="{EMBER}" stroke-width="3" stroke-linecap="round">
  <path d="M248 280V304M248 384V408M184 344H208M288 344H312"/>
</g>
<circle cx="248" cy="344" r="6" fill="{EMBER}"/>
<path d="M248 322v10M248 356v10M226 344h10M260 344h10" stroke="{INK}" stroke-width="2" stroke-linecap="round"/>

<!-- small ad unit -->
<g transform="rotate(-8 208 190)">
  <rect x="146" y="156" width="140" height="82" rx="16" fill="{INK}" fill-opacity=".1"/>
  {card(140, 148, 140, 84, rx=16)}
  <circle cx="166" cy="178" r="11" fill="{EMBER}"/>
  {bars(184, 166, [74, 46], h=6, gap=7, op=0.22)}
  {chip(154, 196, "AD UNIT", h=21, size=8, ls=1.6, sw=1.2)}
</g>

<!-- performance card -->
<rect x="518" y="400" width="190" height="96" rx="18" fill="{INK}" fill-opacity=".1"/>
{card(512, 392, 190, 96, rx=18)}
{bars_svg}
<path d="M530 466H684" stroke="{INK}" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"/>
{T(530, 412, "PERFORMANCE", size=8.6, op=0.55, ls=1.9)}

<!-- trend arrow -->
<path d="M558 172C612 126 664 146 672 214" stroke="{EMBER}" stroke-width="2.8" stroke-dasharray="3 8" stroke-linecap="round" marker-end="url(#ah-ember)"/>

{chip(140, 446, "CAMPAIGN PLANNING")}
{chip(140, 486, "AUDIENCE TARGETING", fill=INK, stroke=INK, color=PAPER)}

<path d="M132 268v18M123 277h18" stroke="{INK}" stroke-width="2.4" stroke-linecap="round" stroke-opacity=".6"/>
<circle cx="700" cy="300" r="5" fill="{SKY}"/>
"""
    return frame(
        "03",
        "SERVICE / ADVERTISING SOLUTIONS",
        "Advertising solutions plate",
        "A billboard stands on two legs with a headline area and an ember disc, overlaid by a targeting reticle and a small performance bar chart.",
        body,
        warm=True,
    )


# ---------------------------------------------------------------------------
# 04 — Sales & Customer Acquisition
# ---------------------------------------------------------------------------
def sales_acquisition():
    steps = [
        (168, 432, INK3),
        (254, 376, INK3),
        (340, 320, INK),
        (426, 264, INK),
    ]
    blocks = ""
    for i, (x, top, color) in enumerate(steps):
        blocks += f"""
<rect x="{x}" y="{top}" width="86" height="{474 - top}" rx="8" fill="{color}"/>
<rect x="{x}" y="{top}" width="86" height="9" rx="4.5" fill="{PAPER}" fill-opacity=".22"/>
<circle cx="{x + 43}" cy="{top + 42}" r="15" fill="{PAPER2}"/>
<path d="M{x + 36} {top + 42}l5 5 9-10" stroke="{EMBERINK}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
{T(x + 43, top + 86, '0' + str(i + 1), size=10.5, fill=PAPER, op=0.6, anchor='middle', ls=2)}"""

    body = f"""
<circle cx="416" cy="300" r="204" stroke="{INK}" stroke-opacity=".12" stroke-width="1.2" stroke-dasharray="3 8"/>

<!-- landing platform -->
<rect x="512" y="264" width="132" height="210" rx="10" fill="{EMBER}"/>
<rect x="512" y="264" width="132" height="10" rx="5" fill="{PAPER}" fill-opacity=".35"/>
<rect x="528" y="292" width="100" height="7" rx="3.5" fill="{INK}" fill-opacity=".22"/>
<rect x="528" y="308" width="66" height="7" rx="3.5" fill="{INK}" fill-opacity=".14"/>

{blocks}

<!-- ground -->
<path d="M112 476H696" stroke="{INK}" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round"/>

<!-- rising path -->
<path d="M132 452C246 430 300 356 392 316C452 290 500 250 548 226" stroke="{EMBER}" stroke-width="3.4" stroke-linecap="round" marker-end="url(#ah-ember)"/>
<circle cx="168" cy="440" r="5" fill="{PAPER2}" stroke="{EMBER}" stroke-width="2.6"/>
<circle cx="392" cy="316" r="5" fill="{PAPER2}" stroke="{EMBER}" stroke-width="2.6"/>

<!-- flag -->
<path d="M576 262V146" stroke="{INK}" stroke-width="4.4" stroke-linecap="round"/>
<circle cx="576" cy="140" r="6.5" fill="{INK}"/>
<path d="M576 152L656 174L576 198Z" fill="{EMBER2}" stroke="{INK}" stroke-width="2.4" stroke-linejoin="round"/>
<path d="M594 170l10 4-10 4" stroke="{INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>

<!-- step labels -->
{T(178, 504, "OUTREACH", size=9, op=0.5, anchor="middle", ls=2)}
{T(264, 504, "ENGAGE", size=9, op=0.5, anchor="middle", ls=2)}
{T(350, 504, "APPOINTMENT", size=9, op=0.5, anchor="middle", ls=2)}
{T(436, 504, "FOLLOW-UP", size=9, op=0.5, anchor="middle", ls=2)}
{T(578, 504, "CUSTOMER WON", size=9, fill=EMBERINK, op=0.95, anchor="middle", ls=2)}

<!-- accents -->
<g fill="{SKY}"><circle cx="150" cy="232" r="5"/><circle cx="182" cy="200" r="2.8"/></g>
<g fill="{EMBER}"><circle cx="682" cy="360" r="4.4"/></g>
<path d="M664 200v18M655 209h18" stroke="{EMBER}" stroke-width="2.4" stroke-linecap="round"/>
"""
    return frame(
        "04",
        "SERVICE / SALES & CUSTOMER ACQUISITION",
        "Sales and customer acquisition plate",
        "Four ascending staircase blocks with check marks lead to an ember landing platform flying a flag, traced by a rising ember path.",
        body,
        warm=True,
    )


# ---------------------------------------------------------------------------
# 05 — Insurance Campaign Support
# ---------------------------------------------------------------------------
def insurance_support():
    body = f"""
<!-- orbit -->
<circle cx="404" cy="292" r="206" stroke="{INK}" stroke-opacity=".16" stroke-width="1.3" stroke-dasharray="3 9"/>

<!-- policy document behind -->
<g transform="rotate(8 520 306)">
  <rect x="452" y="184" width="164" height="248" rx="16" fill="{INK}" fill-opacity=".12"/>
  {card(444, 176, 164, 248, rx=16)}
  <rect x="444" y="176" width="164" height="44" rx="16" fill="{INK}"/>
  <rect x="444" y="200" width="164" height="20" fill="{INK}"/>
  {T(464, 204, "POLICY", size=10, fill=PAPER, op=0.85, ls=2.4)}
  {bars(464, 242, [104, 84, 112, 70], op=0.22)}
  <circle cx="548" cy="364" r="24" fill="{EMBER}"/>
<path d="M548 350l4.2 8.6 9.4 1.4-6.8 6.6 1.6 9.4-8.4-4.4-8.4 4.4 1.6-9.4-6.8-6.6 9.4-1.4z" fill="{INK}"/>
</g>

<!-- shield -->
<path d="M328 150L444 190V306C444 382 394 436 328 458C262 436 212 382 212 306V190Z" fill="{INK}" fill-opacity=".14" transform="translate(8 10)"/>
<path d="M328 150L444 190V306C444 382 394 436 328 458C262 436 212 382 212 306V190Z" fill="{INK}"/>
<path d="M328 172L424 205V306C424 368 382 414 328 434Z" fill="{EMBER}"/>
<path d="M328 150L444 190V306C444 382 394 436 328 458C262 436 212 382 212 306V190Z" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>
<path d="M328 172L424 205V306C424 368 382 414 328 434C288 419 258 391 244 356" stroke="{PAPER2}" stroke-opacity=".55" stroke-width="2" stroke-linejoin="round"/>
<path d="M282 304l32 32 62-70" stroke="{PAPER2}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>

<!-- verification nodes -->
<g stroke="{INK}" stroke-opacity=".45" stroke-width="1.6" stroke-dasharray="2 6" stroke-linecap="round">
  <path d="M196 150L236 186"/><path d="M470 120L440 176"/><path d="M178 420L226 392"/>
</g>
<g>
  <circle cx="188" cy="142" r="17" fill="{PAPER2}" stroke="{INK}" stroke-width="2"/>
  <path d="M181 142l5 5 9-10" stroke="{EMBERINK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="480" cy="110" r="17" fill="{PAPER2}" stroke="{INK}" stroke-width="2"/>
  <circle cx="480" cy="110" r="6" fill="{EMBER}"/>
  <circle cx="170" cy="428" r="17" fill="{PAPER2}" stroke="{INK}" stroke-width="2"/>
  <circle cx="170" cy="428" r="6" fill="{SKY}" stroke="{INK}" stroke-width="1.6"/>
</g>

<!-- ribbon -->
<path d="M196 474H460" stroke="{INK}" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
{chip(232, 486, "COMPLIANCE-FIRST WORKFLOWS", fill=INK, stroke=INK, color=PAPER, h=28, size=9.2)}
{chip(150, 346, "QUALIFIED", fill=EMBER, stroke=INK, h=25, size=9)}

<g fill="{SKY}"><circle cx="672" cy="182" r="5"/><circle cx="694" cy="226" r="2.8"/></g>
<g fill="{EMBER}"><circle cx="648" cy="478" r="4.4"/></g>
"""
    return frame(
        "05",
        "SERVICE / INSURANCE CAMPAIGN SUPPORT",
        "Insurance campaign support plate",
        "A large two-tone shield with a check mark stands in front of a tilted policy document with an ember seal, linked to verification nodes.",
        body,
        warm=True,
    )


# ---------------------------------------------------------------------------
# 06 — Business Process Outsourcing
# ---------------------------------------------------------------------------
def bpo():
    def connector(x1, y1, x2, y2):
        return f'<path d="M{x1} {y1}H{x2}" stroke="{INK}" stroke-opacity=".3" stroke-width="2" stroke-dasharray="2 6" stroke-linecap="round"/>'

    body = f"""
<circle cx="400" cy="300" r="204" stroke="{INK}" stroke-opacity=".12" stroke-width="1.2" stroke-dasharray="3 8"/>

<!-- gears -->
{gear(334, 272, 112, 90, 30, 12, fill=INK, rot=8)}
<circle cx="334" cy="272" r="52" stroke="{PAPER}" stroke-opacity=".22" stroke-width="2" stroke-dasharray="4 7"/>
<path d="M334 234v-18M334 310v18M296 272h-18M372 272h18" stroke="{PAPER}" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>

{gear(476, 368, 66, 50, 16, 9, fill=EMBER, rot=10)}
<circle cx="476" cy="368" r="30" stroke="{INK}" stroke-opacity=".35" stroke-width="2"/>

{gear(238, 388, 46, 35, 11, 8, fill=SKY, rot=0)}

<!-- hand-off arrow between gears -->
<path d="M388 346C404 362 420 372 440 380" stroke="{INK}" stroke-width="3" stroke-linecap="round" marker-end="url(#ah)"/>

<!-- workflow lanes -->
<g>
  <rect x="560" y="170" width="156" height="40" rx="12" fill="{PAPER2}" stroke="{INK}" stroke-width="2"/>
  <circle cx="580" cy="190" r="7" fill="{EMBER}"/>
  <rect x="596" y="187" width="86" height="6" rx="3" fill="{INK}" fill-opacity=".22"/>

  <rect x="586" y="228" width="156" height="40" rx="12" fill="{PAPER2}" stroke="{INK}" stroke-width="2"/>
  <circle cx="606" cy="248" r="7" fill="{SKY}" stroke="{INK}" stroke-width="1.6"/>
  <rect x="622" y="245" width="86" height="6" rx="3" fill="{INK}" fill-opacity=".22"/>

  <rect x="560" y="286" width="156" height="40" rx="12" fill="{INK}"/>
  <circle cx="580" cy="306" r="7" fill="{EMBER}"/>
  <rect x="596" y="303" width="86" height="6" rx="3" fill="{PAPER}" fill-opacity=".5"/>
</g>
<path d="M636 212V224M660 270V282" stroke="{INK}" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/>

<!-- input / output -->
<path d="M172 232H208" stroke="{INK}" stroke-width="2.6" stroke-linecap="round" marker-end="url(#ah)"/>
{T(148, 222, "TASKS IN", size=9, op=0.55, ls=2)}
<path d="M522 160C548 146 560 142 560 142" stroke="none"/>
<path d="M720 306C752 322 760 356 742 398" stroke="{INK}" stroke-width="2.6" stroke-linecap="round" marker-end="url(#ah)"/>
{T(700, 436, "OUTCOMES OUT", size=9, fill=EMBERINK, op=0.95, anchor="end", ls=2)}

<!-- lane strip -->
{chip(150, 486, "DEFINED SCOPE", h=27, size=9.2)}
{chip(290, 486, "SERVICE LEVELS", h=27, size=9.2)}
{chip(440, 486, "REPORTING", h=27, size=9.2)}
{chip(560, 486, "FLEXIBLE ENGAGEMENT", fill=EMBER, stroke=INK, h=27, size=9.2)}

<g fill="{SKY}"><circle cx="148" cy="160" r="5"/></g>
<g fill="{EMBER}"><circle cx="676" cy="126" r="4.4"/></g>
"""
    return frame(
        "06",
        "SERVICE / BUSINESS PROCESS OUTSOURCING",
        "Business process outsourcing plate",
        "Three interlocking gears in ink, ember, and sky sit beside workflow lanes showing tasks flowing in and outcomes flowing out.",
        body,
        warm=True,
    )


# ---------------------------------------------------------------------------
# 07 — Customer Engagement & Support
# ---------------------------------------------------------------------------
def customer_support():
    body = f"""
<!-- loop -->
<circle cx="400" cy="296" r="190" stroke="{INK}" stroke-opacity=".2" stroke-width="1.8" stroke-dasharray="4 10" stroke-linecap="round"/>
<g fill="{PAPER2}" stroke="{INK}" stroke-width="2.2">
  <circle cx="400" cy="106" r="15"/>
  <circle cx="566" cy="390" r="15"/>
  <circle cx="232" cy="390" r="15"/>
</g>
<path d="M393 106l5 5 9-9" stroke="{EMBERINK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M560 390h12M566 384v12" stroke="{INK}" stroke-width="2.6" stroke-linecap="round"/>
<path d="M232 383v14M226 386l6-4 6 4M226 394l6 4 6-4" stroke="{INK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
<g fill="{EMBER}">
  <path d="M566 106l9-10-3 10 9 0z" transform="rotate(40 566 106)"/>
</g>

<!-- big incoming bubble (ink) -->
<g transform="rotate(-4 320 258)">
  <path d="M236 190h172a22 22 0 0 1 22 22v82a22 22 0 0 1-22 22h-118l-38 32 8-32h-24a22 22 0 0 1-22-22v-82a22 22 0 0 1 22-22z" fill="{INK}" fill-opacity=".12" transform="translate(7 9)"/>
  <path d="M236 190h172a22 22 0 0 1 22 22v82a22 22 0 0 1-22 22h-118l-38 32 8-32h-24a22 22 0 0 1-22-22v-82a22 22 0 0 1 22-22z" fill="{INK}"/>
  <circle cx="278" cy="254" r="11" fill="{EMBER}"/>
  <rect x="300" y="230" width="104" height="9" rx="4.5" fill="{PAPER}" fill-opacity=".85"/>
  <rect x="300" y="248" width="84" height="9" rx="4.5" fill="{PAPER}" fill-opacity=".45"/>
  <rect x="300" y="266" width="58" height="9" rx="4.5" fill="{EMBER}"/>
</g>

<!-- reply bubble (paper) -->
<g transform="rotate(4 492 344)">
  <path d="M404 278h176a22 22 0 0 1 22 22v74a22 22 0 0 1-22 22h-26l8 30-36-30h-122a22 22 0 0 1-22-22v-74a22 22 0 0 1 22-22z" fill="{INK}" fill-opacity=".1" transform="translate(7 9)"/>
  <path d="M404 278h176a22 22 0 0 1 22 22v74a22 22 0 0 1-22 22h-26l8 30-36-30h-122a22 22 0 0 1-22-22v-74a22 22 0 0 1 22-22z" fill="{PAPER2}" stroke="{INK}" stroke-width="2.4"/>
  <circle cx="446" cy="334" r="17" fill="{EMBER}"/>
  <path d="M439 334l5 5 10-11" stroke="{INK}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
  {bars(478, 314, [100, 76], h=9, gap=9, op=0.24)}
  {T(478, 372, "FOLLOW-UP SENT", size=8.6, fill=EMBERINK, op=0.95, ls=2)}
</g>

<!-- typing bubble (ember) -->
<g transform="rotate(-8 470 164)">
  <rect x="414" y="136" width="112" height="56" rx="20" fill="{EMBER}" stroke="{INK}" stroke-width="2.4"/>
  <path d="M440 190l-6 22 24-20" fill="{EMBER}" stroke="{INK}" stroke-width="2.4" stroke-linejoin="round"/>
  <g fill="{INK}">
    <circle cx="448" cy="164" r="6"/><circle cx="470" cy="164" r="6"/><circle cx="492" cy="164" r="6"/>
  </g>
</g>

<!-- small bubble (paper) -->
<g transform="rotate(8 190 396)">
  <path d="M140 370h92a18 18 0 0 1 18 18v20a18 18 0 0 1-18 18h-56l-24 20 4-20h-16a18 18 0 0 1-18-18v-20a18 18 0 0 1 18-18z" fill="{PAPER2}" stroke="{INK}" stroke-width="2.2"/>
  <rect x="152" y="390" width="70" height="7" rx="3.5" fill="{INK}" fill-opacity=".3"/>
  <rect x="152" y="403" width="44" height="7" rx="3.5" fill="{INK}" fill-opacity=".16"/>
</g>

<!-- accents -->
<g fill="{SKY}"><circle cx="636" cy="176" r="5"/><circle cx="662" cy="212" r="2.8"/></g>
<g fill="{EMBER}"><circle cx="146" cy="176" r="4.4"/></g>
<path d="M168 214v18M159 223h18" stroke="{INK}" stroke-width="2.4" stroke-linecap="round" stroke-opacity=".55"/>
"""
    return frame(
        "07",
        "SERVICE / CUSTOMER ENGAGEMENT & SUPPORT",
        "Customer engagement and support plate",
        "Three conversation bubbles in ink, ember, and paper are connected by a dotted loop with check, plus, and repeat markers.",
        body,
        warm=True,
    )


SERVICE_ART = {
    "lead-generation": lead_generation,
    "marketing-solutions": marketing_solutions,
    "advertising-solutions": advertising_solutions,
    "sales-customer-acquisition": sales_acquisition,
    "insurance-campaign-support": insurance_support,
    "business-process-outsourcing": bpo,
    "customer-engagement-support": customer_support,
}
