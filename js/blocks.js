/* Home · trial entrance (?entrance=blocks): a clubhouse built from wooden blocks with coloured acrylic windows,
   in the manner of the classic window blocks (style reference only; nothing from a found image is used).
   On a first visit the blocks drop in one by one; when the last one lands, a light comes on behind the house and
   its six windows glow, one per challenge, casting coloured light on the floor. Visitors can knock it down and
   rebuild it a block at a time. The picture is decoration (aria-hidden); the buttons and the index below carry
   everything for screen readers. Motion off: it is simply built, and knocking down / placing happen instantly. */
(function (S) {
  'use strict';
  const D = [11, -8], N = 14; // the depth of every block (up and to the right), drawn as stacked slices
  const ring = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0z`;
  // the six windows, one per challenge: [challenge, x, y, r, acrylic colour]
  const WIN = [['01', 144, 266, 13, '#EF322D'], ['02', 144, 310, 13, '#76E2CD'], ['03', 456, 266, 13, '#EE7C2D'],
    ['04', 456, 310, 13, '#76CEE1'], ['05', 300, 186, 17, '#F6B93B'], ['06', 300, 82, 12, '#9B5DE5']];
  const w = (id) => WIN.find((x) => x[0] === id);
  const holes = (...ids) => ids.map((id) => { const [, x, y, r] = w(id); return ring(x, y, r); }).join('');
  // bottom up, in the order they are placed. v: grain runs up the block
  const BLOCKS = [
    { d: 'M96 360h408v20H96z' },
    { d: 'M118 360V256a26 26 0 0 1 52 0V360z' + holes('01', '02'), v: 1, win: ['01', '02'] },
    { d: 'M170 296h76v64h-76z' },
    { d: 'M246 360V296H354V360H326V338a26 26 0 0 0-52 0V360z', door: 1 },
    { d: 'M354 296h76v64h-76z' },
    { d: 'M430 360V256a26 26 0 0 1 52 0V360z' + holes('03', '04'), v: 1, win: ['03', '04'] },
    { d: 'M170 278h260v18H170z' },
    { d: 'M200 278V220H400V278H370a70 34 0 0 0-140 0z' },
    { d: 'M206 220L284 148H316L394 220z' + holes('05'), win: ['05'] },
    { d: 'M288 148V106H312V148z', v: 1 },
    { d: 'M246 106a20 20 0 0 1 4-36a24 24 0 0 1 34-18a26 26 0 0 1 44 4a22 22 0 0 1 22 30a18 18 0 0 1-6 20z' + holes('06'), win: ['06'] }
  ];

  const blockSVG = (b, i) => {
    const id = `bh-s${i}`;
    const slices = Array.from({ length: N }, (_, k) => {
      const t = 1 - k / N; // deepest first
      const shade = Math.round(92 + 34 * (1 - t)); // end grain: darker toward the back
      return `<use href="#${id}" x="${(D[0] * t).toFixed(1)}" y="${(D[1] * t).toFixed(1)}" fill="rgb(${shade + 52},${shade + 14},${Math.round(shade * .55)})"/>`;
    }).join('');
    const acrylic = (b.win || []).map((cid) => {
      const [, x, y, r, c] = w(cid);
      return `<a class="bh-win" href="#/${cid}" tabindex="-1" style="--c:${c}" transform="translate(${D[0] / 2} ${D[1] / 2})">
        <circle cx="${x}" cy="${y}" r="${r + 1}" fill="#1A0F06"/><circle cx="${x}" cy="${y}" r="${r + 1}" class="bh-wglow" fill="url(#bh-wg)"/><circle cx="${x}" cy="${y}" r="${r + 1}" class="bh-acr"/>
        <path d="M${x - r * .62} ${y - r * .2}a${r * .66} ${r * .66} 0 0 1 ${r * .5} ${-r * .48}" class="bh-glint"/></a>`;
    }).join('');
    return `<g class="bh-blk" style="--i:${i}"><defs><path id="${id}" d="${b.d}" fill-rule="evenodd"/></defs>
      ${slices}${acrylic}
      <use href="#${id}" fill="url(#bh-grain${b.v ? 'v' : ''})"/>
      <use href="#${id}" fill="#4A2A0C" opacity="${[.04, .12, 0, .08, .02, .1, .06, 0, .09, .05, .03][i]}"/>
      <use href="#${id}" fill="url(#bh-light)"/>
      <use href="#${id}" fill="none" stroke="rgba(70,40,10,.55)" stroke-width="1"/></g>`;
  };

  const sceneSVG = () => `
    <svg class="bh-svg" viewBox="40 30 520 390" aria-hidden="true" focusable="false">
      <defs>
        <pattern id="bh-grain" patternUnits="userSpaceOnUse" width="340" height="340" patternTransform="translate(17 9)"><image href="img/maple.jpg?v=2" width="340" height="340"/></pattern>
        <pattern id="bh-grainv" patternUnits="userSpaceOnUse" width="340" height="340" patternTransform="rotate(90) translate(40 0)"><image href="img/maple.jpg?v=2" width="340" height="340"/></pattern>
        <linearGradient id="bh-light" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF4DC" stop-opacity=".22"/><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#2A1404" stop-opacity=".28"/></linearGradient>
        <radialGradient id="bh-lamp" cx="50%" cy="55%" r="50%"><stop offset="0" stop-color="#FFF1CC"/><stop offset=".45" stop-color="#FFC978" stop-opacity=".85"/><stop offset="1" stop-color="#FF9A3C" stop-opacity="0"/></radialGradient>
        <radialGradient id="bh-wg" cx="45%" cy="45%" r="60%"><stop offset="0" stop-color="#FFFBEF"/><stop offset=".55" stop-color="#FFE3A8"/><stop offset="1" stop-color="#E9A24E"/></radialGradient>
        <radialGradient id="bh-spot" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#2A1C10"/><stop offset=".5" stop-color="#140D08"/><stop offset="1" stop-color="#080808"/></radialGradient>
        <linearGradient id="bh-floorfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#080808" stop-opacity=".2"/><stop offset="1" stop-color="#080808" stop-opacity=".9"/></linearGradient>
        <filter id="bh-blur" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="7"/></filter>
        <linearGradient id="bh-fm" x1="0" x2="1"><stop offset="0" stop-color="#000"/><stop offset=".25" stop-color="#fff"/><stop offset=".75" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="bh-floormask" maskUnits="userSpaceOnUse" x="40" y="360" width="520" height="60"><rect x="40" y="360" width="520" height="60" fill="url(#bh-fm)"/></mask>
      </defs>
      <rect x="40" y="30" width="520" height="390" fill="url(#bh-spot)"/>
      <g mask="url(#bh-floormask)"><rect x="40" y="364" width="520" height="56" fill="url(#bh-grain)" opacity=".5"/><rect x="40" y="364" width="520" height="56" fill="url(#bh-floorfade)"/>
        <path d="M40 384h520M40 403h520" stroke="#080808" stroke-opacity=".5" stroke-width="1.2"/></g>
      <ellipse cx="306" cy="381" rx="214" ry="7" fill="#000" opacity=".55" filter="url(#bh-blur)"/>
      <ellipse class="bh-lamp" cx="300" cy="250" rx="125" ry="135" fill="url(#bh-lamp)"/>
      <g class="bh-pools">${WIN.map(([, x, , , c]) => `<ellipse cx="${(x + (x - 300) * .12).toFixed(0)}" cy="394" rx="30" ry="7" fill="${c}" filter="url(#bh-blur)"/>`).join('')}<ellipse cx="300" cy="392" rx="30" ry="8" fill="#FFC978" filter="url(#bh-blur)"/></g>
      <g class="bh-ghost"><path d="" fill="none" stroke="#FFFFFF" stroke-opacity=".7" stroke-width="1.4" stroke-dasharray="4 4"/></g>
      ${BLOCKS.map(blockSVG).join('')}
    </svg>`;

  S.blockHouse = function (host) {
    host.innerHTML = `
      <div class="bh-stage">${sceneSVG()}</div>
      <div class="bh-controls">
        <button type="button" class="bh-btn" data-bh="knock">Knock it down</button>
        <button type="button" class="bh-btn" data-bh="place" hidden>Place the next block</button>
        <button type="button" class="bh-btn bh-quiet" data-bh="auto" hidden>Build it for me</button>
        <span class="bh-count" aria-hidden="true"></span>
      </div>`;
    const svg = S.$(host, '.bh-svg'), blks = S.$$(host, '.bh-blk'), ghost = S.$(host, '.bh-ghost path');
    const knock = S.$(host, '[data-bh="knock"]'), place = S.$(host, '[data-bh="place"]'), auto = S.$(host, '[data-bh="auto"]'), count = S.$(host, '.bh-count');
    const still = () => S.reducedMotion();
    let n = 0, timer = 0;

    const show = () => {
      const done = n === BLOCKS.length;
      svg.classList.toggle('lit', done);
      ghost.setAttribute('d', done ? '' : BLOCKS[n].d);
      knock.hidden = n === 0; place.hidden = done; auto.hidden = done || !!timer;
      count.textContent = done ? '' : `${n} of ${BLOCKS.length} blocks`;
    };
    const drop = (i, animate) => {
      const b = blks[i];
      b.classList.remove('fall');
      b.classList.toggle('drop', !!animate);
      b.classList.add('on');
    };
    const next = (animate) => {
      if (n >= BLOCKS.length) return;
      drop(n++, animate); show();
      if (n === BLOCKS.length) S.announce('The clubhouse is built. Its six windows light up, one for each challenge below.');
    };
    const build = () => {
      clearInterval(timer);
      if (still()) { while (n < BLOCKS.length) next(false); return; }
      timer = setInterval(() => { next(true); if (n === BLOCKS.length) { clearInterval(timer); timer = 0; show(); } }, 260);
      show();
    };

    knock.addEventListener('click', () => {
      clearInterval(timer); timer = 0;
      blks.forEach((b, i) => {
        if (!b.classList.contains('on')) return;
        const side = (i % 2 ? 1 : -1) * (i > 5 ? 1 : -1);
        b.style.setProperty('--fx', `${side * (40 + (i * 37) % 120)}px`);
        b.style.setProperty('--fy', `${20 + (10 - i) * 2}px`);
        b.style.setProperty('--fr', `${side * (25 + (i * 53) % 70)}deg`);
        b.style.setProperty('--fd', `${(BLOCKS.length - i) * 35}ms`);
        b.classList.remove('on', 'drop');
        b.classList.toggle('fall', !still());
      });
      n = 0; show();
      S.announce('Knocked down. Place the blocks one at a time, or build it for me.');
      place.focus();
    });
    place.addEventListener('click', () => { clearInterval(timer); timer = 0; next(!still()); if (n === BLOCKS.length) knock.focus(); });
    auto.addEventListener('click', () => { build(); knock.focus(); });
    svg.addEventListener('click', (e) => { if (!e.target.closest('.bh-win') && n < BLOCKS.length && !timer) { next(!still()); } });

    // first visit this session: watch it go up. After that (or with motion off): already built.
    let seen = false;
    try { seen = sessionStorage.getItem('sandbox.blocksSeen') === '1'; sessionStorage.setItem('sandbox.blocksSeen', '1'); } catch (e) { seen = true; }
    if (seen || still()) { while (n < BLOCKS.length) next(false); } else { show(); setTimeout(build, 500); }
  };
})(window.Sandbox);
