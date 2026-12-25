// Screenshots of the launch build for review. Usage: node tools/shoot.js <base-url> <out-dir>
const { chromium } = require('playwright');

(async () => {
  const [base, out] = process.argv.slice(2);
  const proxy = process.env.HTTPS_PROXY || process.env.https_proxy;
  const browser = await chromium.launch(proxy ? { proxy: { server: proxy, bypass: '127.0.0.1,localhost' } } : {});
  const errors = [];
  const shots = [
    ['phone-home', { width: 390, height: 844 }, '#home', false],
    ['phone-shop', { width: 390, height: 844 }, '#shop', false],
    ['phone-guides', { width: 390, height: 844 }, '#guides', false],
    ['phone-meet', { width: 390, height: 844 }, '#meet', true],
    ['desk-home', { width: 1280, height: 800 }, '#home', false],
    ['desk-shop', { width: 1280, height: 800 }, '#shop', true],
    ['desk-guides', { width: 1280, height: 800 }, '#guides', true],
  ];
  for (const [name, viewport, hash, full] of shots) {
    const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2, ignoreHTTPSErrors: false, colorScheme: 'light' });
    const page = await ctx.newPage();
    page.on('console', m => { if (m.type() === 'error') errors.push(`${name}: ${m.text()}`); });
    page.on('pageerror', e => errors.push(`${name}: ${e.message}`));
    await page.goto(base + '/index.html' + hash, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);
    await page.screenshot({ path: `${out}/${name}.jpg`, type: 'jpeg', quality: 82, fullPage: full });
    if (name === 'desk-home') {
      const facts = await page.evaluate(() => ({
        fonts: [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family),
        cartHidden: getComputedStyle(document.getElementById('cartBtn')).display,
        benchLinks: [...document.querySelectorAll('a[href="#workbench"]')].map(a => getComputedStyle(a).display),
        freshHidden: document.getElementById('freshSec').hidden,
        ribbon: document.querySelector('#ribbon span').textContent,
      }));
      console.log(JSON.stringify(facts));
    }
    await ctx.close();
  }
  // Behaviour checks on one page.
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  page.on('pageerror', e => errors.push(`flow: ${e.message}`));
  await page.goto(base + '/index.html#shop', { waitUntil: 'networkidle' });
  const pieceButtons = await page.$$eval('#pieceGrid .card-foot', els => els.map(e => e.textContent.trim().replace(/\s+/g, ' ')));
  console.log('pieces:', JSON.stringify(pieceButtons));
  await page.click('#piece-moss .card-foot button');
  await page.waitForTimeout(600);
  console.log('after Ask to buy -> hash', await page.evaluate(() => location.hash), '| topic', await page.inputValue('#c-topic'), '| msg', await page.inputValue('#c-msg'));
  await page.goto(base + '/index.html#guides', { waitUntil: 'networkidle' });
  const guideButtons = await page.$$eval('#guideGrid .card-foot', els => els.map(e => e.textContent.trim().replace(/\s+/g, ' ')));
  console.log('guides:', JSON.stringify(guideButtons));
  // Contact form: capture the mailto it builds without leaving the page.
  await page.goto(base + '/index.html#meet', { waitUntil: 'networkidle' });
  await page.fill('#c-name', 'Test Person');
  await page.fill('#c-email', 'test@example.com');
  await page.fill('#c-msg', 'Is the moss jar still available?');
  let mailto = null;
  page.on('request', r => { if (r.url().startsWith('mailto:')) mailto = r.url(); });
  page.on('framenavigated', () => {});
  await page.evaluate(() => {
    const d = Object.getOwnPropertyDescriptor(Location.prototype, 'href');
    window.__mailto = null;
    try { Object.defineProperty(Location.prototype, 'href', { configurable: true, get: d.get, set(v) { if (String(v).startsWith('mailto:')) window.__mailto = v; else d.set.call(this, v); } }); } catch (e) { window.__mailto = 'patch failed: ' + e.message; }
  });
  await page.click('#contactForm button[type=submit]');
  await page.waitForTimeout(300);
  console.log('mailto:', await page.evaluate(() => window.__mailto) || mailto);
  console.log('status:', await page.textContent('#formStatus'));
  await ctx.close();
  await browser.close();
  console.log('errors:', JSON.stringify(errors));
})();
