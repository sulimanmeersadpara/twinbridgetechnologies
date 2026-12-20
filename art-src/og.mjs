/**
 * Renders the Open Graph / social share cards (1200×630 PNG) and app icons
 * from the brand system. Run from the project root:
 *
 *   node art-src/og.mjs
 *
 * Needs `playwright` (Chromium) and `sharp`. If they are not installed in
 * this project, point to them with PLAYWRIGHT_PATH / SHARP_PATH.
 */
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import fs from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");

function load(name, envVar, fallbacks) {
  const candidates = [envVar && process.env[envVar], name, ...fallbacks].filter(Boolean);
  for (const candidate of candidates) {
    try {
      return require(candidate);
    } catch {
      /* try next */
    }
  }
  throw new Error(`Could not load ${name}. Set ${envVar} to its path.`);
}

const playwright = load("playwright", "PLAYWRIGHT_PATH", ["/opt/freecode-tools/node_modules/playwright"]);
const sharp = load("sharp", "SHARP_PATH", [
  path.join(ROOT, "..", "node_modules", "sharp"),
  "/opt/freecode-tools/node_modules/sharp",
]);

const fontFile = (...parts) => path.join(ROOT, "node_modules", ...parts);
const fontData = (file) => fs.readFileSync(file).toString("base64");
const fonts = {
  serif: fontData(fontFile("@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2")),
  serifItalic: fontData(fontFile("@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-italic.woff2")),
  sans: fontData(fontFile("@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2")),
  mono: fontData(fontFile("@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2")),
};

const FONT_FACES = `
@font-face{font-family:"Instrument Serif";font-style:normal;font-weight:200 800;src:url(data:font/woff2;base64,${fonts.serif}) format("woff2")}
@font-face{font-family:"Instrument Serif";font-style:italic;font-weight:200 800;src:url(data:font/woff2;base64,${fonts.serifItalic}) format("woff2")}
@font-face{font-family:"Manrope";font-style:normal;font-weight:200 800;src:url(data:font/woff2;base64,${fonts.sans}) format("woff2")}
@font-face{font-family:"JetBrains Mono";font-style:normal;font-weight:100 800;src:url(data:font/woff2;base64,${fonts.mono}) format("woff2")}
`;

