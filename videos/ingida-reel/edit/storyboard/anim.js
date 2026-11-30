// Rough-cut animation controller: every frame is a pure function of t (seconds).
// Scenes come from scenes.html; this file only moves them.
(function () {
  const st = document.createElement('style');
  st.textContent = '.stage{display:block!important;will-change:transform,opacity;transform-origin:50% 50%}';
  document.head.appendChild(st);

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lin = (t, a, b) => clamp((t - a) / (b - a));
  const eIO = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;   // camera
  const eOut = x => 1 - Math.pow(1 - x, 3);                                   // entrances
  const eIn = x => x * x * x;                                                 // exits
  // damped spring with initial velocity, ~2 % overshoot (landing curve)
  const spring = x => { if (x <= 0) return 0; if (x >= 1) return 1; const z = .78, w = 13; return 1 - Math.exp(-z * w * x) * Math.cos(w * Math.sqrt(1 - z * z) * x); };
  const mix = (a, b, k) => a + (b - a) * k;
  const set = (el, o) => { if (!el) return; for (const k in o) el.style[k] = o[k]; };

  const S = n => document.getElementById('s' + n);
  const W = [[0, 7], [7, 14], [14, 19], [19, 26], [26, 32], [32, 39], [39, 47], [47, 52], [52, 60]];

  // pop-in for an element: spring scale + fade, nothing before t0
  function pop(el, t, t0, d = .45, from = .6, dy = 30) {
    if (!el) return;
    const k = spring(lin(t, t0, t0 + d)), f = eOut(lin(t, t0, t0 + d * .5));
    set(el, { opacity: f, transform: `translateY(${(1 - k) * dy}px) scale(${mix(from, 1, k)})` });
  }
  function rise(el, t, t0, d = .6, dy = 40) {
    if (!el) return;
    const k = eOut(lin(t, t0, t0 + d));
    set(el, { opacity: k, transform: `translateY(${(1 - k) * dy}px)`, filter: `blur(${(1 - k) * 8}px)` });
  }
  function count(el, t, t0, t1, to, fmt) {
    if (!el) return; const v = to * eOut(lin(t, t0, t1)); el.firstChild.nodeValue = fmt(v);
  }

  // cache elements
  const s1 = { phone: $('#s1 .phone'), b: $$('#s1 .msgs > *'), heart: $('#s1 .react'), cap: $('#s1 .cap') };
  const s2 = { notif: $('#s2 .notif'), taxi: $('#s2 > div:nth-of-type(2)'), nums: $$('#s2 .row > div'), cap: $('#s2 .cap'), sub: $('#s2 .sub') };
  const s3 = { phone: $('#s3 .phone'), b: $$('#s3 .msgs > *'), bang: $('#s3 .react'), notif: $('#s3 .notif'), cap: $('#s3 .cap') };
  const s4 = { kick: $('#s4 .kicker'), cap: $('#s4 .cap'), tiles: $$('#grid > div'), bar: $('#s4 > div:nth-of-type(4)'), sub: $('#s4 .sub') };
  const s5 = { card: $('#s5 > div:nth-of-type(1)'), rows: $$('#tx > div'), cap: $('#s5 .cap'), sub: $('#s5 .sub'), bal: $('#s5 .big') };
  const s6 = { bub: $('#s6 .b'), menu: $('#s6 .card'), order: $('#s6 .card .pill'), kick: $('#s6 > .kicker'), life: $('#life'), cards: $$('#life > div'), cap: $('#s6 .cap'), sub: $('#s6 .sub') };
  const s7 = { bill: $('#s7 > div:nth-of-type(1)'), phone: $('#s7 .phone'), words: $$('#s7 .row > span'), cap: $('#s7 .cap'), pts: $$('#s7 .big')[1] };
  const s8 = { net: $('#net'), logo: $('#s8 .logo'), cap: $('#s8 .cap') };
  const s9 = { logo: $('#s9 .logo'), lines: $('#s9 .serif'), pill: $('#s9 > div:nth-of-type(2)'), kick: $('#s9 > .kicker') };
  const tickEls = s4.tiles.map(x => x.querySelector('div[style*="top:18px"]'));
  const ptsText = s7.pts ? s7.pts.firstChild : null;

  // montage layer for the showcase (built from the scenes themselves, no new imagery)
  const mont = document.createElement('div');
  mont.style.cssText = 'position:absolute;inset:0;display:grid;place-items:center;background:#112542;color:#fff;font-family:DM;font-weight:700;letter-spacing:4px;text-align:center;font-size:84px;line-height:1.1';
  mont.innerHTML = '<div id="mt"></div>';
  document.body.appendChild(mont);
  const mt = mont.firstChild;
  const MONT = [[52.0, 'YOUR EVERYDAY.'], [52.7, 'MORE REWARDING.'], [53.5, 'PAY.'], [53.95, 'EARN.'], [54.4, 'EXPERIENCE.'], [55.0, 'ONE WALLET.'], [55.6, '']];

  window.render = function (t) {
    // scene visibility with transitions (outgoing layer moves INTO the incoming one)
    for (let i = 0; i < 9; i++) {
      const [a, b] = W[i], el = S(i + 1);
      const pre = .6, post = .6;
      const vis = t >= a - pre && t <= b + post;
      el.style.visibility = vis ? 'visible' : 'hidden';
      el.style.zIndex = 10 - i;
      // continuous camera creep across the whole scene: one formula, never stops
      const u = clamp((t - (a - pre)) / (b + post - (a - pre)));
      el.style.scale = String(1 + 0.11 * u);
      el.style.translate = `0px ${-40 * u}px`;
    }
    mont.style.scale = String(1 + 0.2 * lin(t, 51.8, 55.9));

    // ---------- S1 THE INVITE ----------
    {
      const k = eIO(lin(t, 0, 6.4));
      set(s1.phone, { transform: `translateY(${(1 - eOut(lin(t, 0, .9))) * 260}px) scale(${mix(.96, 1.04, k)})`, opacity: eOut(lin(t, 0, .5)) });
      [0.8, 1.8, 2.8, 3.8].forEach((t0, i) => pop(s1.b[i], t, t0, .5, i === 3 ? .85 : .6, i === 3 ? 80 : 30));
      pop(s1.heart, t, 5.0, .45, .2, 0);
      rise(s1.cap, t, 4.6);
      // dive into the link card
      const d = eIn(lin(t, 6.3, 7.0));
      set(S(1), { transform: `scale(${1 + d * 5})`, transformOrigin: '42% 52%', opacity: 1 - lin(t, 6.75, 7.0) });
    }
    // ---------- S2 GETTING THERE ----------
    {
      const enter = eOut(lin(t, 6.8, 7.4));
      set(S(2), { opacity: enter, transform: `scale(${mix(.9, 1, enter)})` });
      const ny = eOut(lin(t, 6.9, 7.5));
      set(s2.notif, { opacity: ny, transform: `translateY(${(1 - ny) * -160}px)` });
      pop(s2.taxi, t, 7.9, .5, .5, 0);
      rise(s2.nums[0], t, 8.4); rise(s2.nums[1], t, 9.3, .4, 0); rise(s2.nums[2], t, 9.6);
      const n0 = s2.nums[0] && s2.nums[0].querySelector('.big'), n2 = s2.nums[2] && s2.nums[2].querySelector('.big');
      if (n0) n0.firstChild.nodeValue = String(Math.round(200 * eOut(lin(t, 8.4, 9.2))));
      if (n2) n2.firstChild.nodeValue = Math.round(10 * eOut(lin(t, 9.6, 10.3))) + '+';
      rise(s2.cap, t, 10.4); rise(s2.sub, t, 10.7);
      // notification pill drives the hand-off: it slides down and the scene drifts with it
      const o = eIn(lin(t, 13.4, 14.0));
      if (t > 13.4) set(s2.notif, { transform: `translateY(${o * 640}px) scale(${1 - o * .1})` });
      if (t > 13.4) S(2).style.opacity = 1 - lin(t, 13.6, 14.0);
    }
    // ---------- S3 A LITTLE DELAY ----------
    {
      const enter = eOut(lin(t, 13.6, 14.3));
      set(S(3), { opacity: enter, transform: `translateY(${(1 - enter) * 120}px)` });
      set(s3.phone, { transform: `scale(${mix(1, 1.04, eIO(lin(t, 14, 18.4)))})` });
      pop(s3.b[0], t, 14.1); pop(s3.b[1], t, 15.3, .55, .3, 10); pop(s3.bang, t, 15.9, .4, .2, 0);
      const nd = spring(lin(t, 16.3, 16.9));
      set(s3.notif, { opacity: lin(t, 16.3, 16.5), transform: `translateY(${(1 - nd) * -260}px)` });
      rise(s3.cap, t, 15.6);
      const z = eIn(lin(t, 18.4, 19.0));
      if (t > 18.4) set(S(3), { transform: `scale(${1 + z * 4})`, transformOrigin: '50% 56%', opacity: 1 - lin(t, 18.8, 19.0) });
    }
    // ---------- S4 REDEEM ----------
    {
      const enter = eOut(lin(t, 18.7, 19.3));
      set(S(4), { opacity: enter, transform: `scale(${mix(1.15, 1, enter)})` });
      rise(s4.kick, t, 18.9); rise(s4.cap, t, 19.0);
      s4.tiles.forEach((el, i) => pop(el, t, 19.0 + i * .08, .5, .85, 50));
      [[0, 20.6], [1, 21.2], [4, 21.8]].forEach(([i, t0]) => pop(tickEls[i], t, t0, .35, .2, 0));
      s4.tiles.forEach((el, i) => { if ([0, 1, 4].includes(i)) el.style.borderColor = t > [20.6, 21.2, 0, 0, 21.8][i] ? '#112542' : '#e7e1d6'; });
      const bar = eOut(lin(t, 22.3, 22.9));
      set(s4.bar, { opacity: bar, transform: `translateY(${(1 - bar) * 120}px)` });
      rise(s4.sub, t, 23.6);
      const g = eIn(lin(t, 25.3, 26.0));
      if (t > 25.3) set(S(4), { transform: `translateY(${-g * 300}px)`, opacity: 1 - lin(t, 25.6, 26.0) });
    }
    // ---------- S5 WALLET ----------
    {
      const enter = eOut(lin(t, 25.6, 26.3));
      set(S(5), { opacity: enter });
      const c = spring(lin(t, 25.8, 26.6));
      set(s5.card, { transform: `translateY(${(1 - c) * 700}px) scale(${mix(.8, 1, c)})` });
      if (s5.bal) s5.bal.firstChild.nodeValue = Math.round(2450 * eOut(lin(t, 26.4, 27.4))).toLocaleString('en-US');
      s5.rows.forEach((el, i) => rise(el, t, 27.2 + i * .12, .5, 30));
      rise(s5.cap, t, 28.4); rise(s5.sub, t, 28.7);
      const sw = eIn(lin(t, 31.4, 32.0));
      if (t > 31.4) set(S(5), { transform: `translateX(${-sw * 1080}px)` });
    }
    // ---------- S6 MACCHIATO ----------
    {
      const sw = eOut(lin(t, 31.4, 32.1));
      set(S(6), { transform: `translateX(${(1 - sw) * 1080}px)` });
      pop(s6.bub, t, 31.8, .5, .6, 30);
      rise(s6.menu, t, 33.0, .6, 60);
      const press = lin(t, 34.0, 34.25);
      if (s6.order) set(s6.order, { transform: `scale(${1 - Math.sin(press * Math.PI) * .08})` });
      rise(s6.kick, t, 34.8);
      // lifestyle cards: one continuous sideways drift, never stops
      const drift = (t - 35.0);
      s6.cards.forEach((el, i) => { const k = eOut(lin(t, 35.0 + i * .15, 35.7 + i * .15)); set(el, { opacity: k, transform: `translateX(${(1 - k) * 500 - Math.max(0, drift) * 14}px)` }); });
      rise(s6.cap, t, 35.3); rise(s6.sub, t, 35.6);
      const o = eIn(lin(t, 38.4, 39.0));
      if (t > 38.4) set(S(6), { transform: `translateY(${o * 400}px)`, opacity: 1 - lin(t, 38.6, 39.0) });
    }
    // ---------- S7 THE BILL ----------
    {
      set(S(7), { opacity: eOut(lin(t, 38.6, 39.2)) });
      const f = lin(t, 38.9, 39.5), fall = f < 1 ? eIn(f) : 1, land = spring(lin(t, 39.5, 40.0));
      set(s7.bill, { transform: `translateY(${(1 - fall) * -1100 + (f >= 1 ? (1 - land) * -18 : 0)}px) rotate(-6deg)` });
      const p = eOut(lin(t, 40.9, 41.6));
      set(s7.phone, { transform: `translateX(${(1 - p) * 700}px)`, opacity: p });
      if (ptsText) ptsText.nodeValue = '+' + Math.round(23 * eOut(lin(t, 42.4, 43.4))) + ' PTS';
      s7.words.forEach((el, i) => rise(el, t, 43.8 + i * .18, .45, 30));
      rise(s7.cap, t, 44.9);
      const o = eIn(lin(t, 46.4, 47.0));
      if (t > 46.4) set(S(7), { transform: `scale(${1 - o * .2})`, opacity: 1 - lin(t, 46.6, 47.0) });
    }
    // ---------- S8 NETWORK ----------
    {
      const enter = eOut(lin(t, 46.6, 47.2));
      set(S(8), { opacity: enter });
      const g = $$('#net > *');
      g.forEach((el, i) => { el.style.opacity = eOut(lin(t, 46.7 + i * .02, 47.2 + i * .02)); });
      set(s8.net, { transform: `rotate(${(t - 47) * 2}deg)`, transformOrigin: '540px 620px' });
      pop(s8.logo, t, 47.1, .5, .5, 0);
      rise(s8.cap, t, 48.0);
      const z = eIn(lin(t, 51.4, 52.0));
      if (t > 51.4) set(S(8), { transform: `scale(${1 + z * 6})`, transformOrigin: '50% 43%', opacity: 1 - lin(t, 51.8, 52.0) });
    }
    // ---------- S9 SHOWCASE + END ----------
    {
      let cur = ''; for (const [t0, s] of MONT) if (t >= t0) cur = s;
      mont.style.visibility = (t >= 51.85 && t < 55.9) ? 'visible' : 'hidden';
      mont.style.opacity = 1 - lin(t, 55.5, 55.9);
      mt.textContent = cur;
      const seg = MONT.find((m, i) => t >= m[0] && (!MONT[i + 1] || t < MONT[i + 1][0]));
      const k = seg ? spring(lin(t, seg[0], seg[0] + .35)) : 1;
      mt.style.transform = `scale(${mix(1.25, 1, k)})`; mt.style.filter = `blur(${(1 - k) * 6}px)`;
      mont.style.background = ['#112542', '#B3A578', '#112542', '#859559', '#112542', '#8A5200'][MONT.indexOf(seg)] || '#112542';
      mont.style.color = mont.style.background === 'rgb(179, 165, 120)' ? '#112542' : '#fff';
      set(S(9), { opacity: lin(t, 55.4, 55.9) });
      const lg = eOut(lin(t, 55.6, 56.4));
      set(s9.logo, { opacity: lg, transform: `translateY(${(1 - lg) * 40}px) scale(${mix(1.03, 1, eIO(lin(t, 55.6, 60)))})` });
      rise(s9.lines, t, 56.4); rise(s9.pill, t, 57.0); rise(s9.kick, t, 57.4);
    }
  };
})();
