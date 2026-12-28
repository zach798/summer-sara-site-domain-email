// Renders the wordmark profile image and preview.jpg with the site's own fonts, colors and snake mark.
// Run from the repo root: node social/facebook/build/render.js   (needs Playwright and network for Google Fonts)
const { chromium } = require('playwright');
const path = require('path');
const root = path.resolve(__dirname, '..');
const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&family=Shrikhand&display=swap">';
const SNAKE = `<svg viewBox="0 0 64 64"><path d="M47 16 C40 8 19 8 18 21 C17 33 46 30 46 44 C46 57 22 59 14 50" fill="none" stroke="#2E7A3A" stroke-width="9" stroke-linecap="round"/><path d="M47 16 C40 8 19 8 18 21 C17 33 46 30 46 44 C46 57 22 59 14 50" fill="none" stroke="#FFC93C" stroke-width="3" stroke-linecap="round" stroke-dasharray="0 6.4"/><path d="M55 18 L60 19 M60 19 L63 16.5 M60 19 L63 21.5" fill="none" stroke="#FF5FA8" stroke-width="1.6" stroke-linecap="round"/><circle cx="48.5" cy="16.5" r="7.6" fill="#2E7A3A"/><circle cx="46" cy="14" r="2.3" fill="#fff"/><circle cx="51.6" cy="14.3" r="2.3" fill="#fff"/><circle cx="46.5" cy="14.3" r="1.15" fill="#1d140d"/><circle cx="52.1" cy="14.6" r="1.15" fill="#1d140d"/><path d="M45.6 19.6 Q48.5 21.6 51.4 19.9" fill="none" stroke="#1d140d" stroke-width="1" stroke-linecap="round"/></svg>`;
const CSS = `*{box-sizing:border-box;margin:0;padding:0}
.mark{display:grid;justify-items:center;line-height:1;color:#2B1D14}
.mark svg{display:block}
.l1{font-family:Shrikhand,serif}
.l2{font-family:"Bricolage Grotesque",sans-serif;font-weight:800;font-stretch:75%;letter-spacing:.46em;color:#B8145F;margin-right:-.46em}`;

const profile = `<!doctype html><html><head>${FONTS}<style>${CSS}
body{width:1080px;height:1080px;background:#FFF3C4;display:grid;place-items:center}
.mark svg{width:420px;height:420px;margin-bottom:0}
.l1{font-size:104px}.l2{font-size:42px;margin-top:20px}
</style></head><body><div class="mark">${SNAKE}<span class="l1">Summer Sara</span><span class="l2">SUPPLIES</span></div></body></html>`;

