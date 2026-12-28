// Draws the one profile image used on Facebook, Instagram and TikTok: the site's snake S alone.
// The mark and colors are copied from site/index.html (the #snake symbol, light theme). Nothing new.
// Run from the repo root: node social/tools/avatar.js   (needs Playwright with Chromium)
const { chromium } = require('playwright');
const path = require('path');
const BG = '#FFF3C4', LEAF = '#2E7A3A', SUN = '#FFC93C', PINK = '#FF5FA8', EYE = '#1d140d';
const S = 'M47 16 C40 8 19 8 18 21 C17 33 46 30 46 44 C46 57 22 59 14 50';
const html = `<!doctype html><meta charset="utf-8">
<style>html,body{margin:0}body{width:1080px;height:1080px;background:${BG};display:grid;place-items:center}
svg{width:700px;height:700px;transform:translate(-12px,4px)}</style>
<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
<path d="${S}" fill="none" stroke="${LEAF}" stroke-width="9" stroke-linecap="round"/>
<path d="${S}" fill="none" stroke="${SUN}" stroke-width="3" stroke-linecap="round" stroke-dasharray="0 6.4"/>
<path d="M55 18 L60 19 M60 19 L63 16.5 M60 19 L63 21.5" fill="none" stroke="${PINK}" stroke-width="1.6" stroke-linecap="round"/>
<circle cx="48.5" cy="16.5" r="7.6" fill="${LEAF}"/>
<circle cx="46" cy="14" r="2.3" fill="#fff"/><circle cx="51.6" cy="14.3" r="2.3" fill="#fff"/>
<circle cx="46.5" cy="14.3" r="1.15" fill="${EYE}"/><circle cx="52.1" cy="14.6" r="1.15" fill="${EYE}"/>
<path d="M45.6 19.6 Q48.5 21.6 51.4 19.9" fill="none" stroke="${EYE}" stroke-width="1" stroke-linecap="round"/>
</svg>`;
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1080 }, deviceScaleFactor: 1 });
  await p.setContent(html);
  await p.screenshot({ path: path.resolve(__dirname, '..', 'avatar.jpg'), type: 'jpeg', quality: 95 });
  await b.close();
  console.log('social/avatar.jpg');
})();
