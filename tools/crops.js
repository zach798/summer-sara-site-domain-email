// Element crops of the parts that changed. Usage: node tools/crops.js <base-url> <out-dir>
const { chromium } = require('playwright');

(async () => {
  const [base, out] = process.argv.slice(2);
  const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
  const browser = await chromium.launch(proxy ? { proxy: { server: proxy, bypass: '127.0.0.1,localhost' } } : {});
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, colorScheme: 'light' });
  const page = await ctx.newPage();
  const crops = [['#guides', '#guide-dome', 'crop-guide-card'], ['#guides', '#guide-bundle', 'crop-bundle-card'], ['#shop', '#piece-moss', 'crop-piece-card'], ['#meet', '#contactBlock', 'crop-contact'], ['#home', '.footer', 'crop-footer']];
  for (const [hash, sel, name] of crops) {
    await page.goto(base + '/index.html' + hash, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const el = page.locator(sel).first();
    await el.scrollIntoViewIfNeeded();
    await page.waitForTimeout(400);
    await el.screenshot({ path: `${out}/${name}.jpg`, type: 'jpeg', quality: 82 });
  }
  await browser.close();
})();
