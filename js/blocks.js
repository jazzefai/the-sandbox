/* Discovery Exchange · the clubhouse card (#/exchange/clubhouse), from 05: build your own clubhouse from blocks cast in
   layered sand, with sea-glass windows. The set is the Sandbox's own: each windowed block takes its shape from one of
   the six challenges (01 steps, 02 an eye, 03 a folded page, 04 three doors, 05 a keyhole, 06 a cracked ruler), and the
   rest come from sand play (upturned buckets, a dune, a slab, two bricks, a drip-castle spire). Everything is cut to one
   measure, 24, so heights match, a step is as tall as a brick, and a block set down near an edge lines up with it.
   There is no blueprint. The blocks start in two loose piles in the shadows; drag any of them anywhere. A block you
   let go of falls until it lands on something, and if its weight hangs past what holds it up, it tips over and falls.
   Double-tap a block to turn it. Six blocks carry a coloured window. "Show me one way" builds a sample the way a friend might, then the blocks are yours again.
   Your build is saved in this browser. Keyboard: Tab to a block, Enter to pick it up, arrows to move, R to turn,
   Enter to set it down, Escape to put it back. Motion off: everything still works, it just happens instantly.
   When all six windows stand in the light, the blocks become a clubhouse in the shape you built, painted like the
   cardboard clubhouse at the door of 06 (cream card, big red, orange and navy half-circles, a hand-lettered sign),
   and that is the reveal: the hint never says what the blocks turn into. "Back to the blocks" turns it back.
   A saved build that is already a clubhouse opens as one. */
