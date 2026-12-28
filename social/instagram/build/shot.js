// Render an HTML file to an image. usage: node shot.js in.html out.(png|jpg) width height [transparent]
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const [inp, out, w, h, tr] = process.argv.slice(2);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
  await p.goto('file://' + path.resolve(inp), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const fonts = await p.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family));
  console.log('fonts loaded:', [...new Set(fonts)].join(', ') || 'NONE');
  const o = { path: out, omitBackground: !!tr };
  if (out.endsWith('.jpg')) { o.type = 'jpeg'; o.quality = 92; }
  await p.screenshot(o);
  await b.close();
})();
