  /* ---------- motion layer ----------
     Source: tools/motion/motion.js. Edit it there, then run tools/build.sh.
     Everything here is decoration. It all stays off for visitors who ask for reduced motion. */
  (function motion() {
    if (reduce) return;
    const NS = 'http://www.w3.org/2000/svg';
    const svgEl = (name, attrs) => {
      const el = document.createElementNS(NS, name);
      for (const k in attrs) el.setAttribute(k, attrs[k]);
      return el;
    };

    /* 1. Blocks rise into place as they scroll into view. */
    if ('IntersectionObserver' in window) {
      const RISE = '.card, .door, .iso-card, .offer, .sec-head, .notice, .iso-cta, .iso101 > div';
      const seen = new WeakSet();
      const io = new IntersectionObserver(entries => {
        let n = 0;
        entries.forEach(en => {
          if (!en.isIntersecting) return;
          const el = en.target;
          io.unobserve(el);
          const delay = Math.min(n++, 5) * 80;
          el.style.setProperty('--rise-delay', delay + 'ms');
          el.classList.add('in');
          setTimeout(() => { el.classList.remove('rise', 'in'); el.style.removeProperty('--rise-delay'); }, delay + 750);
        });
      }, { rootMargin: '0px 0px -6% 0px' });
      const arm = () => $$(RISE, $('main')).forEach(el => {
        if (seen.has(el)) return;
        seen.add(el);
        el.classList.add('rise');
        io.observe(el);
      });
      arm();
      new MutationObserver(arm).observe($('main'), { childList: true, subtree: true });
    }

    /* 2. The vine that grows down the edge of the home page as you scroll. */
    const home = $('[data-page="home"]');
    let vine = null, grown = 0, shown = 0, vineRaf = 0;
    function buildVine() {
      if (vine) { vine.el.remove(); vine = null; }
      const H = home.offsetHeight;
      if (!H) return;
      const gutter = Math.max(0, (innerWidth - 1180) / 2) + 16;
      const big = gutter >= 52;
      const W = big ? 44 : 18, mid = big ? 20 : 7, amp = big ? 12 : 4, step = big ? 150 : 120, leafLen = big ? 22 : 11, sw = big ? 5 : 3.5;
      const el = svgEl('svg', { class: 'vine', width: W, height: H, viewBox: `0 0 ${W} ${H}`, 'aria-hidden': 'true' });
      el.style.left = (big ? gutter - W - 6 : 0) + 'px';
      const clipId = 'vineClip';
      const clip = svgEl('clipPath', { id: clipId });
      const clipRect = svgEl('rect', { x: -60, y: -20, width: W + 120, height: 0 });
      clip.appendChild(clipRect);
      el.appendChild(clip);
      let d = `M${mid} -12 L${mid} 0`;
      const leaves = [];
      const segs = Math.ceil(H / step);
      for (let i = 0; i < segs; i++) {
        const y = i * step, dir = i % 2 ? -1 : 1, x = mid + amp * dir;
        d += ` C${x} ${(y + step / 3).toFixed(1)} ${x} ${(y + step * 2 / 3).toFixed(1)} ${mid} ${y + step}`;
        leaves.push({ y: y + step / 2, x: mid + amp * dir * 0.75, dir });
      }
      const stems = svgEl('g', { 'clip-path': `url(#${clipId})` });
      stems.appendChild(svgEl('path', { class: 'stem-out', d, 'stroke-width': sw + 3 }));
      stems.appendChild(svgEl('path', { class: 'stem', d, 'stroke-width': sw }));
      stems.appendChild(svgEl('path', { class: 'stem-dots', d, 'stroke-width': sw * 0.4, 'stroke-dasharray': '0 9' }));
      el.appendChild(stems);
      const leafD = `M0 0 C${leafLen * 0.3} ${-leafLen * 0.42} ${leafLen * 0.8} ${-leafLen * 0.36} ${leafLen} 0 C${leafLen * 0.8} ${leafLen * 0.36} ${leafLen * 0.3} ${leafLen * 0.42} 0 0 Z`;
      leaves.forEach(l => {
        const g = svgEl('g', { transform: `translate(${l.x.toFixed(1)} ${l.y.toFixed(1)}) rotate(${l.dir > 0 ? -32 : -148})` });
        l.el = svgEl('path', { class: 'leaf', d: leafD });
        g.appendChild(l.el);
        el.appendChild(g);
      });
      const tip = svgEl('circle', { class: 'tip', r: big ? 4.5 : 3 });
      el.appendChild(tip);
      home.appendChild(el);
      vine = { el, H, mid, amp, step, leaves, clipRect, tip };
      shown = Math.min(shown, H);
      paintVine();
      wantVine();
    }
    function paintVine() {
      if (!vine) return;
      const y = Math.max(0, Math.min(shown, vine.H));
      vine.clipRect.setAttribute('height', y + 20);
      const seg = Math.floor(y / vine.step), t = y / vine.step - seg, dir = seg % 2 ? -1 : 1;
      vine.tip.setAttribute('cx', (vine.mid + 3 * vine.amp * dir * t * (1 - t)).toFixed(1));
      vine.tip.setAttribute('cy', y.toFixed(1));
      vine.tip.style.display = y >= vine.H - 2 ? 'none' : '';
      vine.leaves.forEach(l => l.el.classList.toggle('on', y > l.y + 8));
    }
    function wantVine() {
      if (!vine || home.hidden) return;
      grown = Math.max(grown, Math.min(vine.H, scrollY + innerHeight * 0.72 - home.offsetTop));
      if (!vineRaf) vineRaf = requestAnimationFrame(growVine);
    }
    function growVine() {
      vineRaf = 0;
      const gap = grown - shown;
      shown = Math.abs(gap) < 0.6 ? grown : shown + gap * 0.14;
      paintVine();
      if (shown !== grown) vineRaf = requestAnimationFrame(growVine);
    }
    if (home) {
      let vineT = 0;
      const rebuild = () => { clearTimeout(vineT); vineT = setTimeout(buildVine, 120); };
      if ('ResizeObserver' in window) new ResizeObserver(rebuild).observe(home);
      else window.addEventListener('resize', rebuild);
      window.addEventListener('scroll', wantVine, { passive: true });
      buildVine();
    }

    /* 3. Tap the tank: rings spread, bubbles rise, the fish dart away and the shrimp flicks back. */
    const tank = $('.tank svg');
    if (tank) {
      const swimmers = $$('.swim-a, .swim-b, .walk', tank).map(u => {
        const g = svgEl('g', { class: 'dart' });
        u.parentNode.insertBefore(g, u);
        g.appendChild(u);
        return { g, u, shrimp: u.classList.contains('walk'), t: 0 };
      });
      let taps = 0;
      tank.addEventListener('pointerdown', e => {
        const m = tank.getScreenCTM();
        if (!m) return;
        const inv = m.inverse();
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(inv);
        for (let i = 1; i <= 3; i++) {
          const c = svgEl('circle', { class: 'ring r' + i, cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: 10 });
          tank.appendChild(c);
          setTimeout(() => c.remove(), 1600);
        }
        for (let i = 0; i < 3; i++) {
          const b = svgEl('circle', { class: 'tap-bub', cx: (p.x + (i - 1) * 9).toFixed(1), cy: (p.y - 4).toFixed(1), r: 2 + i });
          b.style.animationDelay = i * 0.12 + 's';
          tank.appendChild(b);
          setTimeout(() => b.remove(), 2000);
        }
        swimmers.forEach(s => {
          const box = s.u.getBoundingClientRect();
          const c = new DOMPoint(box.left + box.width / 2, box.top + box.height / 2).matrixTransform(inv);
          const dx = c.x - p.x, dy = c.y - p.y, dist = Math.hypot(dx, dy) || 1;
          let ox, oy;
          if (s.shrimp) {
            if (dist > 170) return;
            ox = (dx < 0 ? -1 : 1) * 42; oy = -28;
          } else {
            if (dist > 320) return;
            const push = 70 + 110 * (1 - dist / 320);
            ox = dx / dist * push;
            oy = Math.max(44 - c.y, Math.min(226 - c.y, dy / dist * push * 0.6));
          }
          s.g.classList.add('zip');
          s.g.style.transform = `translate(${ox.toFixed(1)}px, ${oy.toFixed(1)}px)`;
          clearTimeout(s.t);
          s.t = setTimeout(() => { s.g.classList.remove('zip'); s.g.style.transform = ''; }, 700);
        });
        if (++taps === 4) toast('Easy on the glass. The shrimp are judging you.', 3400);
      });
    }

    /* 4. Now and then an isopod wanders across the bottom of the screen. Poke it. */
    let wanderer = null, wanderT = 0;
    const queueWanderer = secs => { clearTimeout(wanderT); wanderT = setTimeout(sendWanderer, secs * 1000); };
    function sendWanderer() {
      if (wanderer) return;
      if (document.hidden || document.documentElement.classList.contains('no-scroll')) { queueWanderer(20); return; }
      const s = ISOPODS[Math.random() * ISOPODS.length | 0];
      const rtl = Math.random() < 0.5;
      const b = document.createElement('button');
      if (!b.animate) return;
      b.type = 'button';
      b.className = 'wander' + (rtl ? ' flip' : '');
      b.tabIndex = -1;
      b.setAttribute('aria-hidden', 'true');
      b.innerHTML = `<span class="wander-in">${isoSVG(s, 'wander')}</span>`;
      document.body.appendChild(b);
      const from = -70, to = innerWidth + 70;
      const walk = b.animate(
        [{ transform: `translateX(${rtl ? to : from}px)` }, { transform: `translateX(${rtl ? from : to}px)` }],
        { duration: (to - from) / 55 * 1000, easing: 'linear', fill: 'both' });
      wanderer = b;
      let poked = false;
      b.addEventListener('click', () => {
        if (poked) return;
        poked = true;
        toast(`${s.name}: ${s.poke}`, 3800);
        if (s.rolls) {
          walk.pause();
          b.classList.add('rolled');
          setTimeout(() => { b.classList.remove('rolled'); walk.playbackRate = 3.5; walk.play(); }, 1900);
        } else {
          walk.playbackRate = 6;
        }
      });
      walk.onfinish = () => { b.remove(); wanderer = null; queueWanderer(50 + Math.random() * 50); };
    }
    queueWanderer(14);
  })();