const BRIDGE = `
<svg class="bridge" viewBox="0 0 620 420" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="g1" cx="50%" cy="46%" r="52%">
      <stop offset="0%" stop-color="#2563FF" stop-opacity=".38"/>
      <stop offset="60%" stop-color="#2563FF" stop-opacity=".07"/>
      <stop offset="100%" stop-color="#2563FF" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="cardg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#1D4ED8"/><stop offset="100%" stop-color="#0B2160"/>
    </linearGradient>
  </defs>
  <circle cx="310" cy="200" r="250" fill="url(#g1)"/>
  <g stroke="rgba(226,236,255,.1)" stroke-width="1" stroke-dasharray="2 9">
    <path d="M0 120H620M0 240H620"/>
  </g>
  <!-- cables -->
  <g stroke="rgba(226,236,255,.42)" stroke-width="2.2" stroke-linecap="round">
    <path d="M40 398 Q 100 254 210 176"/>
    <path d="M210 176 Q 310 372 410 176"/>
    <path d="M410 176 Q 520 254 580 398"/>
  </g>
  <g stroke="rgba(226,236,255,.45)" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="30 290">
    <path d="M210 176 Q 310 372 410 176" stroke="#6EA8FF"/>
    <path d="M40 398 Q 100 254 210 176" stroke="#6EA8FF"/>
  </g>
  <!-- suspenders -->
  <g stroke="rgba(226,236,255,.2)" stroke-width="1.1">
    ${Array.from({ length: 9 }, (_, i) => {
      const t = (i + 1) / 10;
      const x = 210 + t * 200;
      const y = (1 - t) * (1 - t) * 176 + 2 * (1 - t) * t * 372 + t * t * 176;
      return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}V370"/>`;
    }).join("")}
  </g>
  <!-- towers -->
  <g fill="#0B1C52" stroke="rgba(226,236,255,.6)" stroke-width="1.8">
    <path d="M197 402 L203 152 H217 L223 402 Z"/>
    <path d="M397 402 L403 152 H417 L423 402 Z"/>
  </g>
  <g stroke="rgba(226,236,255,.6)" stroke-width="2.6" stroke-linecap="round">
    <path d="M196 152H224M396 152H424"/>
  </g>
  <circle cx="210" cy="176" r="6" fill="#6EA8FF"/>
  <circle cx="410" cy="176" r="6" fill="#6EA8FF"/>
  <!-- deck -->
  <path d="M20 370H600" stroke="#EEF4FF" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M40 378H580" stroke="rgba(226,236,255,.2)" stroke-width="1.4"/>
  <!-- anchors -->
  <path d="M14 402 L26 356 H56 L68 402 Z" fill="#0B1C52" stroke="rgba(226,236,255,.45)" stroke-width="1.6"/>
  <path d="M552 402 L564 356 H594 L606 402 Z" fill="#0B1C52" stroke="rgba(226,236,255,.45)" stroke-width="1.6"/>
  <!-- signal cards -->
  <g>
    <rect x="236" y="252" width="164" height="50" rx="13" fill="url(#cardg)" stroke="rgba(226,236,255,.26)"/>
    <circle cx="259" cy="277" r="10.5" fill="#2563FF"/>
    <path d="M254.5 277l3.4 3.4 6.2-6.8" stroke="#06143A" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="279" y="274" font-family="JetBrains Mono, monospace" font-size="8.6" letter-spacing="1.5" fill="#EEF4FF">QUALIFIED LEAD</text>
    <rect x="279" y="280" width="80" height="4" rx="2" fill="rgba(226,236,255,.22)"/>
    <rect x="279" y="288" width="48" height="4" rx="2" fill="rgba(226,236,255,.12)"/>
  </g>
  <g>
    <rect x="392" y="206" width="170" height="50" rx="13" fill="url(#cardg)" stroke="rgba(226,236,255,.26)"/>
    <circle cx="415" cy="231" r="10.5" fill="#7DD3FC"/>
    <path d="M410 231h10M415 226v10" stroke="#06143A" stroke-width="1.7" stroke-linecap="round"/>
    <text x="435" y="228" font-family="JetBrains Mono, monospace" font-size="8.6" letter-spacing="1.5" fill="#EEF4FF">APPOINTMENT SET</text>
    <rect x="435" y="234" width="90" height="4" rx="2" fill="rgba(226,236,255,.22)"/>
    <rect x="435" y="242" width="56" height="4" rx="2" fill="rgba(226,236,255,.12)"/>
  </g>
</svg>`;

const MARK = `
<svg viewBox="0 0 44 44" width="52" height="52" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="44" height="44" rx="13" fill="#2563FF"/>
  <path d="M9 30c5.6-13 20.4-13 26 0" stroke="#06143A" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M7 31.5h30" stroke="#06143A" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M15 31V15M29 31V15" stroke="#06143A" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M15 18.5h14" stroke="#06143A" stroke-width="2" stroke-linecap="round" opacity=".55"/>
  <circle cx="22" cy="8.6" r="2.2" fill="#06143A"/>