(function (S) {
  'use strict';
  const GROUND = 380, WORLD = 700, TOP = 60, LIGHT = [215, 485];
  const D = [10, -7], N = 12; // the depth of every block (up and to the right), drawn as stacked slices
  const COL = { '01': '#EF322D', '02': '#76E2CD', '03': '#EE7C2D', '04': '#76CEE1', '05': '#F6B93B', '06': '#9B5DE5' };
  const withHoles = (d, win) => d + win.map((w) => w[3]).join('');
  // the clubhouse paint for each kind of block, in its own units: big half-circles and arcs in three colours on cream
  const RED = '#C8332B', ORANGE = '#EE7C2D', NAVY = '#00225A', CREAM = '#F2E8D5';
  const PAINT = {
    stair: `<rect width="72" height="72" fill="${CREAM}"/><path d="M0 72a24 24 0 0 1 48 0z" fill="${RED}"/><path d="M48 0h24v24a24 24 0 0 1-24-24z" fill="${ORANGE}"/>`,
    eye: `<rect width="96" height="48" fill="${ORANGE}"/><path d="M18 0a30 22 0 0 0 60 0z" fill="${CREAM}"/><path d="M18 48a30 22 0 0 1 60 0z" fill="${NAVY}"/>`,
    page: `<rect width="48" height="72" fill="${CREAM}"/><path d="M36 0L48 12H36z" fill="${NAVY}"/><path d="M0 72a24 14 0 0 1 48 0z" fill="${ORANGE}"/><path d="M0 0h18a18 18 0 0 1-18 18z" fill="${RED}"/>`,
    doors: `<rect width="120" height="48" fill="${RED}"/>${[0, 40, 80].map((x) => `<path d="M${x} 0h40a20 14 0 0 1-40 0z" fill="${CREAM}"/>`).join('')}`,
    key: `<rect width="48" height="48" fill="${CREAM}"/><path d="M0 48V24a24 24 0 0 1 24 24z" fill="${RED}"/><path d="M48 0v24A24 24 0 0 1 24 0z" fill="${NAVY}"/>`,
    ruler: `<rect width="144" height="24" fill="${NAVY}"/><path d="M0 24a18 18 0 0 1 36 0z" fill="${ORANGE}"/><path d="M108 24a18 18 0 0 1 36 0z" fill="${ORANGE}"/>`,
    bucket: `<rect width="48" height="48" fill="${ORANGE}"/><path d="M0 48a24 24 0 0 1 48 0z" fill="${CREAM}"/><rect width="48" height="8" fill="${NAVY}"/>`,
    dune: `<rect width="72" height="24" fill="${RED}"/><path d="M46 24a12 12 0 0 1 24 0z" fill="${CREAM}"/>`,
    slab: `<rect width="96" height="24" fill="${CREAM}"/>${[0, 24, 48, 72].map((x, k) => `<path d="M${x} 24a12 12 0 0 1 24 0z" fill="${k % 2 ? ORANGE : RED}"/>`).join('')}`,
    brick: `<rect width="48" height="24" fill="${NAVY}"/><path d="M6 24a18 18 0 0 1 36 0z" fill="${CREAM}"/>`,
    spire: `<rect width="48" height="48" fill="${CREAM}"/><rect width="48" height="21" fill="${RED}"/><path d="M11 48a13 12 0 0 1 26 0z" fill="${NAVY}"/>`
  };
  // in the two open doorways of the three-door block, painted doors
  const DOOR = `<path d="M12 48V24L36 18V48z" fill="${NAVY}"/><path d="M84 48V18L108 24V48z" fill="${NAVY}"/><circle cx="31" cy="35" r="1.8" fill="${ORANGE}"/><circle cx="89" cy="35" r="1.8" fill="${ORANGE}"/>`;

  // shapes in their own units (top-left at 0 0); solids are the rectangles that touch and hold things up.
  // a window is [id, centre x, centre y, its outline]; marks are lines pressed into the sand
  const bucket = (name) => ({ name, paint: 'bucket', w: 48, h: 48, d: 'M6 0H42L48 48H0z', solids: [[0, 32, 48, 16], [3, 16, 42, 16], [6, 0, 36, 16]], win: [], marks: 'M5 8H43' });
  const brick = (name) => ({ name, paint: 'brick', w: 48, h: 24, d: 'M0 0H48V24H0z', solids: [[0, 0, 48, 24]], win: [], marks: '' });
  const BLOCKS = [
    { name: 'steps with window 1', paint: 'stair', w: 72, h: 72, d: 'M0 72V48H24V24H48V0H72V72z', solids: [[0, 48, 72, 24], [24, 24, 48, 24], [48, 0, 24, 24]], win: [['01', 50, 46, 'M34 62V48H46V36H58V24H64V62z']], marks: '' },
    { name: 'eye with window 2', paint: 'eye', w: 96, h: 48, d: 'M10 0H86L96 10V38L86 48H10L0 38V10z', solids: [[10, 0, 76, 48], [0, 10, 96, 28]], win: [['02', 48, 24, 'M16 24Q48 -4 80 24Q48 52 16 24z']], marks: '' },
    { name: 'folded page with window 3', paint: 'page', w: 48, h: 72, d: 'M0 0H36L48 12V72H0z', solids: [[0, 12, 48, 60], [0, 0, 36, 12]], win: [['03', 24, 42, 'M9 25H39V33H9zM9 39H39V47H9zM9 53H28V61H9z']], marks: 'M36 0V12H48' },
    { name: 'three doors with window 4', paint: 'doors', door: 1, w: 120, h: 48, d: 'M0 48V0H120V48H108V24L84 18V48H36V18L12 24V48z', solids: [[0, 0, 120, 21], [0, 21, 12, 27], [36, 21, 48, 27], [108, 21, 12, 27]], win: [['04', 60, 29, 'M49 42V18H71V42z']], marks: '' },
    { name: 'keyhole with window 5', paint: 'key', w: 48, h: 48, d: 'M6 0H42L48 6V42L42 48H6L0 42V6z', solids: [[6, 0, 36, 48], [0, 6, 48, 36]], win: [['05', 24, 23, 'M19 25A10 10 0 1 1 29 25L34 40H14z']], marks: '' },
    { name: 'cracked ruler with window 6', paint: 'ruler', w: 144, h: 24, d: 'M0 0H144V24H0z', solids: [[0, 0, 144, 24]], win: [['06', 72, 12, 'M42 19L66 4L75 11L103 4L78 20L69 13z']], marks: 'M12 0v7M24 0v4M36 0v7M108 0v7M120 0v4M132 0v7' },
    bucket('bucket shape'), bucket('second bucket shape'),
    { name: 'dune', paint: 'dune', w: 72, h: 24, d: 'M0 24Q34 21 46 0H72V24z', solids: [[0, 20, 72, 4], [32, 10, 40, 10], [46, 0, 26, 10]], win: [], marks: '' },
    { name: 'slab', paint: 'slab', w: 96, h: 24, d: 'M0 0H96V24H0z', solids: [[0, 0, 96, 24]], win: [], marks: '' },
    { name: 'drip-castle spire', paint: 'spire', w: 48, h: 48, d: 'M2 48Q-3 37 10 35Q7 24 16 22Q14 10 24 0Q34 10 32 22Q41 24 38 35Q51 37 46 48z', solids: [[0, 35, 48, 13], [10, 20, 28, 15], [18, 0, 12, 20]], win: [], marks: '' },
    brick('brick'), brick('second brick')
  ];
  // two loose piles in the shadows, dropped in this order: [block, x, turn]
  const PILE = [[3, 4, 0], [6, 128, 0], [11, 180, 90], [1, 16, 0], [8, 116, 0], [2, 28, 90], [5, 500, 0], [7, 648, 0], [0, 508, 0], [12, 588, 0], [9, 592, 0], [4, 598, 0], [10, 648, 0]];
  // one way to build it, in the light
  const SAMPLE = [[12, 560, 0], [0, 216, 0], [3, 288, 0], [6, 408, 0], [11, 216, 90], [1, 300, 0], [2, 408, 0], [5, 264, 0], [7, 276, 0], [4, 324, 0], [8, 384, 0], [9, 276, 0], [10, 300, 0]];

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
      return `<use class="bk-slice" href="#${id}" x="${(D[0] * t).toFixed(1)}" y="${(D[1] * t).toFixed(1)}" fill="rgb(${shade + 34},${shade - 2},${Math.round(shade * .62)})"/>`;
    }).join('');
    const wins = b.win.map(([cid, x, y, p]) => `<g class="bk-win" data-win="${cid}" style="--c:${COL[cid]}">
        <path d="${p}" fill="#1A0F06" stroke="#1A0F06" stroke-width="2"/><path d="${p}" class="bk-glow" fill="url(#bk-wg)"/><path d="${p}" class="bk-acr"/>
        <path class="bk-frame" d="${p}" fill="none" stroke="${CREAM}" stroke-width="3" stroke-linejoin="round"/></g>`).join('');
    return `<g class="bk" data-i="${i}" tabindex="0" role="button" style="--i:${i}">
      <defs><path id="${id}" d="${withHoles(b.d, b.win)}" fill-rule="evenodd"/><clipPath id="bk-c${i}"><path d="${withHoles(b.d, b.win)}" clip-rule="evenodd"/></clipPath></defs>
      ${slices}<g transform="translate(${D[0] / 2} ${D[1] / 2})"><g class="bk-turn">${wins}</g></g>
      <pattern id="bk-p${i}" patternUnits="userSpaceOnUse" width="190" height="190" patternTransform="translate(${(i * 37) % 190} ${(i * 71) % 190})"><image href="img/sand.jpg?v=1" width="190" height="190"/></pattern>
      <use href="#${id}" fill="url(#bk-p${i})"/>
      <use href="#${id}" fill="#4A2A0C" opacity="${[.04, .1, .12, .02, 0, .08, .06, 0, .09, .05, .03, .11, .07][i]}"/>
      <use href="#${id}" fill="none" stroke="rgba(70,40,10,.55)" stroke-width="1"/>
      <path class="bk-marks" d="${b.marks}" fill="none" stroke="#4A2A0C" stroke-opacity=".7" stroke-width="1.6"/>
      <g class="bk-club"><g clip-path="url(#bk-c${i})"><g filter="url(#bk-paint)">${PAINT[b.paint]}</g><rect x="-10" y="-10" width="${b.w + 20}" height="${b.h + 20}" fill="url(#bk-kraft)" opacity=".4" style="mix-blend-mode:multiply"/></g>
        ${b.door ? DOOR : ''}<path d="${withHoles(b.d, b.win)}" fill="none" stroke="#6E4B26" stroke-width="1.6" stroke-linejoin="round"/></g></g>`;
  };

  const sceneSVG = () => `
    <svg class="bh-svg" viewBox="0 ${TOP} ${WORLD} ${420 - TOP}" role="group" aria-label="Building area: blocks cast in layered sand, on a floor, with a pool of light in the middle">
      <defs>
        <pattern id="bk-grain" patternUnits="userSpaceOnUse" width="340" height="340" patternTransform="translate(17 9)"><image href="img/sand.jpg?v=1" width="340" height="340"/></pattern>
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

  S.views['exchange/clubhouse'] = function (root) {
    root.innerHTML = `
      <article class="ex-club" aria-labelledby="exc-h">
        <header class="ch-head">
          <p class="ch-meta"><span class="ch-num">↔</span><span class="ch-medium">Discovery Exchange</span></p>
          <h1 id="exc-h" tabindex="-1"><span class="ch-title">An original invention</span>
          <span class="ch-question">Build something with the blocks before I tell you what it turns into.</span></h1>
          <p class="exc-from">from 05 · The Impossible Object</p>
        </header>
        <div class="blockhouse"></div>
        <p class="exc-back"><a href="#/exchange">Back to the Discovery Exchange</a></p>
      </article>`;
    S.blockHouse(S.$(root, '.blockhouse'));
  };

  S.blockHouse = function (host) {
    const store = S.store('sandblocks', { pos: null });
    host.innerHTML = `
      <p class="bh-hint">Drag the blocks into the light, any way you like, or tap one and then tap where it should go. Double-tap a block to turn it. Get all six coloured windows into the light.</p>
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
    const marks = els.map((g) => S.$(g, '.bk-marks'));
    const clubs = els.map((g) => S.$(g, '.bk-club')), over = S.$(host, '.bk-over'), caption = S.$(host, '.bh-caption'), hint = S.$(host, '.bh-hint');
    const btn = (k) => S.$(host, `[data-bh="${k}"]`), keys = S.$(host, '.bh-keys');
    const still = () => S.reducedMotion();
    const st = BLOCKS.map(() => ({ x: 0, y: -999, r: 0 }));
    let held = -1, busy = false, again = false, lastLit = '', club = false, clubTimer = 0, armed = true;
    let byHand = store.data.byHand !== false; // false while the sample build stands untouched
    const grabs = BLOCKS.map(() => 0); // how often each block has been taken: an old fall never moves a block taken since
    let stopGo = null;

    /* ---------- geometry ---------- */
    const size = (i) => dims(BLOCKS[i], st[i].r);
    const rects = (i, s = st[i]) => BLOCKS[i].solids.map((q) => { const [x, y, w, h] = turnRect(BLOCKS[i], s.r, q); return [s.x + x, s.y + y, w, h]; });
    const others = (i) => st.flatMap((s, j) => (j === i || j === held || s.y < -900 ? [] : rects(j)));
    const xo = (a, b) => Math.min(a[0] + a[2], b[0] + b[2]) - Math.max(a[0], b[0]);
    const overlaps = (a, b) => xo(a, b) > .5 && Math.min(a[1] + a[3], b[1] + b[3]) - Math.max(a[1], b[1]) > .5;
    // lift a block until it no longer sits inside anything
    const lift = (i, s, obs = others(i)) => {
      for (let k = 0; k < 30; k++) {
        const mine = rects(i, s), hit = [];
        obs.forEach((o) => mine.forEach((m) => { if (overlaps(m, o)) hit.push(o[1] - (m[1] - s.y) - m[3]); }));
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
    // set down within a few units of a neighbour's edge or centre, a block lines up with it
    const snap = (i, s) => {
      const c = lift(i, clampX(i, Object.assign({}, s))), [w] = size(i), h = size(i)[1];
      c.y = landing(i, c);
      let best = 0, near = 6.01;
      st.forEach((o, j) => {
        if (j === i || o.y < -900) return;
        const [ow, oh] = size(j);
        if (o.y > c.y + h + .6 || o.y + oh < c.y - .6) return; // only what it touches or stands beside
        [o.x, o.x + ow - w, o.x + ow, o.x - w, o.x + (ow - w) / 2].forEach((x) => {
          const t = Object.assign({}, c, { x });
          if (Math.abs(x - c.x) >= near || x < 0 || x > WORLD - w) return;
          if (rects(i, t).some((m) => others(i).some((q) => overlaps(m, q))) || Math.abs(landing(i, t) - c.y) > .6) return;
          near = Math.abs(x - c.x); best = x - c.x;
        });
      });
      return c.x + best;
    };
    const clampX = (i, s) => { s.x = Math.max(0, Math.min(WORLD - dims(BLOCKS[i], s.r)[0], s.x)); return s; };

    /* ---------- drawing and motion ---------- */
    const tf = (s) => `translate(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px)`;
    const put = (i) => {
      const m = mat(BLOCKS[i], st[i].r);
      paths[i].setAttribute('transform', m); turns[i].setAttribute('transform', m); clubs[i].setAttribute('transform', m); marks[i].setAttribute('transform', m);
      els[i].style.transform = tf(st[i]);
    };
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
    const rest = async (i) => {
      const s = st[i], from = tf(s);
      const stands = (x, y) => {
        const c = clampX(i, { r: s.r, x, y });
        lift(i, c); c.y = landing(i, c);
        st[i] = c; const ok = c.y >= TOP && support(i).ok; st[i] = s;
        return ok ? c : null;
      };
      let to = null;
      for (let d = 0; d <= 160 && !to; d += 2) to = [stands(s.x - d, s.y), stands(s.x + d, s.y)].find((c) => c && c.y >= s.y - .5) || null; // beside or below, close by
      for (let d = 0; d <= WORLD && !to; d += 4) to = stands(s.x - d, TOP - 200) || stands(s.x + d, TOP - 200); // or on top of whatever is there
      if (!to) return;
      s.x = to.x; s.y = to.y; put(i);
      await play(els[i], [{ transform: from }, { transform: tf(s) }], 240, 'ease-in-out');
    };
    const tip = async (i, t) => {
      const s = st[i], grab = grabs[i], [w, h] = size(i), dir = t.tip, px = t.px, by = t.bottom, oldX = s.x, oldY = s.y;
      // tipped a quarter turn, it would lie across the edge it went over
      const r2 = (s.r + (dir > 0 ? 90 : 270)) % 360, [nw, nh] = dims(BLOCKS[i], r2);
      const ty = dir > 0 ? by - (px - oldX) : by - (oldX + w - px);
      const pose = (a, dx, dy) => `translate(${px + dx}px, ${by + dy}px) rotate(${a}deg) translate(${(oldX - px).toFixed(1)}px, ${(oldY - by).toFixed(1)}px)`;
      const free = (c) => !rects(i, c).some((m) => others(i).some((o) => overlaps(m, o)));
      const turned = { r: r2, x: dir > 0 ? px : px - nw, y: ty }, slid = { r: s.r, x: oldX + (dir > 0 ? px - oldX : px - (oldX + w)), y: oldY };
      clampX(i, turned); clampX(i, slid);
      const canTurn = ty + nh <= GROUND + .5 && free(turned);
      if (!canTurn && !free(slid)) {
        const back = { r: s.r, x: px - w / 2, y: oldY };
        if (free(clampX(i, back))) { const from = tf(s); s.x = back.x; put(i); await play(els[i], [{ transform: from }, { transform: tf(s) }], 160, 'ease-out'); return; }
        await rest(i); return;
      }
      if (canTurn) {
        await play(els[i], [{ transform: pose(0, 0, 0) }, { transform: pose(90 * dir, 0, 0) }], 300, 'cubic-bezier(.5,0,.9,.6)');
        if (grabs[i] !== grab) return;
        s.r = r2; s.x = dir > 0 ? px : px - nw; s.y = ty;
      } else {
        // too long to turn over before it meets the floor: it tilts and slides off the edge instead
        const dx = dir > 0 ? px - oldX : px - (oldX + w);
        await play(els[i], [{ transform: pose(0, 0, 0) }, { transform: pose(18 * dir, dx * .5, 0) }, { transform: pose(0, dx, 0) }], 260, 'ease-in');
        if (grabs[i] !== grab) return;
        s.x = oldX + dx;
      }
      clampX(i, s); lift(i, s); put(i);
      await fallTo(i, landing(i, s));
    };
    // every block's side runs right and up, so a block to the right of another, or above it, is drawn after it
    const order = () => {
      const f = document.activeElement;
      const R = st.map((s, i) => rects(i)), left = st.map((s, i) => i).filter((i) => i !== held).sort((a, b) => (st[b].y + size(b)[1]) - (st[a].y + size(a)[1]) || st[a].x - st[b].x);
      const under = (a, b) => R[a].some((p) => R[b].some((q) => // does the side of a run behind b?
        (q[0] >= p[0] + p[2] - .6 && q[0] < p[0] + p[2] + D[0] && q[1] < p[1] + p[3] && q[1] + q[3] > p[1] + D[1])
        || (q[1] + q[3] <= p[1] + .6 && q[1] + q[3] > p[1] + D[1] && q[0] < p[0] + p[2] + D[0] && q[0] + q[2] > p[0])));
      while (left.length) {
        const k = Math.max(0, left.findIndex((b) => !left.some((a) => a !== b && under(a, b) && !under(b, a))));
        layer.appendChild(els[left.splice(k, 1)[0]]);
      }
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
      if (lit.size === 6 && announce && armed && !club && held < 0) clubTimer = setTimeout(() => { if (!busy && held < 0 && !drag) becomeClub(true); }, still() ? 0 : 900);
      const key = [...lit].sort().join(' ');
      chips.innerHTML = Object.keys(COL).map((id, n) => `<li><span class="bh-chip${lit.has(id) ? ' on' : ''}" style="--c:${COL[id]}"><i aria-hidden="true"></i><span aria-hidden="true">${n + 1}</span><span class="sr-only">Window ${n + 1} is in the ${lit.has(id) ? 'light' : 'shadow'}</span></span></li>`).join('');
      if (announce && key !== lastLit) {
        const was = lastLit.split(' '), added = [...lit].filter((c) => !was.includes(c));
        if (lit.size === 6) S.announce('All six windows are in the light.');
        else if (added.length) S.announce(`${lit.size} of 6 windows in the light.`);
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
    // no block may sit inside another (a build that was interrupted can leave that): from the floor up, each makes way
    const untangle = () => {
      const placed = [];
      st.map((s, i) => [s.y + size(i)[1], i]).filter(([, i]) => i !== held).sort((a, b) => b[0] - a[0]).forEach(([, i]) => {
        const y = st[i].y;
        lift(i, st[i], placed);
        if (st[i].y !== y) put(i);
        placed.push(...rects(i));
      });
    };
    // let everything that is not held up fall, and everything off balance tip, lowest first
    const settle = async () => {
      if (busy) { again = true; return; }
      busy = true;
      const tips = new Map();
      do {
        again = false; untangle();
        for (let guard = 0; guard < 120; guard++) {
          const cand = st.map((s, i) => [s.y + size(i)[1], i]).filter(([, i]) => i !== held).sort((a, b) => b[0] - a[0]);
          let moved = false;
          for (const [, i] of cand) {
            const t = support(i);
            const high = !t.fall && st[i].y < TOP - .5, n = tips.get(i) || 0;
            if ((t.ok && !high) || (!t.fall && n > 6)) continue;
            if (high || (t.tip && n > 2)) { tips.set(i, n + 1); await rest(i); moved = true; break; }
            if (t.tip) tips.set(i, (tips.get(i) || 0) + 1);
            if (t.fall) {
              const y = landing(i, st[i]);
              if (y - st[i].y < .05) continue; // nowhere further to fall
              await fallTo(i, y);
            } else await tip(i, t);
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
      const s = Object.assign({}, st[i]); s.x = snap(i, s); lift(i, s);
      s.y = landing(i, s);
      ghost.setAttribute('d', BLOCKS[i].d);
      ghost.setAttribute('transform', `translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) ${mat(BLOCKS[i], s.r)}`);
    };
    const pick = (i) => {
      if (stopGo) stopGo();
      if (held >= 0 && held !== i) els[held].removeAttribute('aria-pressed');
      grabs[i]++; if (els[i].getAnimations) els[i].getAnimations().forEach((a) => a.cancel());
      byHand = true; held = i; els[i].setAttribute('aria-pressed', 'true'); order(); light(false); settle(); };
    const drop = async (i) => {
      st[i].x = snap(i, st[i]); lift(i, st[i]);
      held = -1; els[i].removeAttribute('aria-pressed'); showGhost(-1);
      await fallTo(i, landing(i, st[i]));
      await settle();
    };
    const turn = (i) => {
      if (stopGo) stopGo();
      grabs[i]++; byHand = true;
      const s = st[i], [w, h] = size(i), cx = s.x + w / 2, bottom = s.y + h;
      s.r = (s.r + 90) % 360;
      const [nw, nh] = size(i);
      s.x = cx - nw / 2; s.y = bottom - nh;
      clampX(i, s); lift(i, s); put(i);
      if (held === i) showGhost(i); else drop(i);
    };
    const toSVG = (e) => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
    let drag = null, lastTap = { i: -1, t: 0 };
    // the drag is followed from the scene, not the block: picking a block up re-stacks the drawing, and a browser
    // lets go of the pointer of anything that is re-stacked, which used to leave the block hanging
    svg.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const i = drag.i, p = toSVG(e), dx = p.x - drag.p0.x, dy = p.y - drag.p0.y;
      if (!drag.moved && Math.hypot(dx, dy) < 4) return;
      if (!drag.moved) {
        drag.moved = true;
        choose(-1);
        if (club) { backToBlocks(); armed = true; } // pulling a piece of the clubhouse makes it blocks again
        pick(i); drag.s0 = { x: st[i].x, y: st[i].y };
      }
      st[i].x = drag.s0.x + dx; st[i].y = Math.max(TOP - 20, Math.min(GROUND - size(i)[1], drag.s0.y + dy));
      clampX(i, st[i]); put(i); showGhost(i);
    });
    /* Without dragging (WCAG 2.5.7): tap a block to choose it, tap where it should go, or tap it again to let go of
       it. Choosing doesn't lift it, so nothing around it moves until it goes somewhere. A quick double tap turns it. */
    let sel = -1, spot = null; // the chosen block; a tap on the open scene
    const choose = (i) => {
      if (sel >= 0 && sel !== held) els[sel].removeAttribute('aria-pressed');
      sel = i;
      if (i >= 0) els[i].setAttribute('aria-pressed', 'true');
    };
    const end = (e) => {
      if (spot && e.pointerId === spot.id) {
        const p = toSVG(e), was = spot; spot = null;
        if (e.type !== 'pointerup' || sel < 0 || held >= 0 || Math.hypot(p.x - was.p0.x, p.y - was.p0.y) > 6) return;
        const i = sel; choose(-1);
        pick(i);
        const [w, h] = size(i);
        st[i].x = p.x - w / 2; st[i].y = Math.max(TOP - 20, Math.min(GROUND - h, p.y - h / 2));
        clampX(i, st[i]); put(i);
        drop(i).then(() => S.announce(`Set down: ${els[i].getAttribute('aria-label')}`));
        return;
      }
      if (!drag || e.pointerId !== drag.id) return;
      const was = drag, i = was.i; drag = null;
      if (was.moved) { drop(i); return; }
      const now = Date.now();
      if (club || e.type !== 'pointerup') return;
      if (lastTap.i === i && now - lastTap.t < 380) { lastTap = { i: -1, t: 0 }; choose(-1); turn(i); return; }
      lastTap = { i, t: now };
      if (sel === i) { choose(-1); S.announce(`Let go of the ${BLOCKS[i].name}.`); return; }
      choose(i);
      S.announce(`Chose the ${BLOCKS[i].name}. Tap where it should go, or tap it again to let go.`);
    };
    svg.addEventListener('pointerdown', (e) => {
      if (e.button || drag || sel < 0 || held >= 0 || club || e.target.closest('.bk')) return;
      spot = { id: e.pointerId, p0: toSVG(e) };
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((t) => svg.addEventListener(t, end));
    els.forEach((g, i) => {
      g.addEventListener('pointerdown', (e) => {
        if (e.button || drag) return; // one finger at a time
        e.preventDefault();
        try { svg.setPointerCapture(e.pointerId); } catch (err) { /* synthetic pointer */ }
        drag = { i, id: e.pointerId, p0: toSVG(e), s0: { x: st[i].x, y: st[i].y }, moved: false };
      });
      // keyboard building
      let before = null;
      g.addEventListener('keydown', (e) => {
        const k = e.key;
        if (k === 'Enter' || k === ' ') {
          e.preventDefault();
          if (held === i) drop(i).then(() => S.announce(`Set down: ${els[i].getAttribute('aria-label')}`));
          else if (held < 0) { choose(-1); before = Object.assign({}, st[i]); pick(i); showGhost(i); S.announce(`Picked up the ${BLOCKS[i].name}. Arrow keys move it, R turns it, Enter sets it down.`); }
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
      over.innerHTML = `<g class="bk-sign" aria-hidden="true" transform="translate(${cx.toFixed(1)} ${sy.toFixed(1)}) rotate(-2)">${stake}
          <path transform="translate(14 0) scale(1.3 1.58)" d="M-74 0l9-3 20 2 22-3 24 3 22-2 20 3 8 4-2 14 2 14-7 4-22-2-24 3-22-3-24 3-20-3-7-3 1-14z" fill="${CREAM}"/>
          <text x="0" y="25" text-anchor="middle" filter="url(#bk-brush)">CLUBHOUSE</text><text class="bk-sign-by" x="0" y="46" text-anchor="middle" filter="url(#bk-brush)">${by}</text></g>`;
      caption.textContent = '';
      hint.textContent = 'It turns into a clubhouse, in the shape you built.';
      btn('sample').hidden = true; btn('back').hidden = false; keys.hidden = true;
      if (animate) S.announce(`Your blocks became a clubhouse, with a sign: Clubhouse, ${by.toLowerCase()}.`);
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
    let goes = 0;
    const go = async (plan, tumble) => {
      if (stopGo) stopGo();
      const turnNo = ++goes;
      while (busy) await new Promise((r) => setTimeout(r, 40));
      if (turnNo !== goes) return;
      drag = null; held = -1; sel = -1; els.forEach((g) => g.removeAttribute('aria-pressed')); showGhost(-1);
      const target = layout(plan);
      busy = true;
      let cut = false;
      const stopped = new Promise((r) => { stopGo = () => { cut = true; stopGo = null; busy = false; r(); }; });
      const moves = plan.map(([i], n) => new Promise((res) => setTimeout(() => {
        if (cut) { res(); return; } // someone took over
        const from = tf(st[i]);
        st[i] = target[i]; put(i);
        if (!tumble) layer.appendChild(els[i]);
        const spin = tumble ? (n % 2 ? 1 : -1) * (120 + (n * 47) % 200) : 0;
        const mid = tumble ? `translate(${(st[i].x + (n % 2 ? 30 : -30)).toFixed(0)}px, ${(st[i].y - 60).toFixed(0)}px)` : `translate(${st[i].x.toFixed(1)}px, ${TOP - 30}px)`;
        play(els[i], [{ transform: `${from} rotate(0deg)` }, { transform: `${mid} rotate(${spin / 2}deg)`, offset: .55 }, { transform: `${tf(st[i])} rotate(${spin}deg)` }], tumble ? 700 : 620, 'ease-in-out').then(res);
      }, still() ? 0 : n * (tumble ? 40 : 330))));
      await Promise.race([Promise.all(moves), stopped]);
      if (cut) return;
      stopGo = null; busy = false;
      await settle();
    };

    S.$(host, '[data-bh="sample"]').addEventListener('click', () => { backToBlocks(); armed = true; byHand = false; go(SAMPLE, false); });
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
