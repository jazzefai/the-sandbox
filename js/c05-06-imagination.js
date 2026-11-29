/* 05 · The Impossible Object and 06 · Who Made the Rules?
   Human imagination. No technology required to play: each has a printable version. */
(function (S) {
  'use strict';

  const OBJECT = {
    id: '05',
    movements: [
      { n: '01', title: 'The invitation', html: () => `
        <p>Tomorrow morning, a mysterious shop opens in your neighborhood.</p>
        <p>It sells ordinary objects with extraordinary abilities.</p>
        <div class="vitrines">
          <figure class="vitrine">${S.art.keyPlan()}<figcaption><strong>The Second Chance Key</strong><span>Opens any door you once decided not to walk through.</span></figcaption></figure>
          <figure class="vitrine">${S.art.bottlePlan()}<figcaption><strong>The Memory Bottle</strong><span>Captures the feeling of a moment so you can experience it again.</span></figcaption></figure>
          <figure class="vitrine">${S.art.telephonePlan()}<figcaption><strong>The Unspoken Telephone</strong><span>Lets you hear what someone wanted to say but never did.</span></figcaption></figure>
        </div>
        <p>The shopkeeper has reserved an empty shelf for you.</p>
        <p class="pull">You can put anything on it, provided it doesn't already exist.</p>
        <div class="empty-shelf" aria-hidden="true"><span></span></div>` },
      { n: '02', title: 'The invention', html: () => `
        <p>Look at an ordinary object around you.</p>
        <p>Give it an impossible ability that would make you genuinely want to own it.</p>
        <p>Imagine holding it, using it, and experiencing what it makes possible.</p>
        <p class="pull">Give it a name when you're ready.</p>` },
      { n: '03', title: 'The plot twist', html: () => `
        <p>Your invention has sold a million units.</p>
        <p>But people are using it for something you never intended.</p>
        <p class="pull">What are they doing with it?</p>
        <p>You now have the opportunity to reinvent your invention—or embrace what it has unexpectedly become.</p>` }
    ],
    showTell: '<strong>Your show-and-tell:</strong> Introduce your object as though it actually exists.'
  };

  const RULES = {
    id: '06',
    movements: [
      { n: '01', title: 'The invitation', html: () => `
        <p>Imagine visiting a world almost identical to ours, with a few peculiar differences.</p>
        <div class="decrees">
          <figure class="decree">${S.art.classroom()}<figcaption>In this world, children interview adults before deciding whether to accept them as teachers.</figcaption></figure>
          <figure class="decree">${S.art.restaurant()}<figcaption>Restaurants have menus of conversations instead of meals.</figcaption></figure>
          <figure class="decree">${S.art.birthday()}<figcaption>On your birthday, you give presents to the people who helped you become who you are.</figcaption></figure>
        </div>
        <p>None of these arrangements violates the laws of physics.</p>
        <p class="pull">We simply organized our world differently.</p>` },
      { n: '02', title: 'The rebellion', html: () => `
        <p>You've been granted temporary authority over one aspect of human life.</p>
        <p>It could be something as small as an elevator ride or as consequential as an entire education system.</p>
        <p class="pull">Choose one familiar rule and suspend it.</p>
        <p>Spend a little time imagining how people would live without it.</p>` },
      { n: '03', title: 'The plot twist', html: () => `
        <p>Someone approaches you and says:</p>
        <blockquote class="pull"><p><em>“I actually needed that rule.”</em></p></blockquote>
        <p>Imagine who that person might be and why the rule mattered to them.</p>
        <p>You still have the authority to redesign the experience.</p>
        <p class="pull">What rule, if any, would you establish now?</p>` }
    ],
    showTell: "<strong>Your show-and-tell:</strong> Describe the world you've redesigned and the rule you've decided is worth having."
  };

  function imaginationView(def) {
    return function render(root) {
      const store = S.store('c' + def.id, { step: 1 });
      const st = store.data;
      const body = `
        <aside class="screen-free" aria-label="Screen-free option">
          <p><strong>No technology required.</strong> Read the invitation, then put your device away. Prefer paper?
          <a href="#/${def.id}/print">Open the printable version</a>.</p>
        </aside>
        ${def.movements.map((m, i) => `
          ${i > 0 ? S.nextTpl(i + 1, `Turn to ${m.n} · ${m.title}`) : ''}
          ${S.stepTpl(i + 1, m.title, m.html(), { label: m.n, cls: 'movement' })}`).join('')}
        <p class="show-tell" data-showtell>${def.showTell}</p>`;
      root.innerHTML = S.shellTpl(def.id, body);
      if (def.id === '05') {
        // The drawing sheet's filled-in title block and Patent pending stamp. Decorative.
        const head = S.$(root, '.ch-head');
        head.classList.add('bp');
        head.insertAdjacentHTML('beforeend', `
          <div class="bp-block" aria-hidden="true">
            <span><i>Drawing №</i>05</span><span><i>Sheet</i>1 of 1</span>
            <span><i>Scale</i>None</span><span><i>Drawn by</i>You</span>
            <b class="bp-stamp">Patent pending</b>
          </div>`);
      }
      if (def.id === '06') {
        /* 06 opens on a hand-built clubhouse: a hand-lettered cardboard sign over two painted cardboard doors in
           plywood frames. The doors start just ajar, light spilling through, and swing open as you scroll to show
           the question painted on the back wall inside. The sign and doors are decorative (aria-hidden); the h1
           keeps the title and question for screen readers. Motion off: the doors are already open. */
        const head = S.$(root, '.ch-head');
        head.classList.add('club');
        const h1 = S.$(head, 'h1');
        S.$(h1, '.ch-title').classList.add('sr-only');
        const tagline = S.$(head, '.ch-tagline');
        // painted shapes, in the clubhouse's manner: big half-circles and arcs in three colours on cream
        const RED = '#C8332B', ORANGE = '#EE7C2D', NAVY = '#00225A', CREAM = '#F2E8D5';
        const paint = (shapes) => `<svg class="club-paint" viewBox="0 0 200 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><g filter="url(#c06-paint)">${shapes}</g></svg>`;
        const doorL = paint(`<rect width="200" height="400" fill="${CREAM}"/><path d="M0 0h200v150A150 150 0 0 1 50 0z" fill="${NAVY}"/><path d="M0 150h120a120 120 0 0 1-120 120z" fill="${ORANGE}"/><path d="M0 270h200v130H0z" fill="${RED}"/><path d="M200 400V250a90 90 0 0 0-90 90v60z" fill="${ORANGE}"/>`);
        const doorR = paint(`<rect width="200" height="400" fill="${ORANGE}"/><path d="M200 0v260A170 170 0 0 1 30 90V0z" fill="${RED}"/><circle cx="60" cy="300" r="70" fill="${CREAM}"/><path d="M0 400v-60a60 60 0 0 1 60 60z" fill="${NAVY}"/><path d="M200 330v70h-70a70 70 0 0 1 70-70z" fill="${CREAM}"/>`);
        const door = (side, art) => `<div class="club-door club-door-${side}" aria-hidden="true"><div class="club-panel">${art}<span class="club-tape t1"></span><span class="club-tape t2"></span><span class="club-handle"></span></div></div>`;
        const front = document.createElement('div');
        front.className = 'club-front';
        front.innerHTML = `
          <svg class="club-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
            <filter id="c06-brush" x="-5%" y="-20%" width="110%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.035 0.08" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4"/></filter>
            <filter id="c06-paint" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.5" result="d"/><feTurbulence type="fractalNoise" baseFrequency="0.35 0.02" numOctaves="2" seed="2" result="b"/><feColorMatrix in="b" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.55 1.2" result="m"/><feComposite in="d" in2="m" operator="in"/></filter>
          ${S.c06LookDefs || ''}</defs></svg>
          <div class="club-sign" aria-hidden="true"><span>Who made the rules?</span></div>
          <div class="club-doorway">
            <div class="club-inside"><span class="club-lamp" aria-hidden="true"></span></div>
            ${door('l', doorL)}${door('r', doorR)}
          </div>`;
        h1.replaceWith(front);
        S.$(front, '.club-inside').appendChild(h1);
        if (tagline) S.$(front, '.club-inside').appendChild(tagline);
        /* Inside, each movement is one corner of the clubhouse: its words are rearranged onto paper in the
           scene (wrappers only; reading order is unchanged) over a decorative full-width backdrop. */
        const KRAFT = '<pattern id="c06-kraft" patternUnits="userSpaceOnUse" width="384" height="384"><image href="img/cardboard.jpg?v=1" width="384" height="384"/></pattern>';
        const models = `<svg class="scene-models" viewBox="0 0 600 150" aria-hidden="true" focusable="false"><defs>${KRAFT}</defs>
          <g fill="url(#c06-kraft)" stroke="rgba(60,30,5,.45)" stroke-width="1.2">
            <path d="M40 150V92l42-38 42 38v58z"/><path d="M124 92l20 10v48h-20z"/>
            <path d="M196 150V44l16-26 16 26v106z"/>
            <path d="M286 150V102a42 42 0 0 1 84 0v48h-20v-44a22 22 0 0 0-44 0v44z"/>
            <path d="M424 150v-26h26v-25h26V74h26v76z"/>
          </g>
          <g fill="rgba(30,14,2,.3)"><path d="M124 92l20 10v48h-20z"/><path d="M212 18l16 26v106h-16z"/><path d="M476 74h26v76h-26z"/></g>
          <path d="M82 54l42 38M82 54L40 92" stroke="${RED}" stroke-width="5" fill="none"/>
          <circle cx="328" cy="118" r="6" fill="${ORANGE}"/>
          <g><rect x="540" y="96" width="38" height="54" fill="url(#c06-kraft)" stroke="rgba(60,30,5,.45)"/><path d="M548 96l-4-30M558 96l2-36M568 96l6-28" stroke-width="5" stroke-linecap="round" fill="none" stroke="${NAVY}"/><path d="M558 96l2-36" stroke="${RED}" stroke-width="5" stroke-linecap="round"/><path d="M568 96l6-28" stroke="${ORANGE}" stroke-width="5" stroke-linecap="round"/></g>
        </svg>`;
        const cup = `<svg class="scene-obj obj-cup" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><defs>${KRAFT.replace('c06-kraft', 'c06-kraft2')}</defs><circle cx="50" cy="50" r="44" fill="url(#c06-kraft2)" stroke="rgba(60,30,5,.5)" stroke-width="2"/><circle cx="50" cy="50" r="36" fill="#5A3A1C"/><circle cx="38" cy="42" r="8" fill="${RED}"/><circle cx="58" cy="36" r="8" fill="${NAVY}"/><circle cx="60" cy="58" r="8" fill="${ORANGE}"/><circle cx="40" cy="62" r="8" fill="#F2E8D5"/><circle cx="38" cy="42" r="2.5" fill="#222"/><circle cx="58" cy="36" r="2.5" fill="#222"/><circle cx="60" cy="58" r="2.5" fill="#222"/><circle cx="40" cy="62" r="2.5" fill="#222"/></svg>`;
        const tape = `<svg class="scene-obj obj-tape" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><path fill-rule="evenodd" d="M50 4a46 46 0 1 1 0 92a46 46 0 1 1 0-92zm0 24a22 22 0 1 0 0 44a22 22 0 1 0 0-44z" fill="#E9DDBF" stroke="rgba(120,90,40,.5)"/><circle cx="50" cy="50" r="24" fill="none" stroke="#B98A58" stroke-width="5"/></svg>`;
        const scissors = `<svg class="scene-obj obj-scissors" viewBox="0 0 160 70" aria-hidden="true" focusable="false"><path d="M62 30L158 22L66 40z" fill="#B9BEC4" stroke="#7D8288"/><path d="M62 40L158 48L66 30z" fill="#D4D8DC" stroke="#7D8288"/><circle cx="64" cy="35" r="3" fill="#555"/><ellipse cx="30" cy="20" rx="24" ry="15" fill="none" stroke="${ORANGE}" stroke-width="9"/><ellipse cx="30" cy="51" rx="24" ry="15" fill="none" stroke="${ORANGE}" stroke-width="9"/></svg>`;
        const wrap = (nodes, cls) => { if (!nodes.length) return null; const w = document.createElement('div'); w.className = cls; nodes[0].before(w); nodes.forEach((n) => w.appendChild(n)); return w; };
        const scenes = S.$$(root, '.step.movement');
        const BG = [`<div class="scene-shelf">${models}</div>`, `<div class="scene-table"></div>${cup}${tape}${scissors}`, '<div class="scene-door"></div><div class="scene-beam"></div>'];
        // trial looks for the scene art, chosen with ?look=props|craft|diorama (see js/c06-looks.js)
        const look = new URLSearchParams(location.search).get('look');
        const LOOK = S.c06Looks && S.c06Looks[look];
        root.classList.remove('look-props', 'look-craft', 'look-diorama');
        if (LOOK) { root.classList.add(`look-${look}`); LOOK.forEach((h, i) => { BG[i] = h; }); }
        scenes.forEach((st, i) => {
          const kids = [...st.children];
          if (i === 0) {
            const d = kids.findIndex((k) => k.classList.contains('decrees'));
            wrap(kids.slice(0, d), 'scene-sign'); wrap(kids.slice(d + 1), 'scene-note');
          } else if (i === 1) {
            wrap(kids, 'scene-paper');
          } else {
            const q = kids.findIndex((k) => k.tagName === 'BLOCKQUOTE');
            wrap(kids.slice(0, q), 'scene-card'); wrap(kids.slice(q + 1), 'scene-paper');
          }
          st.classList.add('scene', `scene-${i + 1}`);
          st.insertAdjacentHTML('afterbegin', `<div class="scene-bg scene-bg-${i + 1}" aria-hidden="true">${BG[i] || ''}</div>`);
        });
        // each scene's art plays once as you arrive at it (.is-here); with motion off it simply shows
        if (S.reducedMotion() || !window.IntersectionObserver) scenes.forEach((st) => st.classList.add('is-here'));
        else { const here = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-here'); here.unobserve(e.target); } }), { threshold: 0.3 }); scenes.forEach((st) => here.observe(st)); }
        // the show-and-tell happens on the clubhouse's little stage; its curtains part as you arrive
        const tell = S.$(root, '[data-showtell]');
        tell.insertAdjacentHTML('beforebegin', '<div class="club-stage"><span class="club-curtain" aria-hidden="true"></span><div class="club-backdrop"><span class="club-star" aria-hidden="true"></span></div><span class="club-curtain" aria-hidden="true"></span></div>');
        const stage = S.$(root, '.club-stage');
        S.$(stage, '.club-backdrop').appendChild(tell);
        if (S.reducedMotion() || !window.IntersectionObserver) stage.classList.add('is-open');
        else new IntersectionObserver((es, io) => es.forEach((e) => { if (e.isIntersecting) { setTimeout(() => stage.classList.add('is-open'), 300); io.disconnect(); } }), { threshold: 0.45 }).observe(stage);
        const L = S.$(front, '.club-door-l'), R = S.$(front, '.club-door-r');
        const inside = S.$(front, '.club-inside');
        const set = (p) => { const a = (14 + 94 * p).toFixed(1); L.style.transform = `rotateY(${-a}deg)`; R.style.transform = `rotateY(${a}deg)`; inside.style.setProperty('--reveal', Math.min(1, Math.max(0, (p - .12) * 2.2)).toFixed(3)); }; // the lettering inside comes up as the doors open
        if (S.reducedMotion()) set(1);
        else {
          let ticking = false;
          const onScroll = () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
              ticking = false;
              if (!head.isConnected) { window.removeEventListener('scroll', onScroll); return; }
              const p = Math.max(0, Math.min(1, window.scrollY / (head.offsetHeight * 0.45)));
              set(p * p * (3 - 2 * p));
            });
          };
          window.addEventListener('scroll', onScroll, { passive: true });
          onScroll();
        }
      }
      const save = () => store.save();
      const updateSteps = S.bindSteps(root, st, save);
      const showTell = S.$(root, '[data-showtell]');
      const sync = () => { showTell.hidden = st.step < def.movements.length; };
      S.$$(root, '[data-next]').forEach((b) => b.addEventListener('click', sync));
      S.bindClear(root, store, () => render(root));
      updateSteps(); sync();
    };
  }

  function printSection(def) {
    const c = S.byId(def.id);
    return `
      <article class="print-sheet" aria-labelledby="ps-${def.id}">
        <p class="ps-meta">The Sandbox · ${c.id} · ${S.esc(c.medium)} · ${S.esc(c.verb)}</p>
        <h2 id="ps-${def.id}" class="ps-title">${S.esc(c.title)}</h2>
        <p class="ps-tagline">${S.esc(c.tagline)}</p>
        <p class="ps-question">${S.esc(c.question)}</p>
        ${def.movements.map((m) => `
          <section class="ps-movement">
            <h3><span>${m.n}</span> · ${m.title}</h3>
            ${m.html()}
          </section>`).join('')}
        <p class="show-tell">${def.showTell}</p>
        <p class="ps-foot">No technology required. Read the invitation, then put your device away.</p>
      </article>`;
  }

  function printView(defs) {
    return function (root) {
      root.innerHTML = `
        <div class="print-controls">
          <p><a href="#/${defs.length === 1 ? defs[0].id : ''}">${defs.length === 1 ? S.esc(defs[0].id + ' · ' + S.byId(defs[0].id).title) : 'The six challenges'}</a></p>
          <p><button type="button" class="btn btn-primary" data-print>Print this</button></p>
          <p class="hint">Prints in black and white. Each challenge starts on a new page.</p>
        </div>
        <h1 class="sr-only" tabindex="-1">Printable challenges</h1>
        ${defs.map(printSection).join('')}`;
      S.$(root, '[data-print]').addEventListener('click', () => window.print());
    };
  }

  S.views['05'] = imaginationView(OBJECT);
  S.views['06'] = imaginationView(RULES);
  S.views['05/print'] = printView([OBJECT]);
  S.views['06/print'] = printView([RULES]);
  S.views['print'] = printView([OBJECT, RULES]);
})(window.Sandbox);
