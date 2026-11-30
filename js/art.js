/* Original SVG illustrations standing in for the spec's visual references.
   Each is labeled for assistive technology with what it depicts. */
(function (S) {
  'use strict';
  let uid = 0;
  const svg = (label, vb, inner, cls) =>
    `<svg class="art ${cls || ''}" viewBox="${vb}" role="img" aria-label="${S.esc(label)}" xmlns="http://www.w3.org/2000/svg" focusable="false">${inner}</svg>`;

  /* A wooden side-view chair facing right; mirror to face left. */
  function chair(x, y, s, faceLeft, wood) {
    const t = `translate(${x} ${y}) scale(${faceLeft ? -s : s} ${s})`;
    return `<g transform="${t}" fill="${wood}">
      <rect x="0" y="0" width="7" height="112" rx="2"/>
      <rect x="0" y="12" width="7" height="6" />
      <rect x="2" y="16" width="3" height="44" opacity=".55"/>
      <rect x="-2" y="0" width="11" height="6" rx="2"/>
      <rect x="0" y="58" width="62" height="8" rx="2"/>
      <rect x="54" y="62" width="7" height="50" rx="2"/>
      <rect x="6" y="88" width="50" height="3" opacity=".6"/>
    </g>`;
  }

  // drawing conventions shared by the patent figures
  const CL = 'fill="none" stroke="currentColor" stroke-width=".8" stroke-dasharray="14 3 2 3" opacity=".55"';
  const THIN = 'fill="none" stroke="currentColor" stroke-width=".7" opacity=".6"';
  const hatch = (id) => `<defs><pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v6" stroke="currentColor" stroke-width=".9" opacity=".7"/></pattern></defs>`;
  const tick = (x, y) => `<path d="M${x - 4} ${y + 4}l8 -8" stroke="currentColor" stroke-width="1.4"/>`;
  const label = (x, y, t) => `<text x="${x}" y="${y}" font-family="ui-monospace, Menlo, monospace" font-size="11" letter-spacing="1" fill="currentColor" text-anchor="middle">${t}</text>`;
  const dimH = (y, x1, x2, t) => `<g fill="none"><path d="M${x1} ${y}H${(x1 + x2) / 2 - 10}M${(x1 + x2) / 2 + 10} ${y}H${x2}" stroke="currentColor" stroke-width=".9"/>${tick(x1, y)}${tick(x2, y)}</g>${label((x1 + x2) / 2, y + 4, t)}`;
  const dimV = (x, y1, y2, t) => `<g fill="none"><path d="M${x} ${y1}V${(y1 + y2) / 2 - 10}M${x} ${(y1 + y2) / 2 + 10}V${y2}" stroke="currentColor" stroke-width=".9"/>${tick(x, y1)}${tick(x, y2)}</g>${label(x, (y1 + y2) / 2 + 4, t)}`;
  const callout = (x, y, cx, cy, t) => `<path d="M${x} ${y}Q${(x + cx) / 2 + 8} ${(y + cy) / 2 - 8} ${cx} ${cy}" fill="none" stroke="currentColor" stroke-width=".9"/><text x="${cx + (cx < x ? -4 : 4)}" y="${cy + 5}" font-family="Sandbox Circular, Avenir Next, Segoe UI, sans-serif" font-size="15" font-style="italic" font-weight="700" fill="currentColor" text-anchor="${cx < x ? 'end' : 'start'}">${t}</text>`;

  S.art = {
    room(light) {
      const warm = light === 'warm';
      const id = 'r' + (++uid);
      const c = warm
        ? { wall: '#E8D2A6', floor: '#B98F5C', win: '#FFF4D6', beam: '#FFE29A', shade: '#6E4A26' }
        : { wall: '#9FB1C6', floor: '#6C7F96', win: '#EAF4FF', beam: '#D5E6FA', shade: '#2C3A4B' };
      return svg(`Illustration: a solitary empty wooden chair in a minimal room, lit by ${warm ? 'warm golden sunlight' : 'cold blue light'}`,
        '0 0 400 280', `
        <defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.beam}" stop-opacity=".85"/><stop offset="1" stop-color="${c.beam}" stop-opacity="0"/></linearGradient></defs>
        <rect width="400" height="280" fill="${c.wall}"/>
        <rect y="196" width="400" height="84" fill="${c.floor}"/>
        <rect x="56" y="44" width="70" height="98" fill="${c.win}"/>
        <path d="M91 44v98M56 93h70" stroke="${c.wall}" stroke-width="4"/>
        <polygon points="56,142 126,142 300,250 150,262" fill="url(#${id})"/>
        <ellipse cx="236" cy="246" rx="58" ry="7" fill="${c.shade}" opacity=".35"/>
        ${chair(196, 134, 1, false, '#5A3B22')}`);
    },
    chairs(facing) {
      const toward = facing === 'toward';
      return svg(`Illustration: two empty chairs ${toward ? 'facing each other' : 'facing away from each other'}`,
        '0 0 400 280', `
        <rect width="400" height="280" fill="#E9E4DC"/>
        <rect y="198" width="400" height="82" fill="#CFC6B8"/>
        <ellipse cx="200" cy="248" rx="150" ry="8" fill="#000" opacity=".12"/>
        ${toward ? chair(96, 136, 1, false, '#5A3B22') + chair(304, 136, 1, true, '#5A3B22')
                 : chair(160, 136, 1, true, '#5A3B22') + chair(240, 136, 1, false, '#5A3B22')}`);
    },
    key() {
      const id = 'k' + (++uid);
      return svg('Illustration: an antique brass key on black velvet in a museum display', '0 0 320 240', `
        <defs><radialGradient id="${id}" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#2A2426"/><stop offset="1" stop-color="#0B0A0B"/></radialGradient></defs>
        <rect width="320" height="240" fill="url(#${id})"/>
        <g transform="rotate(-14 160 120)" fill="none" stroke="#C9A45C" stroke-width="7" stroke-linecap="round">
          <circle cx="92" cy="120" r="26"/><circle cx="92" cy="120" r="11" stroke-width="4"/>
          <path d="M118 120h116"/>
          <path d="M212 120v22h10v-12h10v18" stroke-width="6" stroke-linejoin="round"/>
          <path d="M130 112h12M130 128h12" stroke-width="4"/>
        </g>
        <rect x="128" y="204" width="64" height="14" fill="#EDE6D6" opacity=".9"/>
        <path d="M136 211h48" stroke="#0B0A0B" stroke-width="2" opacity=".5"/>`);
    },
    bottle() {
      const id = 'b' + (++uid);
      return svg('Illustration: an antique empty glass perfume bottle catching iridescent light', '0 0 320 240', `
        <defs>
          <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#9FD8E8" stop-opacity=".55"/><stop offset=".5" stop-color="#E7B6E0" stop-opacity=".35"/><stop offset="1" stop-color="#F3E3A2" stop-opacity=".5"/>
          </linearGradient>
        </defs>
        <rect width="320" height="240" fill="#0B0A0B"/>
        <path d="M120 96c-18 10-26 34-26 56 0 34 30 52 66 52s66-18 66-52c0-22-8-46-26-56z" fill="url(#${id})" stroke="#EDE6D6" stroke-opacity=".7" stroke-width="2"/>
        <rect x="142" y="72" width="36" height="26" rx="4" fill="none" stroke="#EDE6D6" stroke-opacity=".7" stroke-width="2"/>
        <path d="M148 72c0-22 24-22 24 0" fill="none" stroke="#C9A45C" stroke-width="5"/>
        <circle cx="160" cy="44" r="16" fill="none" stroke="#C9A45C" stroke-width="5"/>
        <path d="M118 128c4-12 12-20 22-24" stroke="#fff" stroke-opacity=".7" stroke-width="4" fill="none" stroke-linecap="round"/>
        <ellipse cx="160" cy="214" rx="74" ry="6" fill="#C9A45C" opacity=".18"/>`);
    },
    telephone() {
      return svg('Illustration: a vintage telephone receiver floating above a museum pedestal', '0 0 320 240', `
        <rect width="320" height="240" fill="#0B0A0B"/>
        <g transform="rotate(172 160 72)">
          <path d="M92 70c0-20 18-30 34-26l8 26c-10 4-12 10-12 14h76c0-4-2-10-12-14l8-26c16-4 34 6 34 26 0 14-10 26-24 26H116c-14 0-24-12-24-26z" fill="#1B1718" stroke="#C9A45C" stroke-width="4" stroke-linejoin="round"/>
          <path d="M104 66h18M198 66h18" stroke="#C9A45C" stroke-width="3" stroke-linecap="round"/>
        </g>
        <ellipse cx="160" cy="146" rx="46" ry="5" fill="#C9A45C" opacity=".25"/>
        <rect x="114" y="156" width="92" height="84" fill="#1E1A1B" stroke="#EDE6D6" stroke-opacity=".35"/>
        <rect x="104" y="150" width="112" height="10" fill="#EDE6D6" opacity=".85"/>`);
    },
    /* 05's shop objects as patent drawings: white line work in currentColor (so they print in ink),
       a hatched section, a centre line, a dimension with architect's ticks and numbered callouts, as in a patent. */
    keyPlan() {
      const h = 'h' + (++uid);
      return svg('Technical drawing: an antique key, with a dimension line and labelled parts', '0 0 320 240', `
        ${hatch(h)}
        <g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="82" cy="124" r="30"/><circle cx="82" cy="124" r="13"/>
          <path d="M112 118h128v12M112 130h102"/>
          <path d="M120 112v24M128 112v24" stroke-width="1"/>
          <path d="M214 130v30h8v-8h8v8h10v-30"/>
        </g>
        <path d="M214 130h26v30h-10v-8h-8v8h-8z" fill="url(#${h})"/>
        <path d="M40 124h220" ${CL}/>
        <path d="M82 84v-30M236 112V54" ${THIN}/>
        ${dimH(52, 82, 236, 'L')}
        ${callout(66, 102, 40, 190, '10')}${callout(226, 152, 266, 196, '12')}`);
    },
    bottlePlan() {
      const h = 'h' + (++uid);
      return svg('Technical drawing: a glass perfume bottle in half section, with a dimension line and labelled parts', '0 0 320 240', `
        ${hatch(h)}
        <path d="M160 100h34c16 10 24 32 24 52 0 32-26 50-58 50z" fill="url(#${h})" opacity=".8"/>
        <g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M126 100c-16 10-24 32-24 52 0 32 26 50 58 50s58-18 58-50c0-20-8-42-24-52z"/>
          <path d="M146 100V78h28v22"/>
          <path d="M150 78c0-18 20-18 20 0"/>
          <circle cx="160" cy="44" r="14"/><circle cx="160" cy="44" r="6"/>
          <path d="M118 140c3-12 9-20 18-25" stroke-width="1"/>
        </g>
        <path d="M160 18v196" ${CL}/>
        <path d="M232 30h18M232 202h18" ${THIN}/>
        ${dimV(244, 30, 202, 'H')}
        ${callout(150, 40, 96, 34, '20')}${callout(120, 168, 70, 196, '22')}`);
    },
    telephonePlan() {
      const h = 'h' + (++uid);
      let coil = '';
      for (let i = 0; i < 9; i++) coil += `<ellipse cx="${160 + Math.sin(i * .6) * 6}" cy="${112 + i * 9}" rx="11" ry="5"/>`;
      return svg('Technical drawing: a telephone receiver with a coiled cord, with a dimension line and labelled parts', '0 0 320 240', `
        ${hatch(h)}
        <g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
          <g transform="translate(0 148) scale(1 -1)">
          <path d="M84 74c0-20 18-30 34-26l8 26c-10 4-12 10-12 14h92c0-4-2-10-12-14l8-26c16-4 34 6 34 26 0 14-10 26-24 26H108c-14 0-24-12-24-26z"/>
          <path d="M96 70h18M206 70h18" stroke-width="1"/>
          </g>
          <g stroke-width="1.2">${coil}</g>
          <path d="M160 74v34M160 186v20h-40"/>
        </g>
        <path d="M98 100a13 9 0 0 1 24 0zM198 100a13 9 0 0 1 24 0z" fill="url(#${h})"/>
        <path d="M160 26v100" ${CL}/>
        <path d="M84 74V30M236 74V30" ${THIN}/>
        ${dimH(36, 84, 236, 'W')}
        ${callout(108, 54, 56, 128, '30')}${callout(172, 150, 248, 176, '32')}`);
    },
    /* 06's three peculiar worlds as shadow-puppet shows inside a cardboard box: a paper screen lit from
       behind, black card puppets on sticks, with holes punched where the light should come through.
       Each picture carries its own defs (ids made unique) so it also works on the printable page. */
    classroom() {
      const k = shadowKit();
      return k.stage('Illustration of a shadow-puppet show inside a cardboard box: a small child with two puffs of hair stands on a stack of books with a clipboard and asks a question, while a bearded young man with a fade sits in the interview chair holding out his papers; under a sign that says Interviews, a woman in a hijab with an apple and a bearded man in a turban with a briefcase wait their turn', `
        <path d="M70 24v6M152 24v6" stroke="${SIL}" stroke-width="1.6"/><path d="M60 28h104v22h-104z"/>
        ${k.fig(60, 226, 0.6, 1, { hair: 'turban', beard: true, arms: [[2, 42, 4, 72]], extra: `<path d="M-8 72h26v20h-26z"/><path d="M0 72v-5h10v5" fill="none" stroke="${SIL}" stroke-width="2.6"/>` })}
        ${k.fig(112, 226, 0.6, 1, { hair: 'hijab', dress: true, earring: false, arms: [[16, 38, 32, 32]], extra: '<circle cx="38" cy="27" r="6.5"/><path d="M38 21q1-5 4-6" stroke="#120806" stroke-width="1.6"/><path d="M39 19q5-3 8 0q-4 3-8 0z"/>' })}
        ${k.fig(186, 226, 0.66, 1, { sit: true, hair: 'fade', beard: true, arms: [[18, 36, 38, 30]], extra: '<path d="M36 12l14-2 4 24-14 2z"/>', holes: '<path d="M40 16l8-1M40.6 21l8-1M41.2 26l6-.8" stroke="#000" stroke-width="1"/>' })}
        <path d="M280 208h46v18h-46zM284 196h40v12h-40zM278 186h44v10h-44z"/>
        ${k.fig(302, 186, 0.6, -1, { child: true, hair: 'puffs', rod: false, arms: [[14, 20, 26, 12], [12, 26, 24, 26]], extra: `<path d="M24 -8l14 3-4 26-14-3z"/><path d="M24 26l9-12" stroke="${SIL}" stroke-width="2.4" stroke-linecap="round"/>`, holes: '<path d="M27 -2l8 1.6M26.4 3l8 1.6M25.8 8l6 1.2" stroke="#000" stroke-width="1"/>' })}
        <path transform="translate(-30 -4)" d="M300 50q0-14-14-14h-50q-14 0-14 14v14q0 14 14 14h38l18 16-6-16h0q14 0 14-14z"/>`,
        '',
        `<text x="112" y="43.5" text-anchor="middle" font-family="Sandbox Circular, CircularXX, Avenir Next, Segoe UI, sans-serif" font-weight="800" font-size="12" letter-spacing="1.4">INTERVIEWS</text>
        <g transform="translate(-30 -4)"><path d="M250 50q0-11 11-11t11 10q0 6-7 10q-4 2-4 8" fill="none" stroke="#000" stroke-width="4.6" stroke-linecap="round"/><circle cx="261" cy="74" r="3"/></g><path d="M284 216h38v1.4h-38zM288 201h32v1.4h-32zM282 190h36v1.4h-36z"/>`);
    },
    restaurant() {
      const k = shadowKit();
      const bubble = (x, y, w, tail) => `<path d="M${x - w} ${y - 14}q0-12 12-12h${2 * w - 24}q12 0 12 12v12q0 12-12 12h${tail > 0 ? -(w - 18) : -(w + 2)}l${-8 * tail} 13 1-13h${tail > 0 ? -(w - 3) : -(w - 17)}q-12 0-12-12z"/>`;
      return k.stage('Illustration of a shadow-puppet show inside a cardboard box: under a hanging lamp, a woman with a crown of curls and hoop earrings and a woman with long straight hair face each other across a small table; instead of steam, speech bubbles rise from their plates, one with three dots punched through it', `
        <path d="M200 24v28" stroke="${SIL}" stroke-width="2"/><path d="M184 66l6-14h20l6 14z"/>
        ${k.fig(136, 226, 0.68, 1, { sit: true, hair: 'curls', earring: true, arms: [[16, 32, 34, 40]] })}
        ${k.fig(264, 226, 0.68, -1, { sit: true, hair: 'long', earring: true, arms: [[16, 32, 34, 40]] })}
        <path d="M152 164h96v5h-96z"/><path d="M154 168h92v18${'q-3 4-6.6 0t-6.6 0'.repeat(7)}z"/><path d="M197 184h6v38h-6zM182 222h36v4h-36z"/>
        <ellipse cx="178" cy="162" rx="13" ry="2.6"/><ellipse cx="222" cy="162" rx="13" ry="2.6"/>
        ${bubble(176, 118, 22, 1)}${bubble(226, 90, 26, -1)}
        <path d="M180 161V132M222 161V104" stroke="${SIL}" stroke-width="1.6"/>`,
        '', '<path d="M162 108h26v3h-26zM162 116h18v3h-18z"/><circle cx="215" cy="88" r="3.4"/><circle cx="226" cy="88" r="3.4"/><circle cx="237" cy="88" r="3.4"/>',
        `<path d="M188 66h24l-4 5h-16z" fill="#FFF3D6"/>`);
    },
    birthday() {
      const k = shadowKit();
      const gift = (x, y, w, h) => `<path d="M${x} ${y}h${w}v${h}h${-w}z"/><path d="M${x + w / 2} ${y}q-10-12-12-2q4 4 12 2q10-12 12-2q-4 4-12 2z"/>`;
      const u = (x) => ((x - 34) % 166) / 166, by = (x) => 30 + 72 * u(x) * (1 - u(x));
      const xs = [52, 84, 116, 148, 180, 212, 244, 276, 308, 340];
      return k.stage('Illustration of a shadow-puppet show inside a cardboard box: under bunting, a curly-haired child in a party hat, beside a cake with lit candles, holds out a present to a stooped old man with a long beard and a walking stick, while a woman in a sari, its end draped over her shoulder, already holds one', `
        <path d="M34 30q83 36 166 0q83 36 166 0" fill="none" stroke="${SIL}" stroke-width="1.6"/>${xs.map((x) => `<path d="M${x - 11} ${by(x).toFixed(1)}h22l-11 20z"/>`).join('')}
        <path d="M50 184h64v4h-64zM56 188h4v38h-4zM104 188h4v38h-4z"/>
        <path d="M64 162h36v22h-36zM70 146h24v16h-24z"/><path d="M75 146v-12M82 146v-14M89 146v-12" stroke="${SIL}" stroke-width="3"/>
        ${k.fig(150, 226, 0.7, 1, { child: true, hair: 'party', arms: [[14, 20, 30, 16], [16, 24, 32, 20]], extra: gift(28, -4, 28, 24) })}
        ${k.fig(246, 226, 0.62, -1, { beard: 'long', hunch: true, arms: [[16, 34, 32, 30], [-8, 40, -14, 66]], extra: `<path d="M-15 66L-6 196" stroke="${SIL}" stroke-width="4" stroke-linecap="round"/><path d="M-15 66q-2-8 7-9" fill="none" stroke="${SIL}" stroke-width="4" stroke-linecap="round"/>` })}
        ${k.fig(326, 226, 0.62, -1, { hair: 'bun', dress: true, sari: true, earring: true, arms: [[8, 40, 18, 56]], extra: gift(10, 46, 26, 22) })}`,
        '', `${xs.map((x) => `<circle cx="${x}" cy="${(by(x) + 7).toFixed(1)}" r="2.2"/>`).join('')}${[70, 76, 82, 88, 94].map((x) => `<circle cx="${x}" cy="174" r="1.6"/>`).join('')}<path d="M74 152h16v2h-16z"/>`,
        '<path d="M75 134c-3-5 0-8 0-10 0 2 3 5 0 10zM82 132c-3-5 0-8 0-10 0 2 3 5 0 10zM89 134c-3-5 0-8 0-10 0 2 3 5 0 10z" fill="#FFF6DF"/>');
    },
    /* the rule broken: AI strategy no longer comes from the top. A short puppet show (see playTownhall below):
       the AI Lead walks in and steps up on a crate; a woman raises her hand with a question; the Lead cups her ear
       and takes notes; the org-chart pyramid on the wall cracks and swings crooked; the Lead steps down to stand
       with everyone; a child raises a hand too. Drawn at rest as the show's last frame. */
    townhall() {
      const k = shadowKit();
      const at = TH.at(TH.END);
      const box = (x, y) => `<path d="M${x} ${y}h20v12h-20z"/>`;
      const pyr = 'translate(98 32) scale(1.15)';
      const arm = (name, [sx, sy], [ex, ey], [hx, hy], c) => `<g data-arm="${name}" transform="${at.arms[name]}"><path d="M${sx} ${sy}L${ex} ${ey}" fill="none" stroke="${SIL}" stroke-width="${c ? 7.5 : 9}" stroke-linecap="round"/><path d="M${ex} ${ey}L${hx} ${hy}" fill="none" stroke="${SIL}" stroke-width="${c ? 6.2 : 7.2}" stroke-linecap="round"/><ellipse cx="${hx}" cy="${hy}" rx="${c ? 4.4 : 5.2}" ry="${c ? 3.8 : 4.4}"/></g>`;
      return k.stage('A shadow-puppet show inside a cardboard box, at a town hall. At the end of the show, the AI Lead, a woman in a tall head wrap, has stepped down from her crate to stand with everyone, cupping a hand to her ear and holding a notepad as she listens; facing her, a woman with locs raises her hand to ask a question, beside a child with two puffs of hair, also raising a hand, and an older man with a long beard and glasses sitting in a chair; on the wall behind them, a pyramid-shaped org chart hangs crooked from one nail, cracked down its middle', `
        <circle cx="98" cy="30" r="2.4"/>
        <g data-pup="pyr" transform="${at.pyr}"><g transform="${pyr}">${box(-10, 0)}${box(-34, 26)}${box(14, 26)}${box(-52, 52)}${box(-10, 52)}${box(32, 52)}
          <path d="M0 -3v3M0 12v7M-24 19h48M-24 19v7M24 19v7M-24 38v7M24 38v7M-42 45h84M-42 45v7M42 45v7M0 45v7" fill="none" stroke="${SIL}" stroke-width="1.6"/></g></g>
        <path d="M268 24v6M332 24v6" stroke="${SIL}" stroke-width="1.6"/><path d="M252 28h96v18h-96z"/>
        ${k.fig(66, 226, 0.56, 1, { sit: true, beard: 'long', glasses: true, arms: [[16, 34, 30, 44]] })}
        ${k.fig(122, 226, 0.58, 1, { child: true, hair: 'puffs', arms: [[12, 26, 20, 40]], extra: arm('kid', [4, 12], [16, 0], [28, -16], true) })}
        ${k.fig(168, 226, 0.58, 1, { hair: 'locs', dress: true, earring: true, arms: [[-2, 40, 0, 66]], extra: arm('woman', [4, 12], [16, -16], [22, -56]) })}
        <path data-pup="bubble" transform="${at.bubble}" d="M172 40q0-14 14-14h50q14 0 14 14v14q0 14-14 14h-38l-18 16 6-16h0q-14 0-14-14z"/>
        <path d="M262 212h76v14h-76z"/>
        ${k.fig(300, 212, 0.56, -1, { pup: 'lead', pupT: at.lead, hair: 'gele', dress: true, earring: true, arms: [[14, 30, 26, 40]], extra: arm('lead', [-2, 12], [-24, 4], [-22, -24]) + '<path d="M24 28l13-2 3 18-13 2z"/>', holes: [0, 1, 2].map((i) => `<path data-op="s${i}" opacity="${at.op['s' + i]}" d="M${27 + i * .6} ${32 + i * 5}l${i === 2 ? 6 : 8} ${i === 2 ? -.9 : -1.2}" stroke="#000" stroke-width="1"/>`).join('') })}`,
        '',
        `<g data-pup="pyr" transform="${at.pyr}"><g transform="${pyr}"><path data-op="crack" opacity="${at.op.crack}" d="M-1 -2L2 8L-2 16L3 26L-1 36L3 46L-1 56L2 66" fill="none" stroke="#000" stroke-width="2.6" stroke-linejoin="round"/></g></g>
        <text x="300" y="41" text-anchor="middle" font-family="Sandbox Circular, CircularXX, Avenir Next, Segoe UI, sans-serif" font-weight="800" font-size="11" letter-spacing="1.4">TOWN HALL</text>
        <text data-pup="bubble" transform="${at.bubble}" x="211" y="58" text-anchor="middle" font-family="Sandbox Circular, CircularXX, Avenir Next, Segoe UI, sans-serif" font-weight="800" font-size="30">?</text>
        <path d="M264 219h72v1.4h-72z"/>`);
    }
  };

  /* The town hall puppet show: keyframes in seconds, eased between keys. at(t) gives every moving part's
     transform or opacity at time t; the picture is drawn at TH.END, and playTownhall() runs it from 0. */
  const TH = (() => {
    const L = {
      lead: { x: [[0, 150], [.6, 150], [3.2, 0], [9.8, 0], [10.8, -52]], y: [[0, 14], [3.4, 14], [3.6, -4], [3.8, 0], [9.8, 0], [10, -4], [10.3, 14]],
        r: [[0, 0], [6.4, 0], [6.9, -5], [9.4, -5], [9.7, 0]], rc: [300, 212], bob: [[.6, 3.2], [10.3, 10.8]] },
      pyr: { r: [[0, 0], [8.6, 0], [9, -14], [9.3, -6], [9.6, -10.5], [9.9, -8.4], [10.2, -9.2]], rc: [98, 30], shake: [8, 8.5] },
      bubble: { s: [[0, 0], [4.9, 0], [5.3, 1.08], [5.45, 1]], sc: [180, 84] }
    };
    const ARMS = { woman: [[0, 160], [4.4, 160], [5, 0]], lead: [[0, -146], [5.8, -146], [6.5, 0]], kid: [[0, 150], [11, 150], [11.6, 0]] };
    const SHOULDER = { woman: [4, 12], lead: [-2, 12], kid: [4, 12] };
    const OP = { crack: [[0, 0], [8.45, 0], [8.5, 1]], s0: [[0, 0], [7, 0], [7.15, 1]], s1: [[0, 0], [7.5, 0], [7.65, 1]], s2: [[0, 0], [8, 0], [8.15, 1]] };
    const END = 12.4, BEATS = [0, 3.2, 3.8, 5.45, 6.9, 8.2, 10.2, 10.8, 11.6, END];
    const ease = (u) => (u < .5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u));
    const val = (keys, t) => {
      if (!keys) return 0;
      if (t <= keys[0][0]) return keys[0][1];
      for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const [t0, a] = keys[i - 1], [t1, b] = keys[i]; return a + (b - a) * ease((t - t0) / (t1 - t0)); }
      return keys[keys.length - 1][1];
    };
    const f = (n) => +n.toFixed(2);
    const at = (t) => {
      const o = { arms: {}, op: {} };
      for (const [name, l] of Object.entries(L)) {
        let x = val(l.x, t), y = val(l.y, t), r = val(l.r, t);
        (l.bob || []).forEach(([a, b]) => { if (t > a && t < b) y -= Math.abs(Math.sin((t - a) * Math.PI * 2.6)) * 4; });
        if (l.shake && t > l.shake[0] && t < l.shake[1]) r += Math.sin(t * 60) * 1.2;
        let tr = `translate(${f(x)} ${f(y)})`;
        if (l.rc) tr += ` rotate(${f(r)} ${l.rc[0]} ${l.rc[1]})`;
        if (l.s) { const s = Math.max(.001, val(l.s, t)); tr += ` translate(${l.sc[0]} ${l.sc[1]}) scale(${f(s)}) translate(${-l.sc[0]} ${-l.sc[1]})`; }
        o[name] = tr;
      }
      for (const [name, keys] of Object.entries(ARMS)) o.arms[name] = `rotate(${f(val(keys, t))} ${SHOULDER[name][0]} ${SHOULDER[name][1]})`;
      for (const [name, keys] of Object.entries(OP)) o.op[name] = f(val(keys, t));
      return o;
    };
    return { at, END, BEATS };
  })();

  /* Play the town hall show inside one rendered picture. With reduced motion it steps through the beats instead
     of moving between them. Returns a promise that settles when the show ends. */
  S.art.playTownhall = (svgEl) => new Promise((resolve) => {
    const apply = (t) => {
      const o = TH.at(t);
      ['lead', 'pyr', 'bubble'].forEach((n) => svgEl.querySelectorAll(`[data-pup="${n}"]`).forEach((el) => el.setAttribute('transform', o[n])));
      Object.entries(o.arms).forEach(([n, v]) => svgEl.querySelectorAll(`[data-arm="${n}"]`).forEach((el) => el.setAttribute('transform', v)));
      Object.entries(o.op).forEach(([n, v]) => svgEl.querySelectorAll(`[data-op="${n}"]`).forEach((el) => el.setAttribute('opacity', v)));
    };
    if (S.reducedMotion && S.reducedMotion()) {
      let i = 0;
      const next = () => { apply(TH.BEATS[i]); i++; if (i < TH.BEATS.length) setTimeout(next, 1100); else resolve(); };
      next();
      return;
    }
    const start = performance.now();
    const tick = (now) => {
      const t = (now - start) / 1000;
      apply(Math.min(t, TH.END));
      if (t < TH.END) requestAnimationFrame(tick); else resolve();
    };
    requestAnimationFrame(tick);
  });

  /* shadow theatre for the 06 pictures: a cardboard box, a backlit paper screen, black card puppets on sticks.
     stage(label, shadows, near, holes, light): shadows are drawn in black and clipped to the screen; near is
     drawn soft (held close to the lamp); holes are punched through the card; light is drawn over everything */
  const SIL = '#120806';
  function shadowKit() {
    const id = `sh${++uid}`;
    const holesAll = [];
    const SX = 34, SY = 24, SW = 332, SH = 214;
    /* a puppet cut from black card in true-to-life profile: forehead, nose, lips and chin, with hair, headwear,
       beards and earrings as the silhouette, and their texture (curls, loc wraps, a beard's grain, a hairline)
       punched through so the light shows it. Local units: neck at 0, head above, feet at 200 (112 for a child,
       132 seated). (x, y) is where the feet meet the floor; s scales; dir 1 faces right, -1 left. */
    const fig = (x, y, s, dir, o) => {
      const c = !!o.child, feet = o.sit ? 132 : c ? 96 : 200;
      const oy = y - feet * s;
      const t = `translate(${x} ${oy.toFixed(1)}) scale(${(dir * s).toFixed(3)} ${s.toFixed(3)})`;
      const line = (d, w = 0.9) => `<path d="${d}" fill="none" stroke="#000" stroke-width="${w}" stroke-linecap="round"/>`;
      const head = c
        ? 'M-5 -4C-12 -8-16-18-14-28C-12-39-2-43 5-40C10-38 12-33 11.5-28L11.8-25C11.3-24 11.4-23 12-22L13.6-18.5C13.6-17.6 13-17.2 12.2-17.4C12.6-16.6 12.8-15.4 12.2-14.6L11.4-14.2C12.2-13.4 12.2-12.2 11.4-11.6C10.6-11 11-10 11-9C10.6-6.4 8.6-5 6-5C4-5 3-5.6 2.4-5.4L4 3H-6z'
        : 'M-6 -4C-12-8-16-18-14-28C-12-38-2-42 5-39C9-37 11-33 11-29L11.6-26.5C10.8-25.6 10.7-24.6 11.4-23.2L15-17.6C15.3-16.6 14.6-16 13.6-16.2C13-15.4 12.2-15.2 11.8-15.3C13-14.6 13.6-13.4 13.2-12.6L12-12.2C13-11.4 13.2-10.2 12.4-9.6C11.4-9.2 11.2-8.6 11.6-7.6C12-5.8 10.6-3.8 8-3.6C5-3.4 3.5-4.2 2.6-4L5 4H-7z';
      // an almond eye with a little flick, punched out
      let holes = o.eyes === false ? '' : `<path d="M4.2 -24.4Q7 -26.2 9.4 -24.5Q7.2 -23.1 4.8 -23.6z"/>${line('M4.4 -24.5L1.8 -25.9', 0.8)}`;
      let back = '', front = '', bh = '', bf = '';
      switch (o.hair) {
        case 'fade': // a short fade with a crisp line-up and a curly top
          back = `${[[-12, -30, 4], [-8, -37, 4.2], [-2, -40.5, 4.2], [4, -40, 3.8], [8.5, -36.5, 3]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}"/>`).join('')}`;
          holes += line('M9 -33Q4 -35.5 -1 -33L-2.5 -22') + line('M-6 -37.5a1.6 1.6 0 1 1 2 1.6M1 -39.5a1.6 1.6 0 1 1 2 1.6', 0.7);
          break;
        case 'curls': // a big crown of curls down to the shoulders
          back = [[-12, -30, 8], [-16, -20, 7.5], [-17, -9, 7], [-15, 2, 6.5], [-11, 10, 6], [-6, -38, 7], [2, -42, 6.5], [8.5, -38, 5], [-14, -38, 6], [-20, -28, 5.5], [-21, -14, 5.2], [-20, 4, 5], [-15, 15, 5], [-7, 14, 4.5], [5, -45, 4]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}"/>`).join('');
          holes += line('M-12 -36a2 2 0 1 1 2.6 2M-18 -24a2 2 0 1 1 2.6 2M-16 -8a2 2 0 1 1 2.6 2M-13 6a2 2 0 1 1 2.6 2M-2 -41a2 2 0 1 1 2.6 2M-20 -15a2 2 0 1 1 2.6 2', 0.8);
          break;
        case 'locs': { // locs gathered at the crown, falling past the shoulders, with wraps and beads
          const ends = [[-19, 22], [-15, 26], [-11, 20], [-6, 24], [-21, 10], [-2, 16]];
          back = `<path d="M-13 -26C-15-38-4-44 4-41C9-39 11-36 11-32C5-35-4-34-13-26z"/>` + ends.map(([ex, ey], i) => `<path d="M${-6 + i} -38Q${ex - 6} ${(ey - 38) / 2} ${ex} ${ey}" fill="none" stroke="${SIL}" stroke-width="3.4" stroke-linecap="round"/><circle cx="${ex}" cy="${ey + 1}" r="2.6"/>`).join('');
          holes += line('M9 -33Q4 -35.5 -1 -33') + ends.slice(0, 4).map(([ex, ey]) => `<circle cx="${ex}" cy="${ey + 1}" r=".9"/>`).join('') + line('M-19 6l3.4 1M-14 12l3.4 1M-8 8l3.4 1', 1.2);
          break;
        }
        case 'long': // long straight hair down the back, one lock over the shoulder
          back = '<path d="M9 -35C4 -44-12-44-16-30C-19-20-18 0-19 30L-17 62H-6L-7 8C-7-6-6-20-3-30C1-34 6-35 9-35z"/><path d="M-1 -32C2 -10 3 10 9 34L5 35C0 14-3-6-4-30z"/>';
          holes += line('M-12 -20L-13 50M-9 -14L-10 54', 0.7);
          break;
        case 'hijab':
          back = '<path d="M10.5 -33C9 -41 0 -46 -9 -43C-19 -39 -21 -26 -20 -12C-19 0 -20 14 -22 28C-8 32 8 32 20 26C18 16 12 6 7 0C11 -2 12.5 -5 12.2 -8L11.6 -7.6C11.2 -8.6 11.4 -9.2 12.4 -9.6z"/>';
          holes += line('M10.5 -33C6 -30 5 -24 5.5 -18C6 -12 7 -6 10 -2', 0.9) + line('M-14 -30C-15 -16 -15 0 -17 24', 0.7);
          break;
        case 'turban':
          back = '<path d="M-15 -22C-21 -42 -8 -56 5 -52C15 -49 16 -38 12.5 -29C4 -34 -6 -31 -15 -22z"/>';
          holes += line('M-13 -28C-4 -38 6 -42 12 -36M-10 -40C-2 -48 6 -49 11 -45', 1);
          break;
        case 'gele':
          back = '<path d="M-15 -25C-19 -40 -4 -49 9 -44L11.5 -31C4 -35 -6 -32 -15 -25z"/><path d="M-10 -42C-26 -58 -10 -76 4 -68C14 -62 13 -50 8 -44z"/>';
          holes += line('M-12 -31C-4 -38 4 -40 11 -37M-8 -46L-18 -58M-4 -48L-10 -66M0 -48L1 -68M4 -46L9 -62', 1);
          break;
        case 'puffs': // two big puffs, tied up
          back = '<path d="M-13 -24C-15 -38 -4 -44 4 -41C9 -39 11 -36 11 -32C5 -35 -4 -34 -13 -26z"/><circle cx="-15" cy="-36" r="8.5"/><circle cx="-3" cy="-47" r="7.5"/>';
          holes += line('M-10 -31l-3 -2M-3 -38l0 -3') + line('M-18 -38a2 2 0 1 1 2.6 2M-5 -49a2 2 0 1 1 2.6 2M-14 -32a1.6 1.6 0 1 1 2 1.6', 0.8);
          break;
        case 'bun':
          back = '<path d="M-13 -24C-17 -38 -6 -44 4 -41C9 -39 11 -36 11 -32C5 -36 -6 -34 -13 -24z"/><circle cx="-16" cy="-34" r="7"/>';
          holes += line('M10 -33Q3 -37 -6 -36') + line('M-20 -33a4 4 0 0 1 7 -4', 0.8);
          break;
        case 'party':
          back = '<path d="M-12 -32L2 -76L14 -34z"/><circle cx="2" cy="-78" r="4.5"/>' + [[-14, -30, 4], [-10, -36, 4], [-16, -22, 4], [-15, -14, 3.5], [10, -34, 3]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}"/>`).join('');
          holes += '<circle cx="0" cy="-44" r="2"/><circle cx="5" cy="-54" r="1.8"/><circle cx="-2" cy="-62" r="1.5"/><circle cx="7" cy="-40" r="1.8"/>';
          break;
        default:
          holes += line('M-6 -24q-4 0 -4 5q0 5 4 5', 0.8); // an ear
      }
      if (o.beard) {
        const long = o.beard === 'long';
        front += `<path d="M-3 -24C-3 -14 1 -6 6 ${long ? 14 : 0}C9 ${long ? 22 : 3} 13 ${long ? 18 : 1} 14 ${long ? 8 : -3}L13.5 -9C13 -11 11.5 -12.5 11 -12.4L12.2 -13.6C11.5 -14 10 -14.4 8 -14C4 -14 2 -20 1 -24z"/>${long ? '' : [[3, -2], [7, 1], [11, 0]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="2.4"/>`).join('')}`;
        holes += line(long ? 'M5 -6L7 12M9 -6L11 12M2 -10L3 4' : 'M4 -8L5 -3M8 -8L9 -3M1 -12L2 -7', 0.7);
      }
      if (o.earring) holes += '<circle cx="-5" cy="-10" r="3" fill="none" stroke="#000" stroke-width="1.1"/>';
      if (o.glasses) { front += '<path d="M7 -26.6h9v1.6h-9z"/>'; holes += '<path d="M7.6 -25.6h4v-2.6h-4z" transform="translate(0 3.2)"/>'; }
      // the body: a three-quarter torso, arms on paper-fastener joints, legs
      const torso = o.sari ? 'M-6 2Q-15 4-16 14L-14 50H15L16 14Q15 4 7 2zM-14 48L-15 120L-19 196H24Q22 186 22 176L17 120L15 48z'
        : c ? 'M-5 2Q-12 3-13 10L-12 48H12L13 10Q12 3 6 2z'
        : o.dress ? 'M-6 2Q-15 4-16 14L-14 64L-26 128H26L14 64L16 14Q15 4 7 2z'
          : 'M-6 2Q-15 4-16 14L-14 74H14L16 14Q15 4 7 2z';
      const hip = c ? 48 : 72;
      if (o.dress && !o.sari) bh += [-20, -12, -4, 4, 12, 20].map((a) => `<circle cx="${a}" cy="120" r="2"/>`).join('');
      else if (!c) bh += '<circle cx="9" cy="22" r="1.4"/><circle cx="9.5" cy="34" r="1.4"/><circle cx="10" cy="46" r="1.4"/>';
      if (o.sari) {
        bf += '<path d="M9 4Q0 10-11 7Q-20 34-24 96L-30 168Q-24 172-18 168L-14 100Q-11 50-4 10z"/>';
        bh += line('M7 7Q-1 12-9 10Q-17 36-21 96L-26 164', 1) + line('M5 10Q-3 14-7 13Q-14 38-18 96L-23 162', 0.7).replace('stroke-width', 'stroke-dasharray="2 3" stroke-width');
        bh += line('M12 112L15 190M8 114L10 190M16 110L20 188', 0.8) + line('M-17 182L23 182', 1.2) + [-14, -8, -2, 4, 10, 16].map((a) => `<path d="M${a} 186l3 4 3-4z"/>`).join('');
      }
      const limb = ([ex, ey, hx, hy], i) => `<path d="M${i ? 4 : -2} 12L${ex} ${ey}" fill="none" stroke="${SIL}" stroke-width="${c ? 7.5 : 9}" stroke-linecap="round"/><path d="M${ex} ${ey}L${hx} ${hy}" fill="none" stroke="${SIL}" stroke-width="${c ? 6.2 : 7.2}" stroke-linecap="round"/><ellipse cx="${hx}" cy="${hy}" rx="${c ? 4.4 : 5.2}" ry="${c ? 3.8 : 4.4}"/>`;
      const shoes = (fx, w) => `<path d="M${fx - 3} ${feet - 6}h${w}q6 0 6 6h-${w + 6}z"/>`;
      const legs = o.sit
        ? `<path d="M-14 64H36Q42 64 42 72L40 128H30L29 80H-14z"/>${shoes(30, 14)}
           <path d="M-22 80h48v5h-48zM-20 85h5l-3 47h-4zM18 85h5l3 47h-4z"/><path d="M-20 81Q-26 40-18 14" fill="none" stroke="${SIL}" stroke-width="4.4" stroke-linecap="round"/>`
        : c ? `<path d="M-12 ${hip}H12L10 ${feet - 5}H3L0 ${hip + 18}L-3 ${feet - 5}H-10z"/>${shoes(-9, 11)}${shoes(2, 12)}`
          : o.sari ? `${shoes(-12, 10)}${shoes(4, 12)}`
          : o.dress ? `<path d="M-9 126h6l-1 ${feet - 131}h-5zM3 126h6l1 ${feet - 131}h-5z"/>${shoes(-11, 10)}${shoes(2, 11)}`
            : `<path d="M-14 ${hip}H14L11 ${feet - 5}H3L0 ${hip + 26}L-3 ${feet - 5}H-11z"/>${shoes(-12, 12)}${shoes(2, 13)}`;
      const lean = o.hunch ? `rotate(12 0 ${hip})` : '';
      const hs = c ? 1.42 : 1.14;
      const upper = `<path d="M-7 -6L-8 6H6L4 -6z"/><path d="${torso}"/>${bf}<g transform="scale(${hs})">${back}<path d="${head}"/>${front}</g>${(o.arms || []).map(limb).join('')}${o.extra || ''}`;
      const pupOpen = o.pup ? `<g data-pup="${o.pup}"${o.pupT ? ` transform="${o.pupT}"` : ''}>` : '', pupClose = o.pup ? '</g>' : '';
      holesAll.push(`${pupOpen}<g transform="${t}"><g transform="${lean}">${bh}<g transform="scale(${hs})">${holes}</g>${o.holes || ''}</g></g>${pupClose}`);
      const rod = o.rod === false ? '' : `<path d="M${x} ${(oy + (c ? 30 : 46) * s).toFixed(1)}L${x + (o.rod || 4) * dir} ${SY + SH + 4}" stroke="${SIL}" stroke-width="1.8"/>`;
      return `${pupOpen}<g transform="${t}"><g transform="${lean}">${upper}</g>${legs}</g>${rod}${pupClose}`;
    };
    const stage = (label, shadows, near, punched, light) => svg(label, '0 0 400 280', `<defs>
        <pattern id="${id}-kr" patternUnits="userSpaceOnUse" width="200" height="200"><image href="img/cardboard.jpg?v=1" width="200" height="200"/></pattern>
        <radialGradient id="${id}-glow" gradientUnits="userSpaceOnUse" cx="200" cy="96" r="250"><stop offset="0" stop-color="#FFF1D2"/><stop offset=".28" stop-color="#F9BC74"/><stop offset=".6" stop-color="#EE7C2D"/><stop offset=".88" stop-color="#B8361E"/><stop offset="1" stop-color="#6A0E06"/></radialGradient>
        <linearGradient id="${id}-spill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EE7C2D" stop-opacity=".5"/><stop offset="1" stop-color="#EE7C2D" stop-opacity="0"/></linearGradient>
        <filter id="${id}-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9 .7" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .14  0 0 0 0 .02  .55 0 0 0 -.18"/></filter>
        <filter id="${id}-edge" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="1" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale=".8" result="d"/><feGaussianBlur in="d" stdDeviation=".35"/></filter>
        <filter id="${id}-near" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.6"/></filter>
        <clipPath id="${id}-screen"><rect x="${SX}" y="${SY}" width="${SW}" height="${SH}"/></clipPath>
        <mask id="${id}-holes" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="280"><rect width="400" height="280" fill="#fff"/><g fill="#000">${holesAll.join('')}${punched || ''}</g></mask>
      </defs>
      <rect width="400" height="280" fill="url(#${id}-kr)"/>
      <path d="M0 0H400L${SX + SW} ${SY}H${SX}z" fill="rgba(20,8,0,.55)"/>
      <path d="M0 0L${SX} ${SY}V${SY + SH}L0 280z" fill="rgba(20,8,0,.3)"/><path d="M400 0L${SX + SW} ${SY}V${SY + SH}L400 280z" fill="rgba(20,8,0,.42)"/>
      <path d="M0 280L${SX} ${SY + SH}H${SX + SW}L400 280z" fill="rgba(20,8,0,.12)"/><path d="M0 280L${SX} ${SY + SH}H${SX + SW}L400 280z" fill="url(#${id}-spill)"/>
      <path d="M0 0L${SX} ${SY}M400 0L${SX + SW} ${SY}M0 280L${SX} ${SY + SH}M400 280L${SX + SW} ${SY + SH}" stroke="rgba(60,30,5,.45)" stroke-width="1.2"/>
      <rect x="${SX}" y="${SY}" width="${SW}" height="${SH}" fill="url(#${id}-glow)"/>
      <rect x="${SX}" y="${SY}" width="${SW}" height="${SH}" filter="url(#${id}-grain)" opacity=".55"/>
      <g clip-path="url(#${id}-screen)">${near || ''}<g mask="url(#${id}-holes)"><g fill="${SIL}" filter="url(#${id}-edge)">${shadows}</g></g>${light || ''}</g>
      <rect x="${SX}" y="${SY}" width="${SW}" height="${SH}" fill="none" stroke="rgba(40,10,0,.5)" stroke-width="2"/>
      <rect x="${SX - 12}" y="${SY - 7}" width="34" height="12" fill="rgba(238,226,192,.88)" transform="rotate(-32 ${SX + 5} ${SY - 1})"/>
      <rect x="${SX + SW - 22}" y="${SY - 7}" width="34" height="12" fill="rgba(238,226,192,.88)" transform="rotate(32 ${SX + SW - 5} ${SY - 1})"/>`);
    return { id, fig, stage };
  }
})(window.Sandbox);
