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
    /* 06's three peculiar worlds, made the way a cardboard-box clubhouse would make them: cardboard and
       construction-paper cut-outs, paper-fastener puppets with googly eyes, crayon, masking tape, pipe cleaners.
       Each picture carries its own filters (ids made unique) so it also works on the printable page. */
    classroom() {
      const k = craftKit();
      return svg('Illustration in cut paper and cardboard: three grown-ups squeezed into tiny desks while a child standing on a box with a clipboard points at the blackboard, which asks "Why should I learn from you?"', '0 0 400 280', `${k.defs}
        ${k.cut('M-6 -6h412v292H-6z', CRAFT.cream)}${k.cut('M-6 238h412v48H-6z', '')}
        ${k.cut('M150 26h214v108H150z', CRAFT.navy)}${k.tape(140, 20, 30, 10, -30)}${k.tape(346, 20, 30, 10, 28)}
        <g filter="url(#${k.id}-crayon)" fill="${CRAFT.cream}" font-family="Sandbox Circular, CircularXX, Circular Std, Avenir Next, Segoe UI, sans-serif" font-weight="700">
          <text x="170" y="64" font-size="19">Why should I</text><text x="170" y="92" font-size="19">learn from you?</text>
          <path d="M172 108c30-4 70 4 110-2" fill="none" stroke="${CRAFT.cream}" stroke-width="3" stroke-linecap="round"/>
        </g>
        ${k.cut('M84 196h52v44H84z', '')}
        ${k.doll(110, 196, 0.74, { body: CRAFT.red, armL: 30, armR: -128, hair: CRAFT.orange, hold: 'clip' })}
        ${[[200, CRAFT.orange, CRAFT.navy], [268, CRAFT.navy, CRAFT.charcoal], [336, CRAFT.stone, CRAFT.red]].map(([x, b, h]) => `
          ${k.doll(x, 262, 1.02, { body: b, armL: 20, armR: -20, hair: h, legs: false })}
          ${k.paper(`M${x - 22} 236a10 10 0 0 1 20 0zM${x + 2} 236a10 10 0 0 1 20 0z`, b)}
          ${k.cut(`M${x - 26} 238h52v26h-52z`, CRAFT.red)}${k.cut(`M${x - 22} 264h6v14h-6zM${x + 16} 264h6v14h-6z`, '')}`).join('')}`);
    },
    restaurant() {
      const k = craftKit();
      const bubble = (x, y, w, col, marks) => `${k.paper(`M${x - w} ${y - 18}q0-14 14-14h${2 * w - 28}q14 0 14 14v16q0 14-14 14h${-(w - 6)}l-12 14 2-14h${-(w - 22)}q-14 0-14-14z`, col)}<g filter="url(#${k.id}-crayon)" fill="none" stroke="${CRAFT.navy}" stroke-width="5" stroke-linecap="round">${marks}</g>`;
      return svg('Illustration in cut paper and cardboard: two puppet diners at a table with a pinking-sheared paper tablecloth; on their paper plates are speech bubbles instead of food, and a folded menu card shows a speech bubble', '0 0 400 280', `${k.defs}
        ${k.cut('M-6 -6h412v292H-6z', CRAFT.navy)}
        <path d="M-6 30q100 34 206 6t206 4" fill="none" stroke="${CRAFT.stone}" stroke-width="2"/>
        ${[30, 80, 130, 180, 230, 280, 330, 380].map((x, i) => k.paper(`M${x} ${36 + 10 * Math.sin(x / 60)}a9 11 0 1 0 0.1 0z`, i % 2 ? CRAFT.orange : CRAFT.cream)).join('')}
        ${k.cut('M-6 248h412v38H-6z', '')}
        ${k.doll(70, 226, 1.05, { body: CRAFT.red, armL: 10, armR: -62, hair: CRAFT.charcoal, legs: false })}
        ${k.doll(330, 226, 1.05, { body: CRAFT.orange, armL: 62, armR: -10, hair: CRAFT.red, legs: false })}
        ${k.cut('M50 178h300v12H50z', '')}
        ${k.paper(`M50 186h300v44${'l-10-8-10 8'.repeat(15)}z`, CRAFT.cream)}
        <ellipse cx="132" cy="180" rx="34" ry="7" fill="#FFFDF8" stroke="${CRAFT.stone}" stroke-width="2" stroke-dasharray="3 2"/>
        <ellipse cx="268" cy="180" rx="34" ry="7" fill="#FFFDF8" stroke="${CRAFT.stone}" stroke-width="2" stroke-dasharray="3 2"/>
        ${bubble(132, 140, 40, '#FFFDF8', '<path d="M108 128c8-6 14 6 22 0s14 6 22 0M108 142c8-6 14 6 22 0"/>')}
        ${bubble(268, 124, 36, CRAFT.orange, '<path d="M258 118q0-10 10-10t10 10q0 6-10 9v5"/><circle cx="268" cy="140" r="1.5"/>')}
        ${k.cut('M178 178l22-38 22 38z', CRAFT.red)}${k.paper('M190 150h20v12h-12l-6 6v-6h-2z', '#FFFDF8')}`);
    },
    birthday() {
      const k = craftKit();
      const gift = (x, y, col, bow) => `${k.paper(`M${x - 18} ${y - 16}h36v32h-36z`, col)}<path d="M${x} ${y - 16}v32M${x - 18} ${y}h36" stroke="${bow}" stroke-width="4"/><path d="M${x} ${y - 16}c-14-14-18 0 0 0c14-14 18 0 0 0" fill="none" stroke="${bow}" stroke-width="5" filter="url(#${k.id}-fuzz)"/>`;
      return svg('Illustration in cut paper and cardboard: a puppet in a party hat, beside a cardboard birthday cake with pipe-cleaner candles, hands wrapped presents out to two friends under paper bunting', '0 0 400 280', `${k.defs}
        ${k.cut('M-6 -6h412v292H-6z', CRAFT.cream)}${k.cut('M-6 246h412v40H-6z', '')}
        <path d="M-6 18q103 40 206 0t206 0" fill="none" stroke="${CRAFT.charcoal}" stroke-width="2"/>
        ${[20, 60, 100, 140, 180, 220, 260, 300, 340, 380].map((x, i) => { const y = 18 + 40 * Math.sin(Math.PI * ((x + 6) % 206) / 206) * (x < 200 ? 1 : 1) * 0.5; return k.paper(`M${x - 14} ${y.toFixed(1)}h28l-14 26z`, [CRAFT.red, CRAFT.navy, CRAFT.orange][i % 3]); }).join('')}
        ${k.doll(70, 248, 0.98, { body: CRAFT.orange, armL: 10, armR: -70, hair: CRAFT.navy })}
        ${k.doll(330, 248, 0.98, { body: CRAFT.stone, armL: 70, armR: -10, hair: CRAFT.red })}
        ${k.doll(200, 248, 1.0, { body: CRAFT.navy, armL: 84, armR: -84, hair: CRAFT.orange, hat: true })}
        <g filter="url(#${k.id}-crayon)" fill="none" stroke="${CRAFT.charcoal}" stroke-width="2.5" stroke-linecap="round"><path d="M142 150l-12-4M142 162l-14 2M258 150l12-4M258 162l14 2"/></g>
        ${gift(122, 160, CRAFT.red, CRAFT.cream)}${gift(278, 160, CRAFT.orange, CRAFT.navy)}
        ${k.cut('M232 222h52v26h-52z', CRAFT.cream)}${k.cut('M240 206h36v18h-36z', CRAFT.red)}
        <path d="M248 206v-14M258 206v-16M268 206v-14" stroke="${CRAFT.navy}" stroke-width="4" stroke-linecap="round" filter="url(#${k.id}-fuzz)"/>
        ${k.paper('M248 192c-4-6 0-10 0-12 0 2 4 6 0 12zM258 190c-4-6 0-10 0-12 0 2 4 6 0 12zM268 192c-4-6 0-10 0-12 0 2 4 6 0 12z', CRAFT.orange)}`);
    }
  };

  /* craft materials for the 06 pictures: cardboard, construction paper, crayon, pipe cleaner, masking tape,
     googly eyes and paper fasteners; returns defs with ids unique to this picture */
  const CRAFT = { red: '#C8332B', orange: '#EE7C2D', navy: '#00225A', cream: '#F2E8D5', charcoal: '#424039', stone: '#8B8A86', edge: '#8A6236' };
  function craftKit() {
    const id = `cr${++uid}`;
    const defs = `<defs>
      <pattern id="${id}-kr" patternUnits="userSpaceOnUse" width="200" height="200"><image href="img/cardboard.jpg?v=1" width="200" height="200"/></pattern>
      <filter id="${id}-cut" x="-6%" y="-6%" width="112%" height="112%"><feTurbulence type="turbulence" baseFrequency="0.12" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="2.2"/></filter>
      <filter id="${id}-paint" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency="0.6 0.04" numOctaves="2" seed="2" result="b"/><feColorMatrix in="b" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.55 1.25" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter>
      <filter id="${id}-crayon" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="1" seed="3" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="1.6" result="d"/><feTurbulence type="fractalNoise" baseFrequency="1.6 0.35" numOctaves="1" seed="5" result="g"/><feColorMatrix in="g" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 1.45" result="m"/><feComposite in="d" in2="m" operator="in"/></filter>
      <filter id="${id}-fuzz" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="1" numOctaves="2" seed="1" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4"/></filter>
      <radialGradient id="${id}-brass" cx="35%" cy="35%" r="70%"><stop offset="0" stop-color="#F6E2A6"/><stop offset=".55" stop-color="#C4953F"/><stop offset="1" stop-color="#6E4E17"/></radialGradient>
    </defs>`;
    // cardboard, with poster paint over it that lets the brown show through; '' leaves it plain
    const cut = (d, col) => `<g filter="url(#${id}-cut)"><path d="${d}" fill="url(#${id}-kr)" stroke="${CRAFT.edge}" stroke-width="2.4" stroke-linejoin="round"/>${col ? `<path d="${d}" fill="${col}" filter="url(#${id}-paint)"/>` : ''}</g>`;
    // construction paper: flat colour, scissor-cut edge, a soft shadow
    const paper = (d, col) => `<path d="${d}" fill="${col}" filter="url(#${id}-cut)" stroke="rgba(40,20,0,.25)" stroke-width="1"/>`;
    const tape = (x, y, w, h, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="rgba(238,226,192,.85)" transform="rotate(${r} ${x + w / 2} ${y + h / 2})"/>`;
    const brad = (x, y) => `<circle cx="${x}" cy="${y}" r="3" fill="url(#${id}-brass)" stroke="rgba(60,40,10,.6)" stroke-width=".6"/>`;
    // a paper-fastener puppet standing with its feet at (x, y): cardboard head, googly eyes, crayon smile
    const doll = (x, y, s, o) => {
      const arm = (sx, a) => `<g transform="rotate(${a} ${sx} -78)">${paper(`M${sx - 4} -80h8v40h-8z`, o.body)}${paper(`M${sx - 5} -42a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z`, CRAFT.cream)}</g>`;
      const hold = o.hold === 'clip' ? `<g transform="rotate(${o.armL} -14 -78)">${cut('M-30 -50h20v26h-20z', '')}${paper('M-28 -46h16v20h-16z', '#FFFDF8')}</g>` : '';
      return `<g transform="translate(${x} ${y}) scale(${s})">
        ${o.legs === false ? '' : `${paper('M-13 -32h8v32h-8zM5 -32h8v32h-8z', CRAFT.charcoal)}`}
        ${arm(-14, o.armL)}${arm(14, o.armR)}${hold}
        ${paper('M-16 -84h32l8 54h-48z', o.body)}
        ${cut('M0 -118a17 17 0 1 1 0 34a17 17 0 1 1 0-34z', '')}
        ${o.hair ? paper('M-17 -100c-2-16 8-22 17-22s20 6 17 22c-4-8-10-10-17-10s-13 2-17 10z', o.hair) : ''}
        ${o.hat ? `${paper('M-12 -112l12-34 12 34z', CRAFT.red)}<path d="M-8 -122l16 0M-4 -133h8" stroke="${CRAFT.cream}" stroke-width="3"/>${paper('M-4 -150a4 4 0 1 0 8 0a4 4 0 1 0-8 0z', CRAFT.orange)}` : ''}
        <circle cx="-6" cy="-102" r="5" fill="#FFF" stroke="#222" stroke-width=".8"/><circle cx="6" cy="-102" r="5" fill="#FFF" stroke="#222" stroke-width=".8"/>
        <circle cx="-5" cy="-101" r="2.4" fill="#111"/><circle cx="7" cy="-103" r="2.4" fill="#111"/>
        <path d="M-6 -93q6 5 12 0" fill="none" stroke="${CRAFT.charcoal}" stroke-width="2" stroke-linecap="round" filter="url(#${id}-crayon)"/>
        ${brad(-14, -78)}${brad(14, -78)}
      </g>`;
    };
    return { id, defs, cut, paper, tape, doll };
  }
})(window.Sandbox);
