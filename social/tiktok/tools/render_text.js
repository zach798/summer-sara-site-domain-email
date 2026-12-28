// Renders the profile wordmark and the on-screen text overlays with the site's own fonts.
// Usage: FONT_DIR=<folder with the two woff2 files> node render_text.js <out folder>
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const out = process.argv[2], fd = process.env.FONT_DIR;
const b64 = f => fs.readFileSync(path.join(fd, f)).toString('base64');
const css = `
@font-face{font-family:Shrikhand;src:url(data:font/woff2;base64,${b64('shrikhand-latin-400-normal.woff2')})}
@font-face{font-family:Bricolage;font-weight:200 800;font-stretch:75% 100%;src:url(data:font/woff2;base64,${b64('bricolage-grotesque-latin-standard-normal.woff2')})}
*{margin:0;box-sizing:border-box}
body{--bg:#FFF3C4;--ink:#2B1D14;--pink:#B8145F;--leaf:#2E7A3A;--sun:#FFC93C;--accent:#FF5FA8}
.h{font-family:Shrikhand;color:#FFF3C4;font-size:104px;line-height:1;text-shadow:5px 6px 0 #2B1D14, 0 0 28px rgba(43,29,20,.55)}
.s{display:inline-block;margin-top:22px;font-family:Bricolage;font-weight:800;font-size:44px;line-height:1;color:#2B1D14;background:#FFC93C;border:4px solid #2B1D14;border-radius:999px;padding:14px 30px 16px;box-shadow:4px 5px 0 #2B1D14}
`;
const snake = `<svg viewBox="0 0 64 64" width="W" height="W"><path d="M47 16 C40 8 19 8 18 21 C17 33 46 30 46 44 C46 57 22 59 14 50" fill="none" stroke="#2E7A3A" stroke-width="9" stroke-linecap="round"/><path d="M47 16 C40 8 19 8 18 21 C17 33 46 30 46 44 C46 57 22 59 14 50" fill="none" stroke="#FFC93C" stroke-width="3" stroke-linecap="round" stroke-dasharray="0 6.4"/><path d="M55 18 L60 19 M60 19 L63 16.5 M60 19 L63 21.5" fill="none" stroke="#FF5FA8" stroke-width="1.6" stroke-linecap="round"/><circle cx="48.5" cy="16.5" r="7.6" fill="#2E7A3A"/><circle cx="46" cy="14" r="2.3" fill="#fff"/><circle cx="51.6" cy="14.3" r="2.3" fill="#fff"/><circle cx="46.5" cy="14.3" r="1.15" fill="#1d140d"/><circle cx="52.1" cy="14.6" r="1.15" fill="#1d140d"/><path d="M45.6 19.6 Q48.5 21.6 51.4 19.9" fill="none" stroke="#1d140d" stroke-width="1" stroke-linecap="round"/></svg>`;
const texts = JSON.parse(fs.readFileSync(path.join(__dirname, 'onscreen-text.json')));
(async () => {
  const br = await chromium.launch();
  // profile option A: the site wordmark (snake mark, Summer Sara, SUPPLIES) on the site cream
  let p = await br.newPage({ viewport: { width: 1080, height: 1080 } });
  await p.setContent(`<style>${css}body{background:var(--bg);width:1080px;height:1080px;display:grid;place-items:center}
  .w{display:grid;justify-items:center;line-height:1;margin-top:-10px}
  .l1{font-family:Shrikhand;font-size:150px;color:var(--ink);text-align:center;line-height:.98;margin-top:6px}
  .l2{font-family:Bricolage;font-weight:800;font-stretch:75%;letter-spacing:.46em;margin-right:-.46em;font-size:62px;color:var(--pink);margin-top:26px}</style>
  <div class=w>${snake.replace(/W/g, '300')}<div class=l1>Summer<br>Sara</div><div class=l2>SUPPLIES</div></div>`);
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(out, 'profile-a.png') });
  // on-screen text overlays, transparent, 1080x1920
  for (const [k, t] of Object.entries(texts)) {
    p = await br.newPage({ viewport: { width: 1080, height: 1920 } });
    await p.setContent(`<style>${css}body{background:transparent;width:1080px;height:1920px}
    .b{position:absolute;left:64px;right:160px;top:${t.top}px}</style><div style="position:absolute;inset:0 0 auto 0;height:560px;background:linear-gradient(rgba(43,29,20,.62),rgba(43,29,20,0))"></div><div class=b><div class=h>${t.head}</div><div class=s>${t.sub}</div></div>`);
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(out, `text-${k}.png`), omitBackground: true });
  }
  await br.close();
})();
