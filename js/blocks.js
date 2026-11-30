/* Home · the entrance: build your own clubhouse from wooden blocks with coloured acrylic windows,
   in the manner of the classic window blocks (style reference only; nothing from a found image is used).
   There is no blueprint. The blocks start in two loose piles in the shadows; drag any of them anywhere. A block you
   let go of falls until it lands on something, and if its weight hangs past what holds it up, it tips over and falls.
   Double-tap a block to turn it. Six blocks carry a coloured window, one per challenge: a window that stands in the
   light opens its challenge. "Show me one way" builds a sample the way a friend might, then the blocks are yours again.
   Your build is saved in this browser. Keyboard: Tab to a block, Enter to pick it up, arrows to move, R to turn,
   Enter to set it down, Escape to put it back. Motion off: everything still works, it just happens instantly.
   When all six windows stand in the light, the blocks become a clubhouse in the shape you built, painted like the
   cardboard clubhouse at the door of 06 (cream card, big red, orange and navy half-circles, a hand-lettered sign),
   and its windows are the way into the challenges. "Back to the blocks" turns it back. A saved build that is
   already a clubhouse opens as one. The six challenges stay in the list below at all times; building never
   blocks the way in. */
(function (S) {
  'use strict';
  const GROUND = 380, WORLD = 700, TOP = 96, LIGHT = [215, 485];
  const D = [10, -7], N = 12; // the depth of every block (up and to the right), drawn as stacked slices
  const ring = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
  const COL = { '01': '#EF322D', '02': '#76E2CD', '03': '#EE7C2D', '04': '#76CEE1', '05': '#F6B93B', '06': '#9B5DE5' };
  const withHoles = (d, win) => d + win.map(([, x, y, r]) => ring(x, y, r)).join('');
  // the clubhouse paint for each kind of block, in its own units: big half-circles and arcs in three colours on cream
  const RED = '#C8332B', ORANGE = '#EE7C2D', NAVY = '#00225A', CREAM = '#F2E8D5';
  const PAINT = {
    plank: `<rect width="144" height="18" fill="${CREAM}"/>${[0, 36, 72, 108].map((x, k) => `<path d="M${x} 18a18 18 0 0 1 36 0z" fill="${k % 2 ? NAVY : RED}"/>`).join('')}`,
    tower: `<rect width="40" height="100" fill="${CREAM}"/><path d="M0 22a20 20 0 0 1 40 0z" fill="${ORANGE}"/><path d="M0 100V58a42 42 0 0 1 40 42z" fill="${RED}"/><path d="M40 100V82a18 18 0 0 0-18 18z" fill="${NAVY}"/>`,
    cube: `<rect width="32" height="48" fill="${ORANGE}"/><circle cx="16" cy="30" r="11" fill="${CREAM}"/><path d="M0 0h14a14 14 0 0 1-14 14z" fill="${NAVY}"/>`,
    door: `<rect width="96" height="48" fill="${RED}"/><path d="M96 0v26a26 26 0 0 1-26-26z" fill="${ORANGE}"/><path d="M0 0h22a22 22 0 0 1-22 22z" fill="${CREAM}"/>`,
    arch: `<rect width="132" height="40" fill="${CREAM}"/><rect width="132" height="6" fill="${NAVY}"/><path d="M0 40V18a22 22 0 0 1 20 22z" fill="${RED}"/><path d="M132 40V18a22 22 0 0 0-20 22z" fill="${RED}"/>`,
    roof: `<rect width="132" height="66" fill="${RED}"/><path d="M22 66a44 44 0 0 1 88 0z" fill="${CREAM}"/><path d="M54 0h24v10H54z" fill="${NAVY}"/>`,
    post: `<rect width="20" height="44" fill="${NAVY}"/><path d="M0 44V30a14 14 0 0 1 14 14z" fill="${ORANGE}"/>`,
    cloud: `<rect width="92" height="46" fill="${CREAM}"/><circle cx="20" cy="36" r="5" fill="${ORANGE}"/><circle cx="74" cy="36" r="5" fill="${ORANGE}"/><path d="M30 46a16 16 0 0 1 32 0z" fill="${RED}"/>`
  };
  // in the doorway block's arch, a painted door
  const DOOR = `<path d="M31 48V30a17 17 0 0 1 34 0V48z" fill="${NAVY}"/><path d="M48 31v17" stroke="${CREAM}" stroke-opacity=".35" stroke-width="1.2"/><circle cx="58" cy="40" r="1.8" fill="${ORANGE}"/>`;

  // shapes in their own units (top-left at 0 0); solids are the rectangles that touch and hold things up
  const plank = (name) => ({ name, paint: 'plank', w: 144, h: 18, d: 'M0 0h144v18H0z', solids: [[0, 0, 144, 18]], win: [] });
  const tower = (name, a, b) => ({ name, paint: 'tower', w: 40, h: 100, v: 1, d: 'M0 100V20a20 20 0 0 1 40 0V100z', solids: [[0, 20, 40, 80], [7, 5, 26, 15]], win: [[a, 20, 36, 10], [b, 20, 70, 10]] });
  const cube = (name) => ({ name, paint: 'cube', w: 32, h: 48, v: 1, d: 'M0 0h32v48H0z', solids: [[0, 0, 32, 48]], win: [] });
  const BLOCKS = [
    plank('long plank'), plank('second long plank'),
    tower('tower with windows 01 and 02', '01', '02'), tower('tower with windows 03 and 04', '03', '04'),
    cube('small block'), cube('second small block'),
    { name: 'doorway block', paint: 'door', door: 1, w: 96, h: 48, d: 'M0 48V0H96V48H66V30a18 18 0 0 0-36 0V48z', solids: [[0, 0, 96, 12], [0, 12, 30, 36], [66, 12, 30, 36]], win: [] },
    { name: 'arch', paint: 'arch', w: 132, h: 40, d: 'M0 40V0H132V40H112a46 26 0 0 0-92 0z', solids: [[0, 0, 132, 14], [0, 14, 20, 26], [112, 14, 20, 26]], win: [] },
    { name: 'roof with window 05', paint: 'roof', w: 132, h: 66, d: 'M0 66L54 0H78L132 66z', solids: [[0, 44, 132, 22], [18, 22, 96, 22], [50, 0, 32, 22]], win: [['05', 66, 42, 12]] },
    { name: 'post', paint: 'post', w: 20, h: 44, v: 1, d: 'M0 0h20v44H0z', solids: [[0, 0, 20, 44]], win: [] },
    { name: 'cloud with window 06', paint: 'cloud', w: 92, h: 46, d: 'M14 46a14 14 0 0 1 0-26a17 17 0 0 1 24-12a19 19 0 0 1 32 4a15 15 0 0 1 16 22a12 12 0 0 1-4 12z', solids: [[2, 12, 86, 34]], win: [['06', 46, 29, 10]] }
  ];
  // two loose piles in the shadows, dropped in this order: [block, x, turn]
  const PILE = [[0, 12, 0], [4, 170, 0], [2, 30, 90], [8, 18, 0], [9, 164, 90], [7, 500, 0], [5, 652, 0], [1, 490, 0], [6, 512, 0], [3, 522, 90], [10, 526, 0]];
  // one way to build it, in the light
  const SAMPLE = [[1, 540, 0], [2, 230, 0], [3, 430, 0], [4, 270, 0], [6, 302, 0], [5, 398, 0], [0, 278, 0], [7, 284, 0], [8, 284, 0], [9, 340, 0], [10, 304, 0]];

  // turning: a quarter turn clockwise each time; the turned shape keeps its top-left at 0 0
  const dims = (b, r) => (r % 180 ? [b.h, b.w] : [b.w, b.h]);
  const mat = (b, r) => ({ 0: 'matrix(1 0 0 1 0 0)', 90: `matrix(0 1 -1 0 ${b.h} 0)`, 180: `matrix(-1 0 0 -1 ${b.w} ${b.h})`, 270: `matrix(0 -1 1 0 0 ${b.w})` }[r]);
  const turnPt = (b, r, x, y) => ({ 0: [x, y], 90: [b.h - y, x], 180: [b.w - x, b.h - y], 270: [y, b.w - x] }[r]);
  const turnRect = (b, r, [x, y, w, h]) => {
    const [ax, ay] = turnPt(b, r, x, y), [bx, by] = turnPt(b, r, x + w, y + h);
    return [Math.min(ax, bx), Math.min(ay, by), Math.abs(bx - ax), Math.abs(by - ay)];
  };

  const blockSVG = (b, i) => {
    const id = `bk-s${i}`;
    const slices = Array.from({ length: N }, (_, k) => {
      const t = 1 - k / N, shade = Math.round(92 + 34 * (1 - t));
      return `<use class="bk-slice" href="#${id}" x="${(D[0] * t).toFixed(1)}" y="${(D[1] * t).toFixed(1)}" fill="rgb(${shade + 52},${shade + 14},${Math.round(shade * .55)})"/>`;
    }).join('');
    const wins = b.win.map(([cid, x, y, r]) => `<g class="bk-win" data-win="${cid}" style="--c:${COL[cid]}">
        <circle cx="${x}" cy="${y}" r="${r + 1}" fill="#1A0F06"/><circle cx="${x}" cy="${y}" r="${r + 1}" class="bk-glow" fill="url(#bk-wg)"/><circle cx="${x}" cy="${y}" r="${r + 1}" class="bk-acr"/>
        <path d="M${x - r * .62} ${y - r * .2}a${r * .66} ${r * .66} 0 0 1 ${r * .5} ${-r * .48}" class="bk-glint"/>
        <path class="bk-frame" d="M${x - r} ${y}h${2 * r}M${x} ${y - r}v${2 * r}" stroke="${CREAM}" stroke-width="1.8"/><circle class="bk-frame" cx="${x}" cy="${y}" r="${r + .5}" fill="none" stroke="${CREAM}" stroke-width="2.6"/></g>`).join('');
    return `<g class="bk" data-i="${i}" tabindex="0" role="button" style="--i:${i}">
      <defs><path id="${id}" d="${withHoles(b.d, b.win)}" fill-rule="evenodd"/><clipPath id="bk-c${i}"><path d="${withHoles(b.d, b.win)}" clip-rule="evenodd"/></clipPath></defs>
      ${slices}<g transform="translate(${D[0] / 2} ${D[1] / 2})"><g class="bk-turn">${wins}</g></g>
      <use href="#${id}" fill="url(#bk-grain${b.v ? 'v' : ''})"/>
      <use href="#${id}" fill="#4A2A0C" opacity="${[.04, .1, .12, .02, 0, .08, .06, 0, .09, .05, .03][i]}"/>
      <use href="#${id}" fill="none" stroke="rgba(70,40,10,.55)" stroke-width="1"/>
      <g class="bk-club"><g clip-path="url(#bk-c${i})"><g filter="url(#bk-paint)">${PAINT[b.paint]}</g><rect x="-10" y="-10" width="${b.w + 20}" height="${b.h + 20}" fill="url(#bk-kraft)" opacity=".4" style="mix-blend-mode:multiply"/></g>
        ${b.door ? DOOR : ''}<path d="${withHoles(b.d, b.win)}" fill="none" stroke="#6E4B26" stroke-width="1.6" stroke-linejoin="round"/></g></g>`;
  };

  const sceneSVG = () => `
    <svg class="bh-svg" viewBox="0 ${TOP} ${WORLD} ${420 - TOP}" role="group" aria-label="Building area: wooden blocks on a floor, with a pool of light in the middle">
      <defs>
        <pattern id="bk-grain" patternUnits="userSpaceOnUse" width="340" height="340" patternTransform="translate(17 9)"><image href="img/maple.jpg?v=2" width="340" height="340"/></pattern>
        <pattern id="bk-grainv" patternUnits="userSpaceOnUse" width="340" height="340" patternTransform="rotate(90) translate(40 0)"><image href="img/maple.jpg?v=2" width="340" height="340"/></pattern>
        <pattern id="bk-kraft" patternUnits="userSpaceOnUse" width="192" height="192"><image href="img/cardboard.jpg?v=1" width="192" height="192"/></pattern>
        <filter id="bk-paint" x="-4%" y="-4%" width="108%" height="108%"><feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.5" result="d"/><feTurbulence type="fractalNoise" baseFrequency="0.4 0.03" numOctaves="2" seed="2" result="b"/><feColorMatrix in="b" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.45 1.25" result="m"/><feComposite in="d" in2="m" operator="in"/></filter>
        <filter id="bk-brush" x="-5%" y="-20%" width="110%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.05 0.1" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.5"/></filter>
        <radialGradient id="bk-gold" cx="50%" cy="70%" r="60%"><stop offset="0" stop-color="#E0A35C"/><stop offset=".45" stop-color="#7A4A22"/><stop offset="1" stop-color="#080808"/></radialGradient>
        <radialGradient id="bk-wg" cx="45%" cy="45%" r="60%"><stop offset="0" stop-color="#FFFBEF"/><stop offset=".55" stop-color="#FFE3A8"/><stop offset="1" stop-color="#E9A24E"/></radialGradient>
        <radialGradient id="bk-wall" cx="50%" cy="62%" r="42%"><stop offset="0" stop-color="#4A3018"/><stop offset=".6" stop-color="#1E140B"/><stop offset="1" stop-color="#080808"/></radialGradient>
        <radialGradient id="bk-pool" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#FFD69A" stop-opacity=".55"/><stop offset="1" stop-color="#FFB45C" stop-opacity="0"/></radialGradient>
        <linearGradient id="bk-shade" x1="0" x2="${WORLD}" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#080808" stop-opacity=".72"/><stop offset="${((LIGHT[0] - 30) / WORLD).toFixed(3)}" stop-color="#080808" stop-opacity=".5"/>
          <stop offset="${((LIGHT[0] + 10) / WORLD).toFixed(3)}" stop-color="#080808" stop-opacity="0"/><stop offset="${((LIGHT[1] - 10) / WORLD).toFixed(3)}" stop-color="#080808" stop-opacity="0"/>
          <stop offset="${((LIGHT[1] + 30) / WORLD).toFixed(3)}" stop-color="#080808" stop-opacity=".5"/><stop offset="1" stop-color="#080808" stop-opacity=".72"/></linearGradient>
        <linearGradient id="bk-floorfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#080808" stop-opacity=".15"/><stop offset="1" stop-color="#080808" stop-opacity=".9"/></linearGradient>
      </defs>
      <rect x="0" y="${TOP}" width="${WORLD}" height="${GROUND - TOP}" fill="url(#bk-wall)"/><rect class="bk-goldwall" x="0" y="${TOP}" width="${WORLD}" height="${GROUND - TOP}" fill="url(#bk-gold)"/>
      <rect x="0" y="${GROUND}" width="${WORLD}" height="40" fill="url(#bk-grain)" opacity=".5"/><rect x="0" y="${GROUND}" width="${WORLD}" height="40" fill="url(#bk-floorfade)"/>
      <path d="M0 ${GROUND + 1}h${WORLD}M0 ${GROUND + 20}h${WORLD}" stroke="#080808" stroke-opacity=".55" stroke-width="1.2"/>
      <ellipse cx="${(LIGHT[0] + LIGHT[1]) / 2}" cy="${GROUND + 6}" rx="${(LIGHT[1] - LIGHT[0]) / 2 + 20}" ry="22" fill="url(#bk-pool)"/>
      <path class="bk-ghost" d="" fill="none" stroke="#FFFFFF" stroke-opacity=".6" stroke-width="1.3" stroke-dasharray="4 4"/>
      <g class="bk-layer">${BLOCKS.map(blockSVG).join('')}</g>
      <rect class="bk-shaderect" x="0" y="${TOP}" width="${WORLD}" height="${420 - TOP}" fill="url(#bk-shade)" pointer-events="none"/>
      <g class="bk-over"></g>
    </svg>`;

  S.blockHouse = function (host) {
    const store = S.store('blocks', { pos: null });
    host.innerHTML = `
      <p class="bh-hint">Drag the blocks into the light and build anything you like. Double-tap a block to turn it. Each coloured window that stands in the light opens a challenge, or skip the blocks and pick one from the list below.</p>
      <div class="bh-stage">${sceneSVG()}<p class="bh-caption" aria-hidden="true"></p></div>
      <div class="bh-controls">
        <button type="button" class="bh-btn" data-bh="sample">Show me one way</button>
        <button type="button" class="bh-btn" data-bh="knock">Knock it down</button>
        <button type="button" class="bh-btn" data-bh="back" hidden>Back to the blocks</button>
        <ol class="bh-chips" aria-label="Windows in the light"></ol>
      </div>
      <p class="bh-keys">With a keyboard: Tab to a block, Enter to pick it up, arrow keys to move it, R to turn it, Enter to set it down.</p>`;
    const svg = S.$(host, '.bh-svg'), layer = S.$(host, '.bk-layer'), ghost = S.$(host, '.bk-ghost'), chips = S.$(host, '.bh-chips');
    const els = S.$$(host, '.bk'), turns = els.map((g) => S.$(g, '.bk-turn')), paths = els.map((g) => S.$(g, 'defs path'));
    const clubs = els.map((g) => S.$(g, '.bk-club')), over = S.$(host, '.bk-over'), caption = S.$(host, '.bh-caption'), hint = S.$(host, '.bh-hint');
    const btn = (k) => S.$(host, `[data-bh="${k}"]`), keys = S.$(host, '.bh-keys');
    const still = () => S.reducedMotion();
    const st = BLOCKS.map(() => ({ x: 0, y: -999, r: 0 }));
    let held = -1, busy = false, again = false, lastLit = '', club = false, clubTimer = 0, armed = true;
    let byHand = store.data.byHand !== false; // false while the sample build stands untouched
    const wedged = new Map(); // blocks off balance but held in place by a neighbour: how far they lean

    /* ---------- geometry ---------- */
    const size = (i) => dims(BLOCKS[i], st[i].r);
    const rects = (i, s = st[i]) => BLOCKS[i].solids.map((q) => { const [x, y, w, h] = turnRect(BLOCKS[i], s.r, q); return [s.x + x, s.y + y, w, h]; });
    const others = (i) => st.flatMap((s, j) => (j === i || j === held || s.y < -900 ? [] : rects(j)));
    const xo = (a, b) => Math.min(a[0] + a[2], b[0] + b[2]) - Math.max(a[0], b[0]);
    const overlaps = (a, b) => xo(a, b) > .5 && Math.min(a[1] + a[3], b[1] + b[3]) - Math.max(a[1], b[1]) > .5;
    // lift a block until it no longer sits inside anything
    const lift = (i, s) => {
      for (let k = 0; k < 30; k++) {
        const mine = rects(i, s), hit = [];
        others(i).forEach((o) => mine.forEach((m) => { if (overlaps(m, o)) hit.push(o[1] - (m[1] - s.y) - m[3]); }));
        if (!hit.length) { s.y = Math.min(s.y, GROUND - dims(BLOCKS[i], s.r)[1]); return s; }
        s.y = Math.min(...hit);
      }
      return s;
    };
    // where a block lands if let go here
    const landing = (i, s) => {
      const mine = rects(i, s), h = dims(BLOCKS[i], s.r)[1];
      let dy = GROUND - (s.y + h);
      others(i).forEach((o) => mine.forEach((m) => { if (xo(m, o) > .5 && o[1] >= m[1] + m[3] - .6) dy = Math.min(dy, o[1] - (m[1] + m[3])); }));
      return s.y + Math.max(0, dy);
    };
    // is it held up, and does its weight sit over what holds it?
    const support = (i) => {
      const mine = rects(i), [w, h] = size(i), bottom = st[i].y + h, spans = [];
      mine.forEach((m) => {
        const mb = m[1] + m[3];
        if (Math.abs(mb - GROUND) < .6) spans.push([m[0], m[0] + m[2]]);
        others(i).forEach((o) => { if (xo(m, o) > .5 && Math.abs(o[1] - mb) < .6) spans.push([Math.max(m[0], o[0]), Math.min(m[0] + m[2], o[0] + o[2])]); });
      });
      if (!spans.length) return { fall: true };
      const lo = Math.min(...spans.map((p) => p[0])), hi = Math.max(...spans.map((p) => p[1])), com = st[i].x + w / 2;
      if (com < lo - .5) return { tip: -1, px: lo, bottom };
      if (com > hi + .5) return { tip: 1, px: hi, bottom };
      return { ok: true };
    };
    const clampX = (i, s) => { s.x = Math.max(0, Math.min(WORLD - dims(BLOCKS[i], s.r)[0], s.x)); return s; };

    /* ---------- drawing and motion ---------- */
    const tf = (s) => `translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px)`;
    const put = (i) => {
      const m = mat(BLOCKS[i], st[i].r), w = wedged.get(i);
      paths[i].setAttribute('transform', m); turns[i].setAttribute('transform', m); clubs[i].setAttribute('transform', m);
      els[i].style.transform = w ? `translate(${w.px}px, ${w.py}px) rotate(${w.a.toFixed(1)}deg) translate(${(st[i].x - w.px).toFixed(1)}px, ${(st[i].y - w.py).toFixed(1)}px)` : tf(st[i]);
    };
    const unwedge = () => { const was = [...wedged.keys()]; wedged.clear(); was.forEach(put); };
    const play = (el, frames, ms, easing) => {
      if (still() || !el.animate) return Promise.resolve();
      // the logic runs on a timer, not on the animation: a paused or hidden page can never leave a block hanging
      const a = el.animate(frames, { duration: ms, easing });
      return new Promise((res) => setTimeout(() => { a.cancel(); res(); }, ms));
    };
    const fallTo = async (i, y) => {
      const from = tf(st[i]), dist = y - st[i].y;
      st[i].y = y; put(i);
      if (dist > 1) await play(els[i], [{ transform: from }, { transform: tf(st[i]) }], 110 + 22 * Math.sqrt(dist), 'cubic-bezier(.55,0,1,.45)');
    };
    const tip = async (i, t) => {
      const s = st[i], [w, h] = size(i), dir = t.tip, px = t.px, by = t.bottom, oldX = s.x, oldY = s.y;
      // tipped a quarter turn, it would lie across the edge it went over
      const r2 = (s.r + (dir > 0 ? 90 : 270)) % 360, [nw, nh] = dims(BLOCKS[i], r2);
      const ty = dir > 0 ? by - (px - oldX) : by - (oldX + w - px);
      const pose = (a, dx, dy) => `translate(${px + dx}px, ${by + dy}px) rotate(${a}deg) translate(${(oldX - px).toFixed(1)}px, ${(oldY - by).toFixed(1)}px)`;
      const free = (c) => !rects(i, c).some((m) => others(i).some((o) => overlaps(m, o)));
      const turned = { r: r2, x: dir > 0 ? px : px - nw, y: ty }, slid = { r: s.r, x: oldX + (dir > 0 ? px - oldX : px - (oldX + w)), y: oldY };
      clampX(i, turned); clampX(i, slid);
      if (!free(ty + nh <= GROUND + .5 ? turned : slid)) {
        // pinned by a neighbour: it leans there, its far end tipped down to whatever is below
        const far = dir > 0 ? [px, 0, oldX + w - px, 1] : [oldX, 0, px - oldX, 1], L = far[2];
        let drop = GROUND - by;
        others(i).forEach((o) => { if (xo(o, far) > .5 && o[1] >= by - .6) drop = Math.min(drop, o[1] - by); });
        wedged.set(i, { a: dir * Math.min(70, Math.atan2(Math.max(0, drop), Math.max(L, 1)) * 180 / Math.PI), px, py: by });
        put(i); return;
      }
      if (ty + nh <= GROUND + .5) {
        await play(els[i], [{ transform: pose(0, 0, 0) }, { transform: pose(90 * dir, 0, 0) }], 300, 'cubic-bezier(.5,0,.9,.6)');
        s.r = r2; s.x = dir > 0 ? px : px - nw; s.y = ty;
      } else {
        // too long to turn over before it meets the floor: it tilts and slides off the edge instead
        const dx = dir > 0 ? px - oldX : px - (oldX + w);
        await play(els[i], [{ transform: pose(0, 0, 0) }, { transform: pose(18 * dir, dx * .5, 0) }, { transform: pose(0, dx, 0) }], 260, 'ease-in');
        s.x = oldX + dx;
      }
      clampX(i, s); lift(i, s); put(i);
      await fallTo(i, landing(i, s));
    };
    // paint lower blocks first, so whatever sits on or beside them covers their sides
    const order = () => {
      const f = document.activeElement;
      st.map((s, i) => [s.y + size(i)[1], s.x, i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).forEach(([, , i]) => { if (i !== held) layer.appendChild(els[i]); });
      if (held >= 0) layer.appendChild(els[held]);
      if (f && els.includes(f) && document.activeElement !== f) f.focus();
    };

    /* ---------- the light: windows that stand in it open their challenge ---------- */
    const winX = (i, [, x, y]) => st[i].x + turnPt(BLOCKS[i], st[i].r, x, y)[0] + D[0] / 2;
    const inLight = (x) => x > LIGHT[0] && x < LIGHT[1];
    const light = (announce) => {
      const lit = new Set();
      BLOCKS.forEach((b, i) => b.win.forEach((wn) => {
        const on = i !== held && inLight(winX(i, wn));
        if (on) lit.add(wn[0]);
        S.$(els[i], `[data-win="${wn[0]}"]`).classList.toggle('on', on);
      }));
      svg.classList.toggle('all-lit', lit.size === 6);
      clearTimeout(clubTimer);
      if (lit.size < 6) armed = true; // after "Back to the blocks", it waits until a window leaves the light and comes back
      if (lit.size === 6 && announce && armed && !club && held < 0) clubTimer = setTimeout(() => { if (!busy && held < 0) becomeClub(true); }, still() ? 0 : 900);
      const key = [...lit].sort().join(' ');
      chips.innerHTML = S.CHALLENGES.map((c) => (lit.has(c.id)
        ? `<li><a href="#/${c.id}" class="bh-chip on" style="--c:${COL[c.id]}" aria-label="Open ${c.id}: ${S.esc(c.question)}"><i aria-hidden="true"></i>${c.id}</a></li>`
        : `<li><span class="bh-chip" style="--c:${COL[c.id]}" aria-label="Window ${c.id} is in the shadow"><i aria-hidden="true"></i>${c.id}</span></li>`)).join('');
      if (announce && key !== lastLit) {
        const was = lastLit.split(' '), added = [...lit].filter((c) => !was.includes(c));
        if (lit.size === 6) S.announce('All six windows are in the light.');
        else if (added.length) S.announce(`In the light: ${added.map((c) => `${c}, ${S.byId(c).question}`).join(' ')}`);
      }
      lastLit = key;
    };
    const where = (i) => {
      const [w, h] = size(i), bottom = st[i].y + h;
      let under = 'in the air';
      if (Math.abs(bottom - GROUND) < .6) under = 'on the floor';
      else {
        const j = st.findIndex((s, k) => k !== i && rects(k).some((o) => Math.abs(o[1] - bottom) < .6 && xo(o, [st[i].x, 0, w, 1]) > .5));
        if (j >= 0) under = `on the ${BLOCKS[j].name}`;
      }
      return `${under}, ${inLight(st[i].x + w / 2) ? 'in the light' : 'in the shadow'}${st[i].r ? ', turned' : ''}`;
    };
    const label = (i) => els[i].setAttribute('aria-label', `${BLOCKS[i].name[0].toUpperCase()}${BLOCKS[i].name.slice(1)}, ${where(i)}.`);

    const save = () => { store.data.pos = st.map((s) => [Math.round(s.x * 10) / 10, Math.round(s.y * 10) / 10, s.r]); store.data.byHand = byHand; store.save(); };
    // let everything that is not held up fall, and everything off balance tip, lowest first
    const settle = async () => {
      if (busy) { again = true; return; }
      busy = true;
      do {
        again = false;
        for (let guard = 0; guard < 60; guard++) {
          const cand = st.map((s, i) => [s.y + size(i)[1], i]).filter(([, i]) => i !== held).sort((a, b) => b[0] - a[0]);
          let moved = false;
          for (const [, i] of cand) {
            const t = support(i);
            if (t.ok || (t.tip && wedged.has(i))) continue;
            if (t.fall) await fallTo(i, landing(i, st[i])); else await tip(i, t);
            moved = true; break;
          }
          if (!moved) break;
        }
      } while (again);
      busy = false;
      order(); light(true); els.forEach((_, i) => label(i));
      if (held < 0) save();
    };

    /* ---------- moving a block ---------- */
    const showGhost = (i) => {
      if (i < 0) { ghost.setAttribute('d', ''); return; }
      const s = lift(i, Object.assign({}, st[i]));
      s.y = landing(i, s);
      ghost.setAttribute('d', BLOCKS[i].d);
      ghost.setAttribute('transform', `translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) ${mat(BLOCKS[i], s.r)}`);
    };
    const pick = (i) => { unwedge(); byHand = true; held = i; els[i].setAttribute('aria-pressed', 'true'); order(); light(false); settle(); };
    const drop = async (i) => {
      clampX(i, st[i]); lift(i, st[i]);
      held = -1; els[i].removeAttribute('aria-pressed'); showGhost(-1);
      await fallTo(i, landing(i, st[i]));
      await settle();
    };
    const turn = (i) => {
      byHand = true;
      const s = st[i], [w, h] = size(i), cx = s.x + w / 2, bottom = s.y + h;
      s.r = (s.r + 90) % 360;
      const [nw, nh] = size(i);
      s.x = cx - nw / 2; s.y = bottom - nh;
      clampX(i, s); lift(i, s); put(i);
      if (held === i) showGhost(i); else drop(i);
    };
    const toSVG = (e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
    let drag = null, lastTap = { i: -1, t: 0 };
    els.forEach((g, i) => {
      g.addEventListener('pointerdown', (e) => {
        if (e.button) return;
        e.preventDefault();
        try { g.setPointerCapture(e.pointerId); } catch (err) { /* synthetic pointer */ }
        drag = { i, p0: toSVG(e), s0: { x: st[i].x, y: st[i].y }, moved: false };
      });
      g.addEventListener('pointermove', (e) => {
        if (!drag || drag.i !== i) return;
        const p = toSVG(e), dx = p.x - drag.p0.x, dy = p.y - drag.p0.y;
        if (!drag.moved && Math.hypot(dx, dy) < 4) return;
        if (!drag.moved) { drag.moved = true; pick(i); }
        st[i].x = drag.s0.x + dx; st[i].y = Math.max(TOP - 20, Math.min(GROUND - size(i)[1], drag.s0.y + dy));
        clampX(i, st[i]); put(i); showGhost(i);
      });
      const end = () => {
        if (!drag || drag.i !== i) return;
        const was = drag; drag = null;
        if (was.moved) { drop(i); return; }
        const now = Date.now();
        if (lastTap.i === i && now - lastTap.t < 380) { lastTap = { i: -1, t: 0 }; turn(i); } else lastTap = { i, t: now };
      };
      g.addEventListener('pointerup', end);
      g.addEventListener('pointercancel', end);
      // keyboard building
      let before = null;
      g.addEventListener('keydown', (e) => {
        const k = e.key;
        if (k === 'Enter' || k === ' ') {
          e.preventDefault();
          if (held === i) drop(i).then(() => S.announce(`Set down: ${els[i].getAttribute('aria-label')}`));
          else if (held < 0) { before = Object.assign({}, st[i]); pick(i); showGhost(i); S.announce(`Picked up the ${BLOCKS[i].name}. Arrow keys move it, R turns it, Enter sets it down.`); }
          return;
        }
        if (k === 'r' || k === 'R') { e.preventDefault(); turn(i); return; }
        if (held !== i) return;
        const step = e.shiftKey ? 30 : 8;
        const mv = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[k];
        if (mv) {
          e.preventDefault();
          const wasIn = inLight(st[i].x + size(i)[0] / 2);
          st[i].x += mv[0]; st[i].y = Math.max(TOP - 20, Math.min(GROUND - size(i)[1], st[i].y + mv[1]));
          clampX(i, st[i]); put(i); showGhost(i);
          const nowIn = inLight(st[i].x + size(i)[0] / 2);
          if (nowIn !== wasIn) S.announce(nowIn ? 'In the light' : 'In the shadow');
        } else if (k === 'Escape' && before) {
          e.preventDefault(); st[i] = before; put(i); drop(i);
        }
      });
    });

    /* ---------- the clubhouse: the blocks you built, made real ---------- */
    const becomeClub = (animate) => {
      if (club) return;
      club = true;
      svg.classList.toggle('club-now', !animate || still());
      svg.classList.add('club');
      els.forEach((g) => { g.removeAttribute('tabindex'); g.setAttribute('aria-hidden', 'true'); });
      // only what was built in the light becomes the clubhouse; spare blocks in the shadows stay wood
      const inside = st.map((s, i) => [i, s.x, s.y, ...size(i)]).filter(([, x, , w]) => inLight(x + w / 2));
      inside.forEach(([i]) => els[i].classList.add('in-club'));
      // a hand-lettered sign: over the top if there is room, otherwise on a stake in the ground beside it
      const left = Math.min(...inside.map((b) => b[1])), right = Math.max(...inside.map((b) => b[1] + b[3])), top = Math.min(...inside.map((b) => b[2]));
      const above = top - 66 >= TOP + 2;
      const cx = above ? (left + right) / 2 : (right + 106 <= WORLD - 8 ? right + 106 : Math.max(98, left - 106)), sy = above ? top - 66 : GROUND - 120;
      const stake = above ? '' : `<path d="M-3 50h6v${GROUND - sy - 50}h-6z" fill="#8A6236"/>`;
      // the sign has to be true: moving even one block of the sample counts as building it yourself
      const by = byHand ? 'BUILT BY YOU' : 'BUILT FOR YOU';
      const links = BLOCKS.flatMap((b, i) => b.win.map((wn) => {
        const [cid, x, y, r] = wn, [tx, ty] = turnPt(b, st[i].r, x, y), c = S.byId(cid);
        return `<a class="bk-wlink" href="#/${cid}" data-c="${cid}" aria-label="Open ${cid}: ${S.esc(c.question)}"><circle cx="${(st[i].x + tx + D[0] / 2).toFixed(1)}" cy="${(st[i].y + ty + D[1] / 2).toFixed(1)}" r="${r + 7}"/></a>`;
      })).join('');
      over.innerHTML = `<g class="bk-sign" aria-hidden="true" transform="translate(${cx.toFixed(1)} ${sy.toFixed(1)}) rotate(-2)">${stake}
          <path transform="translate(14 0) scale(1.3 1.58)" d="M-74 0l9-3 20 2 22-3 24 3 22-2 20 3 8 4-2 14 2 14-7 4-22-2-24 3-22-3-24 3-20-3-7-3 1-14z" fill="${CREAM}"/>
          <text x="0" y="25" text-anchor="middle" filter="url(#bk-brush)">CLUBHOUSE</text><text class="bk-sign-by" x="0" y="46" text-anchor="middle" filter="url(#bk-brush)">${by}</text></g>${links}`;
      S.$$(over, '.bk-wlink').forEach((a) => {
        const show = () => { const c = S.byId(a.dataset.c); caption.innerHTML = `<b style="color:${COL[c.id]}">${c.id}</b> ${S.esc(c.question)}`; };
        a.addEventListener('mouseenter', show); a.addEventListener('focus', show);
      });
      caption.textContent = 'Pick a window.';
      hint.textContent = 'Each window opens a challenge.';
      btn('sample').hidden = true; btn('back').hidden = false; keys.hidden = true;
      if (animate) S.announce(`Your blocks became a clubhouse, with a sign: Clubhouse, ${by.toLowerCase()}. Each of its six windows opens a challenge.`);
    };
    const backToBlocks = () => {
      if (!club) return;
      club = false; armed = false; clearTimeout(clubTimer);
      svg.classList.remove('club', 'club-now');
      els.forEach((g) => g.classList.remove('in-club'));
      els.forEach((g) => { g.setAttribute('tabindex', '0'); g.removeAttribute('aria-hidden'); });
      over.innerHTML = ''; caption.textContent = '';
      hint.textContent = HINT;
      btn('sample').hidden = false; btn('back').hidden = true; keys.hidden = false;
    };
    const HINT = hint.textContent;
    btn('back').addEventListener('click', () => { backToBlocks(); S.announce('Back to the blocks. Move one out of the light and the clubhouse is blocks again; bring all six windows back and it returns.'); els[10].focus(); });

    /* ---------- layouts ---------- */
    const layout = (plan) => {
      const keep = st.map((s) => Object.assign({}, s)), next = st.map((s) => Object.assign({}, s)), h0 = held;
      held = -1;
      st.forEach((s) => { s.y = -999; });
      plan.forEach(([i, x, r]) => { st[i] = { x, y: TOP - 300, r }; st[i].y = landing(i, st[i]); next[i] = Object.assign({}, st[i]); });
      keep.forEach((s, i) => { st[i] = s; });
      held = h0;
      return next;
    };
    // move every block to a new layout one after another, as a friend building (or a knock) would
    const go = async (plan, tumble) => {
      if (busy) return;
      drag = null; held = -1; unwedge(); els.forEach((g) => g.removeAttribute('aria-pressed')); showGhost(-1);
      const target = layout(plan);
      busy = true;
      const moves = plan.map(([i], n) => new Promise((res) => setTimeout(() => {
        const from = tf(st[i]);
        st[i] = target[i]; put(i);
        if (!tumble) layer.appendChild(els[i]);
        const spin = tumble ? (n % 2 ? 1 : -1) * (120 + (n * 47) % 200) : 0;
        const mid = tumble ? `translate(${(st[i].x + (n % 2 ? 30 : -30)).toFixed(0)}px, ${(st[i].y - 60).toFixed(0)}px)` : `translate(${st[i].x.toFixed(1)}px, ${TOP - 30}px)`;
        play(els[i], [{ transform: `${from} rotate(0deg)` }, { transform: `${mid} rotate(${spin / 2}deg)`, offset: .55 }, { transform: `${tf(st[i])} rotate(${spin}deg)` }], tumble ? 700 : 620, 'ease-in-out').then(res);
      }, still() ? 0 : n * (tumble ? 40 : 330))));
      await Promise.all(moves);
      busy = false;
      await settle();
    };

    S.$(host, '[data-bh="sample"]').addEventListener('click', () => { backToBlocks(); byHand = false; go(SAMPLE, false); });
    S.$(host, '[data-bh="knock"]').addEventListener('click', () => { backToBlocks(); S.announce('Knocked down. The blocks are back in their piles.'); go(PILE, true); });

    // your last build, or the two piles
    const saved = store.data.pos;
    const valid = Array.isArray(saved) && saved.length === BLOCKS.length && saved.every((p) => Array.isArray(p) && p.length === 3 && p.slice(0, 2).every(Number.isFinite) && [0, 90, 180, 270].includes(p[2]));
    const start = valid ? saved.map(([x, y, r]) => ({ x, y, r })) : layout(PILE);
    start.forEach((s, i) => { st[i] = s; clampX(i, s); put(i); });
    order(); light(false); els.forEach((_, i) => label(i));
    if (svg.classList.contains('all-lit')) becomeClub(false); // a saved build that is already a clubhouse opens as one
    if (valid) settle();
  };
})(window.Sandbox);