const BIO = 'Little living worlds, made by hand. Real plants only. No plastic, ever.';
const CAP = 'The shop is opening soon. For now, message me to claim a piece.';
const img = f => 'file://' + path.join(root, f);
const preview = `<!doctype html><html><head>${FONTS}<style>${CSS}
body{width:1500px;background:#FFF3C4;padding:60px 70px 70px;font-family:"Bricolage Grotesque",sans-serif;color:#2B1D14;display:grid;grid-template-columns:560px 1fr;gap:80px;align-items:start}
.phone{width:560px;border:10px solid #2B1D14;border-radius:64px;overflow:hidden;background:#fff;box-shadow:10px 12px 0 #2B1D14}
.status{height:54px;display:flex;justify-content:space-between;align-items:center;padding:0 40px;font-weight:700;font-size:19px}
.cover{width:540px;height:304px;background:url(${img('cover/cover-a-tv-desert.jpg')}) center/cover}
.pp{width:168px;height:168px;border-radius:50%;border:6px solid #fff;margin:-84px 0 0 22px;position:relative;background:#FFF3C4 url(${img('profile/profile-a-wordmark.jpg')}) center/cover}
.info{padding:10px 24px 18px}
h1{font-size:31px;font-weight:800;letter-spacing:-.01em}
.sub{color:#65686C;font-size:18px;margin-top:4px}
.bio{font-size:20px;line-height:1.35;margin-top:12px}
.btns{display:flex;gap:10px;margin-top:16px}
.btns span{flex:1;text-align:center;padding:12px 0;border-radius:10px;font-weight:700;font-size:19px;background:#E4E6EB}
.btns .p{background:#0866FF;color:#fff}
.bar{height:10px;background:#E4E6EB}
.post{padding:16px 24px 12px}
.ph{display:flex;gap:12px;align-items:center}
.ph i{width:52px;height:52px;border-radius:50%;background:#FFF3C4 url(${img('profile/profile-a-wordmark.jpg')}) center/cover;flex:none}
.ph b{font-size:19px;display:block}.ph small{color:#65686C;font-size:16px}
.cap{font-size:20px;line-height:1.35;margin:12px 0}
.pimg{width:540px;height:470px;background:url(${img('posts/post-5-opening-soon.jpg')}) center 30%/cover}
.side h2{font-family:Shrikhand,serif;font-weight:400;font-size:64px;line-height:1.05;margin:30px 0 14px}
.side p{font-size:25px;line-height:1.4;color:#6A5442;max-width:640px}
.lab{font-weight:800;font-stretch:75%;letter-spacing:.3em;font-size:17px;color:#B8145F;margin:44px 0 14px}
.row{display:flex;gap:20px;align-items:flex-end}
.row img{display:block;border:4px solid #2B1D14;border-radius:14px}
.row .c{border-radius:50%}
.row figure{font-size:17px;font-weight:700}
.row figcaption{margin-top:8px}
.note{font-size:19px;color:#6A5442;margin-top:40px}
</style></head><body>
<div class="phone">
  <div class="status"><span>9:41</span><span>facebook</span></div>
  <div class="cover"></div><div class="pp"></div>
  <div class="info"><h1>Summer Sara Supplies</h1><div class="sub">0 followers</div>
  <div class="bio">${BIO}</div>
  <div class="btns"><span class="p">Message</span><span>Follow</span></div></div>
  <div class="bar"></div>
  <div class="post"><div class="ph"><i></i><div><b>Summer Sara Supplies</b><small>Pinned post</small></div></div><div class="cap">${CAP}</div></div>
  <div class="pimg"></div>
</div>
<div class="side">
  <div class="mark" style="justify-items:start;display:inline-grid"><span class="l1" style="font-size:44px">Summer Sara</span><span class="l2" style="font-size:16px;margin-top:8px">SUPPLIES</span></div>
  <h2>The Facebook Page, before it exists.</h2>
  <p>A mockup, not a screenshot. Every photo is a real one from the repo, cropped and sized only.</p>
  <div class="lab">PROFILE IMAGE</div>
  <div class="row"><figure><img class="c" src="${img('profile/profile-a-wordmark.jpg')}" width="170" height="170"><figcaption>A: wordmark (pick)</figcaption></figure><figure><img class="c" src="${img('profile/profile-b-cake-dome.jpg')}" width="170" height="170"><figcaption>B: Cake-Dome Forest</figcaption></figure></div>
  <div class="lab">COVER</div>
  <div class="row"><figure><img src="${img('cover/cover-a-tv-desert.jpg')}" width="340" height="149"><figcaption>A: Retro TV Desert (pick)</figcaption></figure><figure><img src="${img('cover/cover-b-planted-tank.jpg')}" width="340" height="149"><figcaption>B: planted tank</figcaption></figure></div>
  <div class="lab">FIRST 5 POSTS, IN ORDER</div>
  <div class="row">${['post-1-meet-sara','post-2-retro-tv-desert','post-3-cake-dome-forest','post-4-planted-tank','post-5-opening-soon'].map((p,i)=>`<figure><img src="${img('posts/'+p+'.jpg')}" width="128" height="160" style="object-fit:cover"><figcaption>${i+1}</figcaption></figure>`).join('')}</div>
  <div class="note">Post 5 goes up last and gets pinned, so it sits on top.</div>
</div></body></html>`;

(async () => {
  const b = await chromium.launch();
  const shot = async (html, w, h, out, full) => {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    const fs = require('fs'); const tmp = path.join(__dirname, '_tmp.html'); fs.writeFileSync(tmp, html);
    await p.goto('file://' + tmp, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    const ok = await p.evaluate(() => document.fonts.check('40px Shrikhand') && document.fonts.check('800 40px "Bricolage Grotesque"'));
    if (!ok) throw new Error('site fonts did not load');
    await p.screenshot({ path: path.join(root, out), type: 'jpeg', quality: 92, fullPage: !!full });
    fs.unlinkSync(tmp); await p.close(); console.log(out);
  };
  await shot(profile, 1080, 1080, 'profile/profile-a-wordmark.jpg');
  await shot(preview, 1500, 1200, 'preview.jpg', true);
  await b.close();
})();
