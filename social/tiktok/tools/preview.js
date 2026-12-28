// Builds preview.jpg: the profile image, bio, and one frame from each video at phone shape.
// Usage: FONT_DIR=<fonts> node preview.js <folder with frame-01..03.jpg> <social/tiktok folder>
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const [fr, root] = process.argv.slice(2), fd = process.env.FONT_DIR;
const b64 = f => fs.readFileSync(f).toString('base64');
const img = f => `data:image/jpeg;base64,${b64(f)}`;
const vids = [['01', 'The grown tank', '5 sec, clip'], ['02', 'Just planted', '8 sec, clip'], ['03', 'Meet the shrimp', '10 sec, photos']];
const html = `<style>
@font-face{font-family:Shrikhand;src:url(data:font/woff2;base64,${b64(path.join(fd, 'shrikhand-latin-400-normal.woff2'))})}
@font-face{font-family:Bricolage;font-weight:200 800;font-stretch:75% 100%;src:url(data:font/woff2;base64,${b64(path.join(fd, 'bricolage-grotesque-latin-standard-normal.woff2'))})}
*{margin:0;box-sizing:border-box}body{width:1600px;background:#FFF3C4;color:#2B1D14;font-family:Bricolage;padding:56px 64px 60px}
h1{font-family:Shrikhand;font-weight:400;font-size:64px;line-height:1}
.k{font-weight:800;font-stretch:75%;letter-spacing:.3em;font-size:20px;color:#B8145F;margin:8px 0 0}
.top{display:flex;gap:56px;margin-top:40px;align-items:center}
.av{display:grid;justify-items:center;gap:12px;font-weight:700;font-size:22px}
.av img{width:250px;height:250px;border-radius:50%;border:5px solid #2B1D14;box-shadow:6px 7px 0 #2B1D14}
.sm{display:grid;gap:14px;justify-items:center}.sm img{border-radius:50%;border:2px solid #E3CF8F;display:block}
.card{flex:1;background:#FFFBEA;border:4px solid #2B1D14;border-radius:22px;padding:28px 32px;box-shadow:6px 7px 0 #2B1D14}
.n{font-weight:800;font-size:34px}.hd{font-size:24px;color:#6A5442;margin:2px 0 14px}
.bio{font-size:27px;line-height:1.3;font-weight:600}.alt{font-size:20px;color:#6A5442;margin-top:12px;line-height:1.35}
.row{display:flex;gap:44px;margin-top:52px;justify-content:space-between}
.ph{width:440px}.ph img{width:440px;height:782px;border-radius:40px;border:6px solid #2B1D14;box-shadow:7px 8px 0 #2B1D14;display:block}
.ph b{display:block;font-size:28px;margin-top:20px}.ph span{font-size:21px;color:#6A5442}
</style>
<h1>TikTok setup kit</h1><div class=k>SUMMER SARA SUPPLIES &nbsp; NOTHING IS POSTED YET</div>
<div class=top>
<div class=av><img src="${img(path.join(root, '..', 'avatar.jpg'))}">The snake S</div>
<div class=sm><img src="${img(path.join(root, '..', 'avatar.jpg'))}" style="width:96px;height:96px"><img src="${img(path.join(root, '..', 'avatar.jpg'))}" style="width:56px;height:56px"><img src="${img(path.join(root, '..', 'avatar.jpg'))}" style="width:36px;height:36px"></div>
<div class=card><div class=n>Summer Sara Supplies</div><div class=hd>@summersarasupplies</div>
<div class=bio>Little living worlds, made by hand. Real plants only. No plastic, ever.</div>
<div class=alt>Same profile image and same line on Facebook and Instagram. Personal account for now.</div></div>
</div>
<div class=row>${vids.map(v => `<div class=ph><img src="${img(path.join(fr, `frame-${v[0]}.jpg`))}"><b>${v[0]}. ${v[1]}</b><span>${v[2]}</span></div>`).join('')}</div>`;
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  await p.setContent(html); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(root, 'preview.jpg'), fullPage: true, type: 'jpeg', quality: 88 }); await b.close(); })();
