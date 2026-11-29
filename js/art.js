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
      // the interviewer's speech bubble, with a question mark punched through it
      const ask = '<path d="M296 54q0-14-14-14h-48q-14 0-14 14v14q0 14 14 14h34l16 14-4-14h2q14 0 14-14z"/>';
      return k.stage('Illustration of a shadow-puppet show inside a cardboard box: a child sits behind a big desk with a clipboard, asking a question, while a grown-up with an afro sits facing her in the interview chair, his hat on his knee; under a sign that says Interviews, a woman in a hijab with an apple and a bearded man in a turban with a briefcase wait their turn', `
        <path d="M64 24v26M164 24v26" stroke="${SIL}" stroke-width="1.6"/><path d="M56 48h116v30h-116z"/>
        ${k.person(70, 226, 122, 1, { hair: 'turban', beard: true, arms: [[2, -56, 3, -36], [6, -58, 6, -38]], extra: '<path d="M-6 -36h24v18h-24z"/><path d="M1 -36v-4h10v4" fill="none" stroke="#120806" stroke-width="2.4"/>' })}
        ${k.person(124, 226, 108, 1, { hair: 'hijab', dress: true, arms: [[10, -64, 20, -62], [4, -54, 8, -48]], extra: '<circle cx="25" cy="-66" r="6.5"/><path d="M25 -72q1-5 4-6M26 -73q5-3 8 0q-4 3-8 0z" stroke="#120806" stroke-width="1.6"/>', holes: '<circle cx="23" cy="-68" r="1.3"/>' })}
        ${k.person(206, 226, 116, 1, { sit: true, hair: 'afro', arms: [[12, -52, 20, -48], [10, -54, 18, -50]], extra: '<path d="M10 -48h20v-3h-4v-8h-12v8h-4z"/>' })}
        <path d="M252 160h96v6h-96z"/><path d="M258 166h84v60h-84z"/>
        ${k.person(312, 198, 100, -1, { child: true, hair: 'puffs', arms: [[14, -58, 24, -60], [10, -52, 22, -42]], extra: '<path d="M22 -74l12 2-4 22-12-2z"/><path d="M22 -44l10-14" stroke="#120806" stroke-width="2.2" stroke-linecap="round"/>' })}
        ${ask}
        ${k.rods([70, 124, 200], [4, -4, 6])}`,
        '',
        '<text x="114" y="68.5" text-anchor="middle" font-family="Sandbox Circular, CircularXX, Avenir Next, Segoe UI, sans-serif" font-weight="800" font-size="13.5" letter-spacing="1.5">INTERVIEWS</text><path d="M252 50q0-12 12-12t12 11q0 7-8 11q-4 2-4 9" fill="none" stroke="#000" stroke-width="5" stroke-linecap="round"/><circle cx="264" cy="76" r="3.2"/><path d="M270 196h60v2h-60z"/>');
    },
    restaurant() {
      const k = shadowKit();
      const bubble = (x, y, w, tail) => `<path d="M${x - w} ${y - 14}q0-12 12-12h${2 * w - 24}q12 0 12 12v12q0 12-12 12h${tail > 0 ? -(w - 18) : -(w + 2)}l${-8 * tail} 13 1-13h${tail > 0 ? -(w - 3) : -(w - 17)}q-12 0-12-12z"/>`;
      const steam = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}q-8 ${(y2 - y1) / 3} 0 ${(y2 - y1) * 2 / 3}t0 ${(y2 - y1) / 3}" transform="translate(${x2 - x1} 0)" fill="none" stroke="${SIL}" stroke-width="1.6"/>`;
      return k.stage('Illustration of a shadow-puppet show inside a cardboard box: two diners, one with long braids and one in a tall head wrap, face each other across a small table under a hanging lamp; instead of steam, speech bubbles rise from their plates, one with three dots punched through it', `
        <path d="M200 24v34" stroke="${SIL}" stroke-width="2"/><path d="M184 72l6-14h20l6 14z"/>
        <path d="M152 168h96v5h-96z"/><path d="M154 172h92v18${'q-3 4-6.6 0t-6.6 0'.repeat(7)}z"/><path d="M197 188h6v34h-6zM182 222h36v4h-36z"/>
        <ellipse cx="178" cy="166" rx="13" ry="2.6"/><ellipse cx="236" cy="166" rx="13" ry="2.6"/>
        <path d="M148 168v-12h6v12zM246 168v-12h6v12z"/><path d="M146 150h10l-3 7h-4zM244 150h10l-3 7h-4z"/>
        ${k.person(124, 226, 112, 1, { sit: true, hair: 'braids', arms: [[16, -60, 30, -56], [10, -62, 22, -70]] })}
        ${k.person(276, 226, 120, -1, { sit: true, hair: 'gele', arms: [[16, -60, 30, -58], [14, -58, 26, -56]] })}
        ${bubble(170, 118, 26, 1)}${bubble(234, 92, 30, -1)}
        <path d="M178 167V134M236 167V108" stroke="${SIL}" stroke-width="1.6"/>
        ${k.rods([124, 276], [-6, 6])}`,
        '', '<path d="M154 108h30v3h-30zM154 116h22v3h-22z"/><circle cx="222" cy="92" r="3.6"/><circle cx="234" cy="92" r="3.6"/><circle cx="246" cy="92" r="3.6"/>',
        `<path d="M188 72h24l-4 5h-16z" fill="#FFF3D6"/>`);
    },
    birthday() {
      const k = shadowKit();
      const gift = (x, y, w, h) => `<path d="M${x} ${y}h${w}v${h}h${-w}z"/><path d="M${x + w / 2} ${y}q-10-12-12-2q4 4 12 2q10-12 12-2q-4 4-12 2z"/>`;
      const flags = [52, 84, 116, 148, 180, 212, 244, 276, 308, 340].map((x) => { const u = ((x - 34) % 166) / 166, y = 30 + 72 * u * (1 - u); return `<path d="M${x - 11} ${y.toFixed(1)}h22l-11 20z"/>`; }).join('');
      const dots = [52, 84, 116, 148, 180, 212, 244, 276, 308, 340].map((x) => { const u = ((x - 34) % 166) / 166, y = 30 + 72 * u * (1 - u); return `<circle cx="${x}" cy="${(y + 7).toFixed(1)}" r="2.2"/>`; }).join('');
      return k.stage('Illustration of a shadow-puppet show inside a cardboard box: under bunting, a child in a party hat, beside a cake with lit candles, holds out a present to a bearded old man with a walking stick, while a woman in a sari behind him already holds one', `
        <path d="M34 30q83 36 166 0q83 36 166 0" fill="none" stroke="${SIL}" stroke-width="1.6"/>${flags}
        <path d="M54 184h60v4h-60zM60 188h4v38h-4zM104 188h4v38h-4z"/>
        <path d="M66 162h36v22h-36zM72 146h24v16h-24z"/><path d="M77 146v-12M84 146v-14M91 146v-12" stroke="${SIL}" stroke-width="3"/>
        ${k.person(150, 226, 86, 1, { child: true, hair: 'party', arms: [[14, -60, 28, -58], [16, -56, 30, -54]], extra: gift(22, -66, 26, 22) })}
        ${k.person(246, 226, 112, -1, { hair: 'bald', beard: 'long', glasses: true, hunch: true, arms: [[14, -60, 24, -62], [-6, -54, -16, -40]], extra: '<path d="M-17 -40l4 40" stroke="#120806" stroke-width="3" stroke-linecap="round"/><path d="M-17 -40q-1-6 6-7" fill="none" stroke="#120806" stroke-width="3" stroke-linecap="round"/>' })}
        ${k.person(320, 226, 128, -1, { hair: 'bun', dress: true, sari: true, arms: [[6, -54, 14, -44], [4, -58, 12, -50]], extra: gift(4, -52, 20, 16) })}
        ${k.rods([84, 150, 246, 320], [0, -6, 6, 4])}`,
        '', `${dots}${[72, 78, 84, 90, 96].map((x) => `<circle cx="${x}" cy="174" r="1.6"/>`).join('')}<path d="M76 152h16v2h-16z"/>`,
        '<path d="M77 134c-3-5 0-8 0-10 0 2 3 5 0 10zM84 132c-3-5 0-8 0-10 0 2 3 5 0 10zM91 134c-3-5 0-8 0-10 0 2 3 5 0 10z" fill="#FFF6DF"/>');
    }
  };

  /* shadow theatre for the 06 pictures: a cardboard box, a backlit paper screen, black card puppets on sticks.
     stage(label, shadows, near, holes, light): shadows are drawn in black and clipped to the screen; near is
     drawn soft (held close to the lamp); holes are punched through the card; light is drawn over everything */
  const SIL = '#120806';
  function shadowKit() {
    const id = `sh${++uid}`;
    const holes = [];
    const SX = 34, SY = 24, SW = 332, SH = 214;
    // a profile puppet cut from black card, feet at (x, y), h tall, facing right (dir 1) or left (dir -1)
    const person = (x, y, h, dir, o) => {
      const c = !!o.child, k = c ? 1.25 : 1, hy = c ? -83 : -90, sh = c ? -67 : -77, hip = c ? -38 : -46;
      const t = `translate(${x} ${y}) scale(${(dir * h / 100).toFixed(3)} ${(h / 100).toFixed(3)})`;
      const P = (pts) => pts.map(([a, b]) => `${(a * k).toFixed(1)} ${(hy + b * k).toFixed(1)}`);
      // forehead, nose, lips, chin, the back of the head
      const head = c
        ? `M${P([[-8, -2]])}C${P([[-8, -10], [5, -11], [7, -4]])}L${P([[9, -1], [7, 1], [7.5, 3]])}C${P([[6, 8], [-2, 9], [-6, 6]])}C${P([[-9, 4], [-9, 1], [-8, -2]])}z`
        : `M${P([[-8, -2]])}C${P([[-8, -11], [6, -12], [8, -5]])}L${P([[11.5, -0.5], [8, 0.5], [9.2, 2.6], [7.6, 3.4], [8.2, 5.6]])}C${P([[6, 9.5], [-2, 10], [-6, 7]])}C${P([[-9, 5], [-9, 1], [-8, -2]])}z`;
      const limb = ([ex, ey, hx, hy2], i) => `<path d="M${i ? 2 : -2} ${sh + 4}L${ex} ${ey}" fill="none" stroke="${SIL}" stroke-width="${c ? 6.5 : 6}" stroke-linecap="round"/><path d="M${ex} ${ey}L${hx} ${hy2}" fill="none" stroke="${SIL}" stroke-width="${c ? 5.2 : 4.6}" stroke-linecap="round"/><ellipse cx="${hx}" cy="${hy2}" rx="3.4" ry="2.8"/>`;
      const hair = {
        bun: `<circle cx="-7.5" cy="${hy - 7}" r="5"/><path d="M-8 ${hy - 1}q0-10 10-10q-7 3-8 10z"/>`,
        pony: `<path d="M-8 ${hy - 6 * k}q-13 1-14 17q5-6 12-8z"/><path d="M-9 ${hy}q0-12 12-12q-8 3-10 12z"/>`,
        short: `<path d="M-9 ${hy - 1}q-1-11 10-11q8 0 10 5q-9-2-13 2q-4 2-7 4z"/>`,
        tuft: `<path d="M-2 ${hy - 8 * k}q1-9 10-9q-5 3-5 10z"/>`,
        party: `<path d="M-8 ${hy - 8 * k}l10-27 9 25z"/><circle cx="2" cy="${hy - 8 * k - 28}" r="3.5"/>`,
        afro: `<circle cx="-5" cy="${hy - 6}" r="10.5"/>${[0, 40, 80, 120, 160, 200, 240, 280].map((a) => `<circle cx="${(-5 + 10 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(hy - 6 + 10 * Math.sin(a * Math.PI / 180)).toFixed(1)}" r="3.4"/>`).join('')}<path d="M-12 ${hy - 2}Q-2 ${hy - 20} 8 ${hy - 8}L6 ${hy - 6}Q-2 ${hy - 11} -8 ${hy + 2}z"/>`,
        puffs: `<path d="M-8 ${hy - 4 * k}q-1-9 9-10q-6 3-8 10z"/><circle cx="-8" cy="${hy - 13 * k}" r="6.5"/><circle cx="4" cy="${hy - 15 * k}" r="6"/>`,
        braids: `<path d="M-9 ${hy}q0-12 12-12q-8 3-10 12z"/>${[0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${-9 - i * 0.6}" cy="${hy + 2 + i * 5.2}" r="${3.2 - i * 0.2}"/>`).join('')}`,
        hijab: `<path d="M7 ${hy - 8}Q3 ${hy - 15} -4 ${hy - 15}Q-15 ${hy - 14} -15 ${hy + 2}Q-15 ${sh - 4} -13 ${sh + 13}Q0 ${sh + 17} 11 ${sh + 10}Q9 ${sh - 2} 4 ${hy + 11}Q8 ${hy + 9} 7 ${hy + 1}Q3 ${hy - 4} 7 ${hy - 8}z"/>`,
        turban: `<path d="M-10 ${hy - 2}Q-13 ${hy - 17} 0 ${hy - 18}Q11 ${hy - 18} 10 ${hy - 7}L8 ${hy - 4}Q0 ${hy - 8} -10 ${hy - 2}z"/>`,
        gele: `<path d="M-10 ${hy - 1}Q-13 ${hy - 14} -4 ${hy - 20}Q7 ${hy - 25} 10 ${hy - 11}L8 ${hy - 5}Q0 ${hy - 9} -10 ${hy - 1}z"/><path d="M-9 ${hy - 13}Q-20 ${hy - 28} -6 ${hy - 33}Q8 ${hy - 34} 7 ${hy - 17}Q-1 ${hy - 22} -9 ${hy - 13}z"/>`,
        bald: ''
      }[o.hair || 'bald'];
      const beard = o.beard ? `<path d="M8 ${hy + 3}Q10 ${hy + (o.beard === 'long' ? 24 : 15)} 2 ${hy + (o.beard === 'long' ? 27 : 17)}Q-7 ${hy + 15} -7 ${hy + 2}L-2 ${hy + 4}z"/>` : '';
      const sari = o.sari ? `<path d="M7 ${sh + 1}Q-6 ${sh + 8} -13 ${hip + 2}L-21 ${hip + 18}H-15Q-12 ${sh + 14} -5 ${sh}z"/>` : '';
      const body = o.dress
        ? `M-5 ${sh}Q-11 ${sh} -11 ${sh + 7}Q-11 ${sh + 16} -8 ${hip - 6}L-18 ${hip + 16}H18L9 ${hip - 6}Q12 ${sh + 14} 11 ${sh + 7}Q11 ${sh} 5 ${sh}z`
        : `M-5 ${sh}Q-12 ${sh} -12 ${sh + 7}Q-12.5 ${sh + 20} -10 ${hip + 2}H10.5Q13 ${sh + 18} 12 ${sh + 7}Q12 ${sh} 5 ${sh}z`;
      const upper = `<path d="${head}"/>${hair}
        ${beard}${sari}${o.glasses ? `<path d="M${(6 * k).toFixed(1)} ${hy - 3.2}h7v1.6h-7z"/>` : ''}
        <path d="M-2.4 ${hy + 7 * k}h5v${sh - hy - 7 * k + 2}h-5z"/><path d="${body}"/>
        ${(o.arms || []).map(limb).join('')}${o.extra || ''}`;
      const lean = o.hunch ? `rotate(14 0 ${hip})` : '';
      const shoes = `<path d="M-9 -5h8q4 0 4 5h-12zM1 -5h9q5 0 5 5h-14z"/>`;
      const legs = o.sit
        ? `<path d="M-10 ${hip - 2}H19Q23 ${hip - 2} 23 ${hip + 3}L22 -4H15L14 ${hip + 7}H-10z"/><path d="M14 -5h9q5 0 5 5h-14z"/>
           <path d="M-17 ${hip + 3}h30v4h-30zM-15 ${hip + 7}h3.5l-2 ${-hip - 7}h-3zM8 ${hip + 7}h3.5l2 ${-hip - 7}h-3z"/><path d="M-15 ${hip + 4}q-6-22 0-44" fill="none" stroke="${SIL}" stroke-width="3.4" stroke-linecap="round"/>`
        : o.dress
          ? `<path d="M-6 -31h4l-1 27h-3zM2 -31h4l1 27h-3z"/>${shoes}`
          : `<path d="M-10.5 ${hip}H10.5L8 -4H1.5L0 ${hip + 10}L-2 -4H-8.5z"/>${shoes}`;
      holes.push(`<g transform="${t}"><g transform="${lean}">${o.dress ? [-12, -6, 0, 6, 12].map((dx) => `<circle cx="${dx}" cy="${hip + 10}" r="1.5"/>`).join('') : `<circle cx="5" cy="${sh + 9}" r="1.1"/><circle cx="5" cy="${sh + 16}" r="1.1"/>`}${o.holes || ''}${o.beard ? `<path d="M4 ${hy + 9}q1 6-1 ${o.beard === 'long' ? 14 : 7}M0 ${hy + 9}q0 5-2 ${o.beard === 'long' ? 12 : 6}" fill="none" stroke="#000" stroke-width="1"/>` : ''}${o.hair === 'turban' ? `<path d="M-8 ${hy - 6}Q0 ${hy - 13} 9 ${hy - 10}" fill="none" stroke="#000" stroke-width="1.3"/>` : ''}${o.hair === 'gele' ? `<path d="M-8 ${hy - 6}Q0 ${hy - 14} 8 ${hy - 13}M-8 ${hy - 16}L-12 ${hy - 27}M-4 ${hy - 18}L-5 ${hy - 30}M0 ${hy - 19}L2 ${hy - 29}" fill="none" stroke="#000" stroke-width="1.2"/>` : ''}${o.sari ? `<path d="M5 ${sh + 3}Q-6 ${sh + 10} -11 ${hip}" fill="none" stroke="#000" stroke-width="1.2" stroke-dasharray="2 2.5"/>` : ''}${o.hair === 'party' ? `<circle cx="0" cy="${hy - 8 * k - 8}" r="1.6"/><circle cx="3" cy="${hy - 8 * k - 15}" r="1.4"/><circle cx="5" cy="${hy - 8 * k - 3}" r="1.5"/>` : ''}</g></g>`);
      return `<g transform="${t}"><g transform="${lean}">${upper}</g>${legs}</g>`;
    };
    // the sticks the puppeteer holds, from each puppet's middle down past the bottom of the screen
    const rods = (xs, leans) => xs.map((x, i) => `<path d="M${x} 196L${x + leans[i]} ${SY + SH + 4}" stroke="${SIL}" stroke-width="1.8"/>`).join('');
    const stage = (label, shadows, near, punched, light) => svg(label, '0 0 400 280', `<defs>
        <pattern id="${id}-kr" patternUnits="userSpaceOnUse" width="200" height="200"><image href="img/cardboard.jpg?v=1" width="200" height="200"/></pattern>
        <radialGradient id="${id}-glow" gradientUnits="userSpaceOnUse" cx="200" cy="96" r="250"><stop offset="0" stop-color="#FFF1D2"/><stop offset=".28" stop-color="#F9BC74"/><stop offset=".6" stop-color="#EE7C2D"/><stop offset=".88" stop-color="#B8361E"/><stop offset="1" stop-color="#6A0E06"/></radialGradient>
        <linearGradient id="${id}-spill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EE7C2D" stop-opacity=".5"/><stop offset="1" stop-color="#EE7C2D" stop-opacity="0"/></linearGradient>
        <filter id="${id}-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9 .7" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .14  0 0 0 0 .02  .55 0 0 0 -.18"/></filter>
        <filter id="${id}-edge" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="1" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale=".8" result="d"/><feGaussianBlur in="d" stdDeviation=".35"/></filter>
        <filter id="${id}-near" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.6"/></filter>
        <clipPath id="${id}-screen"><rect x="${SX}" y="${SY}" width="${SW}" height="${SH}"/></clipPath>
        <mask id="${id}-holes" maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="280"><rect width="400" height="280" fill="#fff"/><g fill="#000">${holes.join('')}${punched || ''}</g></mask>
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
    return { id, person, rods, stage };
  }
})(window.Sandbox);
