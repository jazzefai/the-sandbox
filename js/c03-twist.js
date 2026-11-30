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

  S.c03Twist = (root) => {
    root.classList.add('c03-twist');
    S.$$(root, '.briefing').forEach((b, side) => {
      const [ri, as] = REFRAMED[side];
      b.insertAdjacentHTML('beforeend', `<div class="c3-fold" aria-hidden="true"><div class="c3-fold-in"><div class="c3-flap">
        <p class="c3-flap-h">Folded under</p><ul>${OMIT[side].map(row).join('')}</ul>
        <p class="c3-flap-r"><span>Reworded</span> ${ROWS[ri][0].toLowerCase()} ${ROWS[ri][1]}, as ${as}</p></div></div></div>`);
    });
    S.$$(root, '.evidence tbody tr').forEach((tr, i) => {
      const tags = [0, 1].filter((s) => USED[s].includes(i)).map((s) => `<i class="c3-tag c3-tag-${s ? 'b' : 'a'}">${s ? 'B' : 'A'}</i>`).join('');
      S.$(tr, 'th').insertAdjacentHTML('beforeend', `<span class="c3-used" aria-hidden="true" style="--k:${i}">${tags || '<i class="c3-tag c3-tag-none">unused</i>'}</span>`);
    });
  };
})(window.Sandbox);
