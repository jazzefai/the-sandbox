/* 06 · three trial looks for the clubhouse scenes, in the spirit of a playhouse built from cardboard boxes:
   'props'   flat cardboard cut-outs on little stands that fold up as you arrive,
   'craft'   a kids' craft pile: paper chains, egg-carton bugs, toilet rolls, crayons and pompoms,
   'diorama' each part inside an open cardboard box whose flaps swing open.
   Pick one with ?look=props|craft|diorama. Everything here is decoration (aria-hidden by its container). */
(function (S) {
  'use strict';
  const RED = '#C8332B', ORANGE = '#EE7C2D', NAVY = '#00225A', CREAM = '#F2E8D5', EDGE = '#8A6236', KRAFT_DARK = '#7A5228';

  // shared defs: cardboard texture, rough scissor-cut edges, crayon, pipe-cleaner fuzz, brass
  S.c06LookDefs = `
    <pattern id="c06-kr" patternUnits="userSpaceOnUse" width="384" height="384"><image href="img/cardboard.jpg?v=1" width="384" height="384"/></pattern>
    <filter id="c06-cut" x="-6%" y="-6%" width="112%" height="112%"><feTurbulence type="turbulence" baseFrequency="0.09" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2"/></filter>
    <filter id="c06-crayon" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="1" seed="3" result="w"/><feDisplacementMap in="SourceGraphic" in2="w" scale="3" result="d"/><feTurbulence type="fractalNoise" baseFrequency="1.4 0.3" numOctaves="1" seed="5" result="g"/><feColorMatrix in="g" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.5" result="m"/><feComposite in="d" in2="m" operator="in"/></filter>
    <filter id="c06-fuzz" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="1" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="7"/></filter>
    <radialGradient id="c06-brass" cx="35%" cy="35%" r="70%"><stop offset="0" stop-color="#F6E2A6"/><stop offset=".55" stop-color="#C4953F"/><stop offset="1" stop-color="#6E4E17"/></radialGradient>`;

  const svg = (cls, vb, body, par) => `<svg class="${cls}" viewBox="${vb}"${par ? ` preserveAspectRatio="${par}"` : ''} aria-hidden="true" focusable="false">${body}</svg>`;
  // a piece of cut cardboard: the corrugated edge shows round the cut, poster paint on top lets the brown show through
  const cut = (d, color) => `<g filter="url(#c06-cut)"><path d="${d}" fill="url(#c06-kr)" stroke="${EDGE}" stroke-width="3.5" stroke-linejoin="round"/>${color ? `<path d="${d}" fill="${color}" filter="url(#c06-paint)"/>` : ''}</g>`;
  const tape = (x, y, w, h, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="rgba(238,226,192,.85)" transform="rotate(${r} ${x + w / 2} ${y + h / 2})"/>`;
  const brad = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#c06-brass)" stroke="rgba(60,40,10,.6)" stroke-width=".8"/>`;
  const star = (cx, cy, ro, ri, n) => 'M' + Array.from({ length: n * 2 }, (_, k) => { const a = Math.PI * k / n - Math.PI / 2, r = k % 2 ? ri : ro; return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`; }).join('L') + 'z';
  const stand = (x, h, bottom) => `<path d="M${x} ${bottom}h22l-22-${h}z" fill="${KRAFT_DARK}" opacity=".9"/>`;

  /* ---------- props: cut-outs on stands ---------- */
  const PROPS_ROW = [
    svg('prop', '0 0 130 160', `${stand(96, 74, 160)}${cut('M22 160V78h86v82z', CREAM)}${cut('M8 84L65 24l57 60z', RED)}${cut('M52 160v-38a13 13 0 0 1 26 0v38z', NAVY)}${cut('M86 96h16v16H86z', ORANGE)}${tape(28, 74, 28, 10, -9)}${brad(65, 44)}`),
    svg('prop', '0 0 110 160', `${stand(62, 70, 160)}${cut('M47 160V90h16v70z', '#8A5A2E')}${cut('M55 10c23 0 41 17 41 39 0 21-15 31-27 35-9 3-20 3-29 0C28 80 14 70 14 49 14 27 32 10 55 10z', ORANGE)}<g filter="url(#c06-paint)"><circle cx="40" cy="44" r="6" fill="${RED}"/><circle cx="66" cy="34" r="6" fill="${RED}"/><circle cx="70" cy="62" r="6" fill="${RED}"/></g>${tape(40, 80, 30, 10, 6)}`),
    svg('prop', '0 0 100 170', `${stand(58, 70, 170)}${cut('M24 104L5 142h19zM76 104l19 38H76z', RED)}${cut('M34 128h32l-16 36z', ORANGE)}${cut('M50 6c18 16 26 40 26 70v54H24V76c0-30 8-54 26-70z', NAVY)}${cut('M50 50a12 12 0 1 1 0 24a12 12 0 1 1 0-24z', CREAM)}${brad(50, 62, 3)}${tape(30, 112, 40, 9, -4)}`),
    svg('prop', '0 0 120 170', `${cut('M56 170V96h8v74z', '')}${cut(star(60, 58, 52, 34, 10), RED)}${cut('M60 28a30 30 0 1 1 0 60a30 30 0 1 1 0-60z', ORANGE)}${brad(60, 58)}`),
    svg('prop', '0 0 150 150', `${cut('M71 150V82h8v68z', '')}${cut('M30 84a22 22 0 0 1 8-42 28 28 0 0 1 52-9 24 24 0 0 1 36 22 18 18 0 0 1-4 29z', CREAM)}${tape(62, 74, 26, 10, 4)}`)
  ].map((p, i) => p.replace('class="prop"', `class="prop" style="--i:${i}"`)).join('');

  const PROPS = [
    `<div class="scene-shelf"><div class="props-row">${PROPS_ROW}</div></div>`,
    `<div class="scene-table"></div>
     ${svg('scene-obj lk-drop obj-star', '0 0 130 130', `<path d="${star(65, 65, 60, 26, 5)}" fill="none" stroke="rgba(40,40,40,.55)" stroke-width="1.6" stroke-dasharray="5 4" transform="translate(4 3)"/>${cut(star(65, 65, 56, 24, 5), ORANGE)}`)}
     ${svg('scene-obj lk-drop obj-moon', '0 0 120 120', `<path d="M66 8a52 52 0 1 0 46 76A42 42 0 1 1 66 8z" fill="none" stroke="rgba(40,40,40,.55)" stroke-width="1.6" stroke-dasharray="5 4" transform="translate(-4 3)"/>${cut('M66 8a52 52 0 1 0 46 76A42 42 0 1 1 66 8z', NAVY)}`)}
     ${svg('scene-obj lk-drop obj-scraps', '0 0 160 90', `${cut('M6 20l40-12 8 30-36 14z', '')}${cut('M70 50l34-8 4 22-30 10z', RED)}${cut('M118 10l30 6-6 26-28-4z', CREAM)}`)}
     ${svg('scene-obj obj-scissors', '0 0 160 70', `<path d="M62 30L158 22L66 40z" fill="#B9BEC4" stroke="#7D8288"/><path d="M62 40L158 48L66 30z" fill="#D4D8DC" stroke="#7D8288"/><circle cx="64" cy="35" r="3" fill="#555"/><ellipse cx="30" cy="20" rx="24" ry="15" fill="none" stroke="${ORANGE}" stroke-width="9"/><ellipse cx="30" cy="51" rx="24" ry="15" fill="none" stroke="${ORANGE}" stroke-width="9"/>`)}`,
    `<div class="scene-door lk-door">${svg('door-flat', '0 0 1600 120', `${cut('M-10 -10h330v130H-10z', CREAM)}${cut('M314 -10h500v130H314z', RED)}${cut('M806 -10h410v130H806z', ORANGE)}${cut('M1210 -10h400v130h-400z', NAVY)}${tape(300, 20, 30, 80, 3)}${tape(796, 30, 28, 70, -4)}${tape(1200, 16, 30, 84, 2)}${brad(40, 100)}${brad(560, 100)}${brad(1010, 100)}${brad(1560, 100)}`, 'xMidYMax slice')}</div><div class="scene-beam"></div>`
  ];

  /* ---------- craft: the craft pile ---------- */
  const chain = (() => {
    const cols = [RED, ORANGE, NAVY, CREAM]; let out = '';
    for (let k = 0, x = 10; x < 1600; k++, x += 34) {
      const y = 22 + 70 * (1 - Math.pow((x - 800) / 800, 2)), c = cols[Math.floor(k / 2) % 4];
      out += k % 2 ? `<ellipse cx="${x}" cy="${y.toFixed(1)}" rx="7" ry="17" fill="${c}" stroke="rgba(40,20,0,.4)"/>` : `<ellipse cx="${x}" cy="${y.toFixed(1)}" rx="22" ry="15" fill="none" stroke="${c}" stroke-width="8"/>`;
    }
    return `<g filter="url(#c06-cut)">${out}</g>`;
  })();
  const drawing = (art) => svg('craft-drawing', '0 0 170 130', `<rect x="5" y="5" width="160" height="120" fill="#FFFDF8" stroke="rgba(0,0,0,.12)"/><g filter="url(#c06-crayon)" fill="none" stroke-linecap="round" stroke-linejoin="round">${art}</g>${tape(10, -2, 34, 12, -12)}${tape(126, -2, 34, 12, 10)}`);
  const hump = (x, c) => `<path d="M${x} 150v-26a22 22 0 0 1 44 0v26z" fill="url(#c06-kr)" stroke="${EDGE}" stroke-width="2"/><path d="M${x} 150v-26a22 22 0 0 1 44 0v26z" fill="${c}" filter="url(#c06-paint)"/>`;
  const roll = (x, y, h, band) => `<rect x="${x}" y="${y}" width="40" height="${h}" fill="url(#c06-kr)" stroke="${EDGE}" stroke-width="2"/><rect x="${x}" y="${y + h * .35}" width="40" height="${h * .3}" fill="${band}" filter="url(#c06-paint)"/><ellipse cx="${x + 20}" cy="${y}" rx="20" ry="6" fill="#5A3A1C" stroke="${EDGE}" stroke-width="2"/>`;
  const crayon = (c, x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="0" y="0" width="128" height="18" rx="3" fill="${c}"/><path d="M128 1l18 8-18 8z" fill="${c}" style="filter:brightness(.8)"/><rect x="30" y="0" width="70" height="18" fill="rgba(255,253,248,.85)"/><path d="M36 4h58M36 14h58" stroke="${c}" stroke-width="2"/><rect x="0" y="0" width="128" height="18" rx="3" fill="none" stroke="rgba(0,0,0,.25)"/></g>`;
  const poms = [[24, 30, RED], [62, 22, ORANGE], [44, 62, NAVY], [84, 56, CREAM], [104, 26, RED]].map(([x, y, c], i) => `<circle class="pom" style="--i:${i}" cx="${x}" cy="${y}" r="15" fill="${c}"/>`).join('');

  const CRAFT = [
    `${svg('craft-chain', '0 0 1600 120', chain, 'xMidYMin slice')}
     <div class="craft-wall l">${drawing(`<circle cx="44" cy="40" r="16" stroke="${ORANGE}" stroke-width="5"/><path d="M44 12v-6M44 74v-6M16 40h-6M78 40h-6M24 20l-4-4M64 60l4 4M64 20l4-4M24 60l-4 4" stroke="${ORANGE}" stroke-width="4"/><path d="M94 112V74l26-22 26 22v38z" stroke="${RED}" stroke-width="5"/><path d="M114 112V94h12v18" stroke="${NAVY}" stroke-width="4"/><path d="M12 116c20-6 40 4 60-2s40 6 90-2" stroke="${NAVY}" stroke-width="4"/>`)}</div>
     <div class="craft-wall r">${drawing(`<path d="M30 110c0-30 10-46 26-46s26 16 26 46" stroke="${NAVY}" stroke-width="5"/><circle cx="56" cy="44" r="16" stroke="${RED}" stroke-width="5"/><path d="M56 70l-24 18M56 70l24 18" stroke="${NAVY}" stroke-width="4"/><path d="M110 104l14-50 14 50z" stroke="${ORANGE}" stroke-width="5"/><path d="M124 54V22l20 8-20 8" stroke="${RED}" stroke-width="4"/>`)}</div>
     <div class="scene-shelf">${svg('craft-shelf', '0 0 600 150', `
       ${roll(30, 80, 70, RED)}${roll(72, 80, 70, NAVY)}${roll(51, 14, 66, ORANGE)}<path d="M51 14l20-30 20 30z" fill="${RED}" filter="url(#c06-paint)" stroke="${EDGE}" stroke-width="2"/>
       <g class="bug">${[ORANGE, RED, NAVY, ORANGE, RED].map((c, i) => `<g class="hump" style="--i:${i}">${hump(170 + i * 42, c)}</g>`).join('')}
         <g class="hump" style="--i:5"><path d="M380 150v-34a28 28 0 0 1 56 0v34z" fill="url(#c06-kr)" stroke="${EDGE}" stroke-width="2"/><path d="M380 150v-34a28 28 0 0 1 56 0v34z" fill="${NAVY}" filter="url(#c06-paint)"/>
           <path d="M396 92c-4-14-14-20-22-30M420 92c4-14 14-20 22-30" fill="none" stroke="${ORANGE}" stroke-width="5" stroke-linecap="round" filter="url(#c06-fuzz)"/><circle cx="372" cy="60" r="8" fill="${RED}" filter="url(#c06-fuzz)"/><circle cx="444" cy="60" r="8" fill="${RED}" filter="url(#c06-fuzz)"/>
           <circle cx="398" cy="112" r="10" fill="#FFF" stroke="#222" stroke-width="1.2"/><circle cx="420" cy="112" r="10" fill="#FFF" stroke="#222" stroke-width="1.2"/><circle class="eye" cx="400" cy="115" r="4.5" fill="#111"/><circle class="eye" cx="422" cy="115" r="4.5" fill="#111"/></g></g>
       <g><path d="M500 60c6 30 2 60 0 90M520 60c-2 30 4 60 2 90M540 60c-8 30-4 60-6 90" fill="none" stroke="${NAVY}" stroke-width="4" filter="url(#c06-fuzz)"/>
         ${[[500, 52, ORANGE], [520, 40, RED], [540, 54, ORANGE]].map(([x, y, c]) => `<path d="${star(x, y, 15, 6, 6)}" fill="none" stroke="${c}" stroke-width="4" stroke-linejoin="round" filter="url(#c06-fuzz)"/>`).join('')}
         <path d="M486 96h70v54h-70z" fill="rgba(230,240,245,.35)" stroke="rgba(255,255,255,.6)" stroke-width="2"/><path d="M492 100v44" stroke="rgba(255,255,255,.7)" stroke-width="4"/></g>`)}</div>`,
    `<div class="scene-table"></div>
     ${svg('scene-obj lk-drop obj-crayons', '0 0 170 110', `${crayon(RED, 8, 14, 8)}${crayon(NAVY, 14, 50, -6)}${crayon(ORANGE, 4, 80, 3)}`)}
     ${svg('scene-obj lk-drop obj-glue', '0 0 100 100', `<circle cx="50" cy="50" r="36" fill="#F7F5EE" stroke="#BDB6A6" stroke-width="2"/><circle cx="50" cy="50" r="15" fill="${ORANGE}"/><circle cx="50" cy="50" r="5" fill="#C86418"/><path d="M80 64c8 6 10 16 4 22" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="6" stroke-linecap="round"/>`)}
     ${svg('scene-obj obj-poms', '0 0 130 90', `<g filter="url(#c06-fuzz)">${poms}</g>`)}
     ${svg('scene-obj lk-drop obj-pipe', '0 0 160 60', `<path d="M8 40c20-30 30 20 50-6s30 22 50-4 30 10 44-8" fill="none" stroke="${RED}" stroke-width="8" stroke-linecap="round" filter="url(#c06-fuzz)"/>`)}`,
    `<div class="scene-door"></div>${svg('craft-door-chain', '0 0 1600 60', `<g transform="translate(0 -30) scale(1 .7)">${chain}</g>`, 'xMidYMin slice')}<div class="scene-beam"></div>
     ${svg('scene-obj lk-drop obj-scraps', '0 0 160 90', `${cut('M6 20l40-12 8 30-36 14z', ORANGE)}${cut('M70 50l34-8 4 22-30 10z', NAVY)}${cut('M118 10l30 6-6 26-28-4z', '')}`)}`
  ];

  /* ---------- diorama: each part inside an open box ---------- */
  const layer = (i, body) => `<g class="layer" style="--i:${i}">${body}</g>`;
  const hang = (x, len, body) => `<g class="hang" style="--i:${x % 3}"><path d="M${x} 0v${len}" stroke="rgba(255,255,255,.55)" stroke-width="1.5"/>${body}</g>`;
  // hung things go in the sky along the top of the box; the cut-out scenery stands along the bottom
  const box = (back, art) => { const k = art.indexOf('<g class="layer"'); return `<div class="dio" style="--back:${back}"><div class="dio-back">${svg('dio-sky', '0 0 1600 260', art.slice(0, k), 'xMidYMin meet')}${svg('dio-ground', '0 300 1600 420', art.slice(k), 'xMidYMax meet')}</div>
      <i class="dio-wall w-t"></i><i class="dio-wall w-b"></i><i class="dio-wall w-l"></i><i class="dio-wall w-r"></i>
      <i class="dio-flap f-l"></i><i class="dio-flap f-r"></i></div>`; };
  const DIORAMA = [
    box(NAVY, `${hang(260, 120, cut(star(260, 150, 34, 14, 4), ORANGE))}${hang(520, 70, cut(star(520, 96, 24, 10, 4), CREAM))}${hang(1120, 90, cut('M1150 80a60 60 0 1 0 40 104A48 48 0 1 1 1150 80z', CREAM))}${hang(1380, 150, cut(star(1380, 176, 28, 12, 4), ORANGE))}
      ${layer(0, cut('M-20 720V520c200-80 420-90 640-20s460 40 640-30 300-20 380 10v260z', RED))}
      ${layer(1, cut('M-20 720V600h120v-80h70v-60h60v60h50v-120h90v140h80v-50h110v110h90v-90h70v-60h80v150h120v-70h90v-60h80v130h100v-100h80v100h120v-70h60v190z', ''))}
      ${layer(1, `<g filter="url(#c06-paint)" fill="${ORANGE}"><rect x="110" y="560" width="22" height="22"/><rect x="290" y="440" width="22" height="22"/><rect x="560" y="580" width="22" height="22"/><rect x="900" y="560" width="22" height="22"/><rect x="1230" y="520" width="22" height="22"/><rect x="1430" y="600" width="22" height="22"/></g>`)}
      ${layer(2, cut('M-20 720V660c260-40 600-50 820-20s520 30 820-10v90z', ORANGE))}`),
    box(ORANGE, `${layer(0, cut('M1080 520a180 180 0 0 1 360 0z', RED))}
      ${layer(1, cut('M-20 720V520c80-30 120 30 200 0s120-30 200 0 120 30 200 0 120-30 200 0 120 30 200 0 120-30 200 0 120 30 200 0 120-30 200 0v200z', NAVY))}
      ${layer(2, `${cut('M120 470h170l-30 50h-110z', '')}${cut('M200 470V330l70 120z', RED)}${cut('M196 470V340l-50 110z', CREAM)}`)}
      ${layer(2, cut('M-20 720V600c80-30 120 30 200 0s120-30 200 0 120 30 200 0 120-30 200 0 120 30 200 0 120-30 200 0 120 30 200 0 120-30 200 0v120z', CREAM))}`),
    box('#E9DFC8', `${hang(300, 90, cut('M240 150a30 30 0 0 1 16-38 40 40 0 0 1 74-8 32 32 0 0 1 48 34 24 24 0 0 1-8 34H250a22 22 0 0 1-10-22z', '#FFFDF8'))}${hang(1260, 60, cut('M1200 120a30 30 0 0 1 16-38 40 40 0 0 1 74-8 32 32 0 0 1 48 34 24 24 0 0 1-8 34h-120a22 22 0 0 1-10-22z', '#FFFDF8'))}
      ${layer(0, cut('M1320 620V400h-20v-90h170v90h-20v220z', ''))}${layer(0, cut('M1395 230a85 85 0 1 1 0 170a85 85 0 1 1 0-170z', ORANGE))}
      ${layer(1, `${cut('M90 640V400l240-160 240 160v240z', RED)}${cut('M260 640V500a70 70 0 0 1 140 0v140z', NAVY)}${cut('M170 420h70v70h-70z', CREAM)}`)}
      ${layer(2, cut('M-20 720V630c300-30 700-40 1000-10s500 20 640-10v110z', NAVY))}`)
  ];

  S.c06Looks = { props: PROPS, craft: CRAFT, diorama: DIORAMA };
})(window.Sandbox);
