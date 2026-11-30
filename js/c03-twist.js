/* 03 · the twist. Each briefing is the same findings sheet with the inconvenient rows folded under;
   the reveal unfolds it to show what was folded away and what was reworded. The evidence then reads as the
   type case both briefings were set from, each row tagged with the briefing that used it.
   Everything added here is decoration (aria-hidden): the briefings and the evidence table keep their text. */
(function (S) {
  'use strict';
  const ROWS = [['Employee satisfaction', '61% → 84%'], ['Sick days', '−18%'], ['Overall output', '−2%'],
    ['Customer wait times', '+15%'], ['Overtime costs', '+12%'], ['Employees preferring continuation', '72%']];
  const USED = [[0, 1, 2, 5], [2, 3, 4, 5]]; // the rows each briefing drew on
  const OMIT = [[3, 4], [0, 1]];             // the rows each briefing left out
  const REFRAMED = [[2, '“98% of previous output”'], [5, '“more than one in four did not express a preference”']];
  const row = (i) => `<li><span>${ROWS[i][0]}</span><b>${ROWS[i][1]}</b></li>`;

  /* Grab the folded-under edge and pull down: the sheet tilts toward you and the flap swings open with the
     pointer. Let go past halfway and the briefing stays unfolded, which is the reveal. Until a recommendation
     is chosen it only gives a little, then springs back. A click or Enter does the same as a full pull. */
  const pullable = (root, card) => {
    const pull = S.$(card, '.c3-pull'), fold = S.$(card, '.c3-fold'), flap = S.$(card, '.c3-flap');
    const revealBtn = S.$(root, '[data-reveal]');
    const decided = () => !!S.$(root, 'input[name="rec"]:checked');
    const reveal = () => { root.dataset.pulled = '1'; revealBtn.click(); delete root.dataset.pulled; };
    const note = S.$(pull, 'span');
    const label = () => { note.textContent = decided() ? 'Pull to unfold ↓' : 'Choose a recommendation below, then pull ↓'; };
    S.$$(root, 'input[name="rec"]').forEach((r) => r.addEventListener('change', label));
    label();
    const nudge = () => { // pulled too early: say so right at the fold, not only down by the button
      card.classList.remove('is-nudged'); void card.offsetWidth; card.classList.add('is-nudged');
      setTimeout(() => card.classList.remove('is-nudged'), 1400);
    };
    let start = null, p = 0, moved = false;
    const set = (q) => {
      p = q;
      fold.style.gridTemplateRows = `${q.toFixed(3)}fr`;
      flap.style.transform = `rotateX(${(-180 * (1 - q)).toFixed(1)}deg)`;
      flap.style.setProperty('--show', Math.max(0, Math.min(1, (q - 0.45) * 4)).toFixed(2));
      card.style.rotate = `x ${(Math.sin(q * Math.PI) * 14).toFixed(1)}deg`; // lift the bottom edge to peek under
    };
    const clear = () => {
      card.classList.remove('is-pulling');
      requestAnimationFrame(() => { // let the transitions carry on from wherever the pull left off
        fold.style.gridTemplateRows = ''; flap.style.transform = ''; flap.style.removeProperty('--show'); card.style.rotate = '';
      });
    };
    pull.addEventListener('pointerdown', (e) => {
      if (e.button) return;
      start = e.clientY; moved = false; p = 0;
      pull.setPointerCapture(e.pointerId);
      card.classList.add('is-pulling');
      e.preventDefault();
    });
    pull.addEventListener('pointermove', (e) => {
      if (start === null) return;
      const dy = Math.max(0, e.clientY - start);
      if (dy > 4) moved = true;
      const full = Math.max(80, flap.offsetHeight * 1.1);
      let q = Math.min(1, dy / full);
      if (!decided()) q = 0.16 * (1 - Math.exp(-q * 5)); // not yet: the paper resists
      set(q);
    });
    const end = () => {
      if (start === null) return;
      start = null;
      const open = p > 0.45 && decided();
      clear();
      if (open) reveal();
      else if (moved && !decided()) { nudge(); revealBtn.click(); } // also shows and announces "Choose a recommendation first."
    };
    pull.addEventListener('pointerup', end);
    pull.addEventListener('pointercancel', end);
    pull.addEventListener('lostpointercapture', end);
    pull.addEventListener('click', () => { if (moved) { moved = false; return; } if (!decided()) nudge(); reveal(); });
  };

  S.c03Twist = (root) => {
    root.classList.add('c03-twist');
    S.$$(root, '.briefing').forEach((b, side) => {
      const [ri, as] = REFRAMED[side];
      b.insertAdjacentHTML('beforeend', `<div class="c3-fold" aria-hidden="true"><div class="c3-fold-in"><div class="c3-flap">
        <p class="c3-flap-h">Folded under</p><ul>${OMIT[side].map(row).join('')}</ul>
        <p class="c3-flap-r"><span>Reworded</span> ${ROWS[ri][0].toLowerCase()} ${ROWS[ri][1]}, as ${as}</p></div></div></div>
        <button type="button" class="c3-pull" aria-label="Unfold Briefing ${side ? 'B' : 'A'} to see what was folded under. This reveals the original evidence."><span aria-hidden="true">Pull to unfold ↓</span></button>`);
      pullable(root, b);
    });
    S.$$(root, '.evidence tbody tr').forEach((tr, i) => {
      const tags = [0, 1].filter((s) => USED[s].includes(i)).map((s) => `<i class="c3-tag c3-tag-${s ? 'b' : 'a'}">${s ? 'B' : 'A'}</i>`).join('');
      S.$(tr, 'th').insertAdjacentHTML('beforeend', `<span class="c3-used" aria-hidden="true" style="--k:${i}">${tags || '<i class="c3-tag c3-tag-none">unused</i>'}</span>`);
    });
  };
})(window.Sandbox);
