/* 06 · each corner of the clubhouse is a diorama: the part sits inside an open cardboard box whose side flaps
   swing open as you arrive, with cut-out scenery that rises up and hung stars and clouds that sway.
   Everything here is decoration (aria-hidden by its container). */
(function (S) {
  'use strict';
  const RED = '#C8332B', ORANGE = '#EE7C2D', NAVY = '#00225A', CREAM = '#F2E8D5', EDGE = '#8A6236';

  // shared defs: cardboard texture and rough scissor-cut edges
  S.c06DioramaDefs = `
    <pattern id="c06-kr" patternUnits="userSpaceOnUse" width="384" height="384"><image href="img/cardboard.jpg?v=1" width="384" height="384"/></pattern>
    <filter id="c06-cut" x="-6%" y="-6%" width="112%" height="112%"><feTurbulence type="turbulence" baseFrequency="0.09" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2"/></filter>`;

  const svg = (cls, vb, body, par) => `<svg class="${cls}" viewBox="${vb}"${par ? ` preserveAspectRatio="${par}"` : ''} aria-hidden="true" focusable="false">${body}</svg>`;
  // a piece of cut cardboard: the corrugated edge shows round the cut, poster paint on top lets the brown show through
  const cut = (d, color) => `<g filter="url(#c06-cut)"><path d="${d}" fill="url(#c06-kr)" stroke="${EDGE}" stroke-width="3.5" stroke-linejoin="round"/>${color ? `<path d="${d}" fill="${color}" filter="url(#c06-paint)"/>` : ''}</g>`;
  const star = (cx, cy, ro, ri, n) => 'M' + Array.from({ length: n * 2 }, (_, k) => { const a = Math.PI * k / n - Math.PI / 2, r = k % 2 ? ri : ro; return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`; }).join('L') + 'z';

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

  S.c06Diorama = DIORAMA;
})(window.Sandbox);