</svg>`;

const CARDS = {
  "og-home": {
    eyebrow: "BUSINESS GROWTH PARTNER",
    l1: "Connecting Businesses.",
    l2: "Delivering Results.",
    sub: "Reliable lead generation, strategic marketing, advertising, and business support solutions designed to strengthen customer acquisition.",
    foot: "LEAD GENERATION · MARKETING · ADVERTISING · CUSTOMER ACQUISITION",
  },
  "og-default": {
    eyebrow: "TWIN BRIDGE TECHNOLOGIES",
    l1: "Connecting Businesses.",
    l2: "Delivering Results.",
    sub: "An international business solutions company focused on lead generation, marketing, advertising, customer acquisition, and outsourced business support.",
    foot: "LEAD GENERATION · MARKETING · ADVERTISING · BPO",
  },
  "og-about": {
    eyebrow: "ABOUT US",
    l1: "Your business growth",
    l2: "partner.",
    sub: "An international business solutions company focused on lead generation, marketing, advertising, customer acquisition, and outsourced business support.",
    foot: "INTEGRITY · QUALITY · ACCOUNTABILITY · PARTNERSHIP",
  },
  "og-services": {
    eyebrow: "OUR SERVICES",
    l1: "Solutions that move",
    l2: "business forward.",
    sub: "Lead generation, marketing, advertising, sales and customer acquisition, insurance campaign support, BPO, and customer engagement.",
    foot: "SEVEN SPECIALISED SERVICES · TAILORED TO YOUR GOALS",
  },
  "og-contact": {
    eyebrow: "CONTACT US",
    l1: "Let's build something",
    l2: "great together.",
    sub: "Have a project in mind? Tell us about your goals and our team will review your inquiry and get back to you.",
    foot: "PRIMARY MARKET: UNITED STATES · WELCOME WORLDWIDE",
  },
  "og-industries": {
    eyebrow: "INDUSTRIES WE SERVE",
    l1: "Focused support for the",
    l2: "sectors we know best.",
    sub: "Insurance and financial services, healthcare outreach, e-commerce and retail, transportation and logistics, local services, and SMBs.",
    foot: "SIX AREAS OF FOCUS · ONE CONNECTED PARTNER",
  },
  "og-why-us": {
    eyebrow: "WHY CHOOSE US",
    l1: "A partner you can",
    l2: "count on.",
    sub: "A customized approach, focused lead generation, quality-conscious operations, transparent communication, and long-term partnership.",
    foot: "CUSTOMIZED · FLEXIBLE · TRANSPARENT · ACCOUNTABLE",
  },
};

function html(card) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
${FONT_FACES}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1200px;height:630px;background:#06143A;overflow:hidden}
.card{position:relative;width:1200px;height:630px;overflow:hidden;color:#EEF4FF;
  background:
    radial-gradient(700px 580px at 80% 42%, rgba(37,99,255,.62), transparent 68%),
    radial-gradient(520px 420px at 4% 110%, rgba(154,216,255,.26), transparent 62%),
    linear-gradient(160deg,#0C2880 0%,#071843 56%,#040E2B 100%);}
.grid{position:absolute;inset:0;background-image:linear-gradient(to right,rgba(226,236,255,.055) 1px,transparent 1px),linear-gradient(to bottom,rgba(226,236,255,.055) 1px,transparent 1px);background-size:88px 88px;
  -webkit-mask-image:radial-gradient(ellipse 85% 80% at 50% 35%,#000 30%,transparent 100%)}
.wrap{position:relative;z-index:2;display:flex;flex-direction:column;height:100%;padding:56px 72px 46px}
.top{display:flex;align-items:center;justify-content:space-between}
.brand{display:flex;align-items:center;gap:16px}
.brand .name{font-family:"Manrope";font-weight:800;font-size:19px;letter-spacing:.17em;text-transform:uppercase;line-height:1}
.brand .sub{font-family:"JetBrains Mono";font-weight:500;font-size:11px;letter-spacing:.42em;text-transform:uppercase;color:rgba(226,236,255,.55);margin-top:8px}
.url{font-family:"JetBrains Mono";font-size:13px;letter-spacing:.2em;color:rgba(226,236,255,.55);text-transform:uppercase}
.mid{flex:1;display:flex;flex-direction:column;justify-content:center;max-width:690px;padding-bottom:6px}
.eyebrow{display:flex;align-items:center;gap:14px;font-family:"JetBrains Mono";font-weight:600;font-size:14px;letter-spacing:.24em;color:#9AD8FF;text-transform:uppercase}
.eyebrow::before{content:"";width:34px;height:2px;border-radius:2px;background:#6EA8FF;opacity:.9}
h1{font-family:"Instrument Serif";font-weight:800;font-size:78px;line-height:1;letter-spacing:-.045em;margin-top:24px;color:#FFFFFF}
h1 .it{display:block;font-style:normal;color:#7DB8FF}
.sub{font-family:"Manrope";font-weight:500;font-size:21px;line-height:1.55;color:rgba(226,236,255,.74);margin-top:22px;max-width:560px}
.bottom{display:flex;align-items:center;justify-content:space-between;border-top:1px solid rgba(226,236,255,.16);padding-top:20px}
.bottom .l{font-family:"JetBrains Mono";font-size:12.5px;letter-spacing:.2em;color:rgba(226,236,255,.55);text-transform:uppercase}
.bottom .r{display:flex;align-items:center;gap:10px;font-family:"Manrope";font-weight:700;font-size:14px;letter-spacing:.01em;color:#FFFFFF;text-transform:none}
.dot{width:8px;height:8px;border-radius:99px;background:#2563FF;display:inline-block}
.bridge{position:absolute;right:-74px;top:142px;width:612px;height:auto;z-index:1;opacity:.96;
  -webkit-mask-image:linear-gradient(to right,transparent 0%,#000 28%);mask-image:linear-gradient(to right,transparent 0%,#000 28%)}
.corner{position:absolute;width:26px;height:26px;border-color:rgba(226,236,255,.35);border-style:solid;border-width:0;z-index:3}
.c1{top:22px;left:24px;border-top-width:1.5px;border-left-width:1.5px}
.c2{top:22px;right:24px;border-top-width:1.5px;border-right-width:1.5px}
.c3{bottom:22px;left:24px;border-bottom-width:1.5px;border-left-width:1.5px}
.c4{bottom:22px;right:24px;border-bottom-width:1.5px;border-right-width:1.5px}
</style></head><body>
<div class="card">
  <div class="grid"></div>
  ${BRIDGE}
  <span class="corner c1"></span><span class="corner c2"></span><span class="corner c3"></span><span class="corner c4"></span>
  <div class="wrap">
    <div class="top">
      <div class="brand">${MARK}<div><div class="name">Twin Bridge</div><div class="sub">Technologies</div></div></div>
      <div class="url">www.twinbridgetechnologies.com</div>
    </div>
    <div class="mid">
      <div class="eyebrow">${card.eyebrow}</div>
      <h1${card.l1.length + card.l2.length > 40 ? ' style="font-size:62px"' : ""}>${card.l1}<span class="it">${card.l2}</span></h1>
      <p class="sub">${card.sub}</p>
    </div>
    <div class="bottom">
      <div class="l">${card.foot}</div>
      <div class="r"><span class="dot"></span>Business Growth Partner</div>
    </div>
  </div>
</div>
</body></html>`;
}

async function main() {
  const ogDir = path.join(ROOT, "public", "images", "og");
  fs.mkdirSync(ogDir, { recursive: true });

  const browser = await playwright.chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium-headless-shell",
  });
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });

  for (const [name, card] of Object.entries(CARDS)) {
    await page.setContent(html(card), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(120);
    const out = path.join(ogDir, `${name}.png`);
    await page.screenshot({ path: out, clip: { x: 0, y: 0, width: 1200, height: 630 } });
    console.log("wrote", path.relative(ROOT, out));
  }
  await browser.close();

  // App icons rendered from the vector mark.
  const iconSvg = fs.readFileSync(path.join(ROOT, "src", "app", "icon.svg"));
  const targets = [
    [512, path.join(ROOT, "public", "icons", "icon-512.png")],
    [192, path.join(ROOT, "public", "icons", "icon-192.png")],
    [180, path.join(ROOT, "src", "app", "apple-icon.png")],
  ];
  for (const [size, out] of targets) {
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await sharp(iconSvg, { density: 360 }).resize(size, size).png().toFile(out);
    console.log("wrote", path.relative(ROOT, out));
  }
}

export { CARDS, html };

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
