/**
 * Renders the hero "glass pipeline" illustration to public/images/hero-pipeline.webp.
 * Run from the project root:  node art-src/hero.mjs
 * Needs playwright (Chromium) + sharp (same lookup rules as og.mjs).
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
const FONT_FACES = `
@font-face{font-family:"Jakarta";font-style:normal;font-weight:200 800;src:url(data:font/woff2;base64,${fontData(
  fontFile("@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2"),
)} format("woff2")}
@font-face{font-family:"Manrope";font-style:normal;font-weight:200 800;src:url(data:font/woff2;base64,${fontData(
  fontFile("@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2"),
)} format("woff2")}
@font-face{font-family:"JetBrains Mono";font-style:normal;font-weight:100 800;src:url(data:font/woff2;base64,${fontData(
  fontFile("@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2"),
)} format("woff2")}
`;

const BARS = [38, 54, 44, 68, 58, 86, 72, 100];
const barHtml = BARS.map(
  (h, i) =>
    `<div class="bar-slot"><div class="bar ${i === 7 ? "hot" : ""}" style="height:${h}%"></div><span>${["M", "T", "W", "T", "F", "S", "S", "M"][i]}</span></div>`,
).join("");

const HTML = `<!doctype html><html><head><meta charset="utf-8"><style>
${FONT_FACES}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1120px;height:1040px;background:transparent;overflow:hidden;font-family:"Manrope",sans-serif;color:#0B2160}
.stage{position:relative;width:1120px;height:1040px}

/* 3d sphere */
.sphere{position:absolute;right:28px;top:18px;width:320px;height:320px;border-radius:50%;
  background:radial-gradient(circle at 32% 26%, #E4F3FF 0%, #93CCFF 16%, #4C8DFF 44%, #1E50E6 66%, #0A1E7A 100%);
  box-shadow:0 70px 110px -30px rgba(15,55,200,.65), inset -26px -34px 70px rgba(4,12,70,.5), inset 14px 16px 40px rgba(255,255,255,.35);}
.sphere::after{content:"";position:absolute;left:22%;top:16%;width:26%;height:16%;border-radius:50%;background:rgba(255,255,255,.55);filter:blur(10px);transform:rotate(-24deg)}
.sphere-shadow{position:absolute;right:60px;top:322px;width:250px;height:34px;border-radius:50%;background:rgba(4,14,70,.35);filter:blur(18px)}

/* small glass ball */
.orb{position:absolute;left:46px;top:70px;width:132px;height:132px;border-radius:50%;
  background:radial-gradient(circle at 34% 28%, #FFFFFF 0%, #CFE6FF 22%, #6EA8FF 58%, #2563FF 82%, #12349E 100%);
  box-shadow:0 40px 60px -22px rgba(20,70,220,.6), inset -10px -14px 28px rgba(6,24,110,.45);}

/* torus ring */
.ring{position:absolute;left:-150px;top:470px;width:560px;height:560px;border-radius:50%;
  background:conic-gradient(from 210deg, #D9EEFF, #6EA8FF, #2563FF, #0C2880, #5B9BFF, #BFE3FF, #2563FF, #D9EEFF);
  -webkit-mask:linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);-webkit-mask-composite:xor;
  mask:linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);mask-composite:exclude;
  padding:58px;transform:rotate(-28deg) scaleY(.72);opacity:.96;filter:saturate(1.05);
  box-shadow:0 60px 90px -40px rgba(20,70,220,.55)}
.ring-soft{position:absolute;left:-40px;top:640px;width:360px;height:360px;border-radius:50%;
  border:2px dashed rgba(35,90,240,.35);transform:rotate(-20deg) scaleY(.62)}

/* main glass panel */
.panel{position:absolute;left:66px;top:176px;width:766px;height:600px;border-radius:46px;padding:34px 36px;
  background:linear-gradient(155deg, rgba(255,255,255,.96) 0%, rgba(236,244,255,.92) 55%, rgba(214,230,255,.9) 100%);
  border:1.5px solid rgba(255,255,255,.95);
  box-shadow:0 90px 130px -50px rgba(4,14,70,.7), 0 30px 50px -30px rgba(20,70,220,.45), 0 0 0 1px rgba(150,185,255,.35), inset 0 2px 0 rgba(255,255,255,.9);
  transform:perspective(1900px) rotateY(-9deg) rotateX(4deg) rotateZ(-1.2deg);transform-origin:50% 50%}
.p-head{display:flex;align-items:center;justify-content:space-between}
.p-title{display:flex;align-items:center;gap:14px}
.p-mark{width:44px;height:44px;border-radius:14px;background:linear-gradient(140deg,#3D7BFF,#1740CC);display:grid;place-items:center;box-shadow:0 12px 22px -8px rgba(25,75,230,.7)}
.p-title b{display:block;font-family:"Jakarta";font-weight:800;font-size:22px;letter-spacing:-.03em;color:#081C58;line-height:1.1}
.p-title span{display:block;font-size:13px;font-weight:600;color:#5B6E96;margin-top:2px}
.live{display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border-radius:999px;background:#EAF6FF;color:#0F62C9;font-family:"Jakarta";font-weight:700;font-size:13px;border:1px solid #CFE6FF}
.live i{width:9px;height:9px;border-radius:50%;background:#22A2FF;display:block;box-shadow:0 0 0 5px rgba(34,162,255,.2)}

.p-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:26px}
.kpi{border-radius:22px;padding:16px 18px;background:#fff;border:1px solid #DCE8FF;box-shadow:0 12px 24px -18px rgba(16,50,150,.35)}
.kpi small{display:block;font-family:"Jakarta";font-weight:700;font-size:11.5px;letter-spacing:.08em;text-transform:uppercase;color:#6B7FA8}
.kpi .row{display:flex;align-items:flex-end;justify-content:space-between;margin-top:8px}
.kpi strong{font-family:"Jakarta";font-weight:800;font-size:30px;letter-spacing:-.04em;color:#081C58;line-height:1}
.kpi em{font-style:normal;font-family:"Jakarta";font-weight:700;font-size:11.5px;padding:5px 9px;border-radius:999px;background:#E7F8EF;color:#0E8A52}
.kpi em.blue{background:#E8F1FF;color:#1E56D6}
.kpi .spark{height:6px;border-radius:6px;background:linear-gradient(90deg,#2563FF,#9AD8FF);margin-top:13px}
.kpi .spark.s2{width:64%}.kpi .spark.s3{width:82%}

.p-body{display:grid;grid-template-columns:1.55fr 1fr;gap:18px;margin-top:18px}
.chart{border-radius:24px;background:#fff;border:1px solid #DCE8FF;padding:18px 20px 14px;box-shadow:0 12px 24px -18px rgba(16,50,150,.35);height:238px;display:flex;flex-direction:column}
.chart-top{display:flex;justify-content:space-between;align-items:center}
.chart-top b{font-family:"Jakarta";font-weight:800;font-size:15px;color:#081C58}
.chart-top span{font-size:11.5px;font-weight:700;color:#2563FF;background:#EAF1FF;padding:5px 10px;border-radius:999px}
.slots{flex:1;display:flex;align-items:flex-end;gap:14px;margin-top:12px;padding-bottom:2px;
  background:repeating-linear-gradient(to top, transparent 0 47px, #E6EEFF 47px 48px)}
.bar-slot{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:6px}
.bar{width:100%;max-width:30px;border-radius:9px 9px 5px 5px;background:linear-gradient(180deg,#9AD8FF 0%,#4C8DFF 45%,#2563FF 100%);box-shadow:0 10px 16px -10px rgba(37,99,255,.7)}
.bar.hot{background:linear-gradient(180deg,#8FD0FF 0%,#2E6BFF 40%,#1234A8 100%);box-shadow:0 14px 20px -10px rgba(20,60,220,.8)}
.bar-slot span{font-family:"Jakarta";font-weight:700;font-size:10.5px;color:#7B8DB3}

.side{border-radius:24px;background:linear-gradient(170deg,#12349E 0%,#0B2160 55%,#071843 100%);border:1px solid #2444B0;padding:18px 18px 14px;color:#fff;height:238px;box-shadow:0 20px 30px -20px rgba(6,20,90,.7);display:flex;flex-direction:column}
.side b{font-family:"Jakarta";font-weight:800;font-size:15px}
.donut-row{display:flex;align-items:center;gap:14px;margin-top:14px}
.donut{width:104px;height:104px;border-radius:50%;background:conic-gradient(#6EA8FF 0 38%, #9AD8FF 38% 66%, #2563FF 66% 86%, rgba(255,255,255,.18) 86% 100%);display:grid;place-items:center;position:relative;flex:none}
.donut::before{content:"";position:absolute;inset:15px;border-radius:50%;background:#0E2A7E}
.donut span{position:relative;font-family:"Jakarta";font-weight:800;font-size:20px;letter-spacing:-.03em}
.legend{display:flex;flex-direction:column;gap:9px;flex:1}
.legend div{display:flex;align-items:center;gap:8px;font-size:12px;font-weight:600;color:rgba(226,238,255,.86)}
.legend i{width:9px;height:9px;border-radius:3px;display:block}
.legend b{margin-left:auto;font-family:"Jakarta";font-weight:700;font-size:12px;color:#fff}
.side-foot{margin-top:auto;padding-top:12px;border-top:1px solid rgba(160,195,255,.22);display:flex;justify-content:space-between;font-family:"Jakarta";font-weight:700;font-size:11.5px;color:rgba(200,220,255,.8)}

/* floating cards */
.fcard{position:absolute;border-radius:26px;padding:18px 20px;background:rgba(255,255,255,.96);border:1px solid rgba(255,255,255,.95);
  box-shadow:0 50px 80px -36px rgba(4,14,70,.6), 0 0 0 1px rgba(160,190,255,.35);display:flex;align-items:center;gap:14px;font-family:"Jakarta"}
.fcard .ico{width:48px;height:48px;border-radius:16px;display:grid;place-items:center;flex:none}
.fcard b{display:block;font-weight:800;font-size:16.5px;letter-spacing:-.02em;color:#081C58;line-height:1.2}
.fcard span{display:block;font-family:"Manrope";font-weight:600;font-size:12.5px;color:#5B6E96;margin-top:3px}
.fc-a{right:12px;top:352px;width:296px;transform:rotate(2.4deg)}
.fc-b{left:8px;top:772px;width:318px;transform:rotate(-2.2deg)}
.fc-c{right:34px;top:740px;width:262px;transform:rotate(-1.2deg);padding:16px 18px}
.fc-c .stack{display:flex;align-items:center;gap:10px}
.fc-c .av{width:34px;height:34px;border-radius:50%;margin-left:-10px;border:2.5px solid #fff;font-family:"Jakarta";font-weight:800;font-size:12px;color:#fff;display:grid;place-items:center}
.fc-c .av:first-child{margin-left:0}
.bar-track{height:8px;border-radius:8px;background:#E3ECFF;margin-top:10px;overflow:hidden;width:100%}
.bar-track i{display:block;height:100%;border-radius:8px;background:linear-gradient(90deg,#2563FF,#7DB8FF)}

.glow{position:absolute;border-radius:50%;filter:blur(70px)}
.g1{left:120px;top:260px;width:560px;height:460px;background:rgba(37,99,255,.38)}
.g2{right:40px;top:520px;width:380px;height:340px;background:rgba(125,211,252,.42)}
</style></head><body><div class="stage">
  <div class="glow g1"></div><div class="glow g2"></div>
  <div class="sphere-shadow"></div>
  <div class="sphere"></div>
  <div class="orb"></div>
  <div class="ring-soft"></div>
  <div class="ring"></div>

  <div class="panel">
    <div class="p-head">
      <div class="p-title">
        <div class="p-mark"><svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 17c3.2-7.6 12.8-7.6 16 0" stroke="#fff" stroke-width="2.1" stroke-linecap="round"/><path d="M2.5 18h19" stroke="#fff" stroke-width="2.1" stroke-linecap="round"/><path d="M8 18V7.6M16 18V7.6" stroke="#fff" stroke-width="2.1" stroke-linecap="round"/></svg></div>
        <div><b>Pipeline overview</b><span>Customer acquisition · this week</span></div>
      </div>
      <span class="live"><i></i> Live</span>
    </div>
    <div class="p-kpis">
      <div class="kpi"><small>New inquiries</small><div class="row"><strong>128</strong><em>+18%</em></div><div class="spark"></div></div>
      <div class="kpi"><small>Qualified leads</small><div class="row"><strong>64</strong><em class="blue">50%</em></div><div class="spark s2"></div></div>
      <div class="kpi"><small>Appointments set</small><div class="row"><strong>27</strong><em>+9</em></div><div class="spark s3"></div></div>
    </div>
    <div class="p-body">
      <div class="chart">
        <div class="chart-top"><b>Qualified leads by day</b><span>Weekly</span></div>
        <div class="slots">${barHtml}</div>
      </div>
      <div class="side">
        <b>Lead sources</b>
        <div class="donut-row">
          <div class="donut"><span>128</span></div>
          <div class="legend">
            <div><i style="background:#9AD8FF"></i>Outbound<b>38%</b></div>
            <div><i style="background:#6EA8FF"></i>Paid media<b>28%</b></div>
            <div><i style="background:#2563FF"></i>Referral<b>20%</b></div>
            <div><i style="background:rgba(255,255,255,.3)"></i>Other<b>14%</b></div>
          </div>
        </div>
        <div class="side-foot"><span>Response window</span><span>Mon – Sat</span></div>
      </div>
    </div>
  </div>

  <div class="fcard fc-a">
    <div class="ico" style="background:linear-gradient(140deg,#3D7BFF,#1740CC);box-shadow:0 12px 22px -8px rgba(25,75,230,.7)">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M5 12.5l4.2 4.2L19 7" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
    <div><b>Lead qualified</b><span>Routed to your sales team</span></div>
  </div>

  <div class="fcard fc-b">
    <div class="ico" style="background:linear-gradient(140deg,#8FD0FF,#2563FF)">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3.5" y="5" width="17" height="15" rx="4" stroke="#fff" stroke-width="2"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M8.5 14.5l2.3 2.3 4.7-4.7" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
    <div style="flex:1"><b>Appointment set</b><span>Confirmed for Tuesday, 10:30 AM</span></div>
  </div>

  <div class="fcard fc-c">
    <div class="stack">
      <div class="av" style="background:#2563FF">AR</div><div class="av" style="background:#4C8DFF">MK</div><div class="av" style="background:#12349E">SJ</div>
      <div style="margin-left:6px"><b style="font-size:15px">Follow-ups queued</b><span>14 conversations in motion</span></div>
    </div>
    <div class="bar-track"><i style="width:72%"></i></div>
  </div>
</div></body></html>`;

async function main() {
  const browser = await playwright.chromium.launch({
    executablePath: process.env.CHROMIUM_PATH || "/usr/bin/chromium-headless-shell",
  });
  const page = await browser.newPage({ viewport: { width: 1120, height: 1040 }, deviceScaleFactor: 2 });
  await page.setContent(HTML, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(200);
  const png = await page.screenshot({ omitBackground: true, type: "png" });
  await browser.close();

  const outDir = path.join(ROOT, "public", "images");
  fs.mkdirSync(outDir, { recursive: true });
  const webp = path.join(outDir, "hero-pipeline.webp");
  const info = await sharp(png).resize(1120, 1040).webp({ quality: 88, alphaQuality: 90, effort: 6 }).toFile(webp);
  console.log("wrote", path.relative(ROOT, webp), `${(info.size / 1024).toFixed(0)} KB`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
