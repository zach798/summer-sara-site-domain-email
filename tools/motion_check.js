// Checks the motion layer in a real browser and saves review shots.
// Usage: node tools/motion_check.js <base-url> <out-dir>
const { chromium } = require('playwright');

(async () => {
  const [base, out] = process.argv.slice(2);
  const browser = await chromium.launch();
  const errors = [];
  const results = {};
  const open = async (viewport, hash, opts = {}) => {
    const ctx = await browser.newContext({ viewport, deviceScaleFactor: 2, colorScheme: 'light', ...opts });
    const page = await ctx.newPage();
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(base + '/index.html' + hash, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    return { ctx, page };
  };
  const phone = { width: 390, height: 844 }, desk = { width: 1440, height: 900 };

  // 1 + 2: reveals and the vine, phone and desktop.
  for (const [name, vp] of [['phone', phone], ['desk', desk]]) {
    const { ctx, page } = await open(vp, '#home');
    await page.waitForTimeout(900);
    const start = await page.evaluate(() => ({
      waiting: document.querySelectorAll('[data-page="home"] .rise:not(.in)').length,
      vine: !!document.querySelector('.vine'),
      leavesOn: document.querySelectorAll('.vine .leaf.on').length,
      leaves: document.querySelectorAll('.vine .leaf').length,
      scrollW: document.documentElement.scrollWidth, clientW: document.documentElement.clientWidth,
    }));
    await page.mouse.wheel(0, 1500);
    await page.waitForTimeout(1400);
    await page.screenshot({ path: `${out}/motion-${name}-vine.jpg`, type: 'jpeg', quality: 84 });
    const mid = await page.evaluate(() => document.querySelectorAll('.vine .leaf.on').length);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForTimeout(2200);
    const end = await page.evaluate(() => ({
      stuck: document.querySelectorAll('[data-page="home"] .rise').length,
      leavesOn: document.querySelectorAll('.vine .leaf.on').length,
    }));
    results['vine-' + name] = { start, leavesAfterScroll: mid, end };
    await ctx.close();
  }

  // Reveals on a page that was hidden at load, and nothing left invisible.
  {
    const { ctx, page } = await open(phone, '#home');
    await page.evaluate(() => { location.hash = 'shop'; });
    await page.waitForTimeout(1600);
    const firstCard = await page.evaluate(() => getComputedStyle(document.querySelector('#pieceGrid .card')).opacity);
    for (let i = 0; i < 14; i++) { await page.mouse.wheel(0, 700); await page.waitForTimeout(220); }
    await page.waitForTimeout(1200);
    results.shop = { firstCardOpacity: firstCard, stuckInvisible: await page.evaluate(() => [...document.querySelectorAll('[data-page="shop"] .card')].filter(c => getComputedStyle(c).opacity !== '1').length) };
    await ctx.close();
  }

  // 3: tap the tank.
  {
    const { ctx, page } = await open(phone, '#critters');
    await page.locator('.tank svg').scrollIntoViewIfNeeded();
    await page.waitForTimeout(900);
    const box = await page.locator('.tank svg').boundingBox();
    const fishBox = await page.locator('.tank .swim-b').boundingBox();
    const tx = Math.min(box.x + box.width - 20, Math.max(box.x + 20, fishBox.x - 14)), ty = fishBox.y + fishBox.height / 2 + 8;
    const before = await page.evaluate(() => document.querySelector('.tank .swim-b').getBoundingClientRect().x);
    await page.mouse.click(tx, ty);
    await page.waitForTimeout(330);
    const during = await page.evaluate(() => ({
      rings: document.querySelectorAll('.tank .ring').length, bubbles: document.querySelectorAll('.tank .tap-bub').length,
      fishX: document.querySelector('.tank .swim-b').getBoundingClientRect().x,
      zipping: document.querySelectorAll('.tank .dart.zip').length,
    }));
    await page.locator('.tank').screenshot({ path: `${out}/motion-tank-tap.jpg`, type: 'jpeg', quality: 86 });
    for (let i = 0; i < 3; i++) { await page.mouse.click(tx, ty); await page.waitForTimeout(150); }
    await page.waitForTimeout(500);
    const toast = await page.evaluate(() => { const t = document.getElementById('toast'); return t.classList.contains('show') ? t.textContent : null; });
    await page.waitForTimeout(3000);
    const after = await page.evaluate(() => ({ rings: document.querySelectorAll('.tank .ring').length, zipping: document.querySelectorAll('.tank .dart.zip').length }));
    results.tank = { tapX: Math.round(tx), fishXBefore: Math.round(before), during, toastOnFourthTap: toast, after };
    await ctx.close();
  }

  // 4: the wanderer. Shows up about 14 seconds in.
  {
    const { ctx, page } = await open(phone, '#shop');
    await page.waitForSelector('.wander', { timeout: 20000 });
    await page.waitForTimeout(3200);
    await page.screenshot({ path: `${out}/motion-wanderer.jpg`, type: 'jpeg', quality: 84 });
    const w = await page.evaluate(() => { const r = document.querySelector('.wander').getBoundingClientRect(); return { x: Math.round(r.x), y: Math.round(r.y), w: r.width, h: r.height, vh: innerHeight }; });
    await page.mouse.click(w.x + w.w / 2 + 6, w.y + w.h / 2);
    await page.waitForTimeout(500);
    const poked = await page.evaluate(() => ({ toast: document.getElementById('toast').textContent, rolled: document.querySelector('.wander')?.classList.contains('rolled') ?? null }));
    await page.screenshot({ path: `${out}/motion-wanderer-poked.jpg`, type: 'jpeg', quality: 84 });
    await page.waitForFunction(() => !document.querySelector('.wander'), null, { timeout: 15000 });
    results.wanderer = { at: w, poked, leftTheScreen: true };
    await ctx.close();
  }

  // 5: the secret channel.
  {
    const { ctx, page } = await open(phone, '#home');
    const count = await page.evaluate(() => document.querySelectorAll('#pieceGrid .card').length);
    await page.locator('#knobChannel').scrollIntoViewIfNeeded();
    const seen = [];
    for (let i = 0; i < count + 1; i++) {
      await page.click('#knobChannel');
      await page.waitForTimeout(650);
      seen.push(await page.evaluate(() => document.getElementById('tvCh').textContent + ' ' + document.getElementById('tvTitle').textContent));
      if (i === count - 1) {
        results.secret = await page.evaluate(() => ({ img: document.getElementById('tvImg').getAttribute('src'), link: document.getElementById('tvLink').textContent, toast: document.getElementById('toast').textContent }));
        await page.locator('.tv').screenshot({ path: `${out}/motion-goat-channel.jpg`, type: 'jpeg', quality: 86 });
        await page.click('#tvLink');
        await page.waitForTimeout(500);
        results.secret.linkGoesTo = await page.evaluate(() => location.hash);
        await page.evaluate(() => { location.hash = 'home'; });
        await page.waitForTimeout(400);
      }
    }
    results.channels = seen;
    await ctx.close();
  }

  // Reduced motion: the whole layer stays off, the page still works.
  {
    const { ctx, page } = await open(phone, '#home', { reducedMotion: 'reduce' });
    await page.waitForTimeout(800);
    results.reducedMotion = await page.evaluate(() => ({ vine: !!document.querySelector('.vine'), rise: document.querySelectorAll('.rise').length }));
    await ctx.close();
  }

  await browser.close();
  console.log(JSON.stringify(results, null, 1));
  console.log('errors:', JSON.stringify(errors));
})();
