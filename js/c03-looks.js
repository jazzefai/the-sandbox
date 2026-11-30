/* 03 · three trial looks for the twist, chosen with ?look=fold|light|type (the default look is unchanged):
   'fold'  each briefing is the same findings sheet folded so the inconvenient rows tuck underneath;
           the reveal unfolds it, crease and all, to show what was folded away.
   'light' the briefings lie on a light table as tinted acetate over the findings sheet, with black strips
           over the rows each one hides; the reveal switches the light on and peels the strips off.
   'type'  the briefings are letterpress proofs, and the evidence is the printer's type case both were set
           from; the reveal slides the case in and tags each piece of type with the proof that used it.
   Everything added here is decoration (aria-hidden): the briefings and the evidence table keep their text. */
(function (S) {
  'use strict';
  const ROWS = [['Employee satisfaction', '61% → 84%'], ['Sick days', '−18%'], ['Overall output', '−2%'],
    ['Customer wait times', '+15%'], ['Overtime costs', '+12%'], ['Employees preferring continuation', '72%']];
  const USED = [[0, 1, 2, 5], [2, 3, 4, 5]]; // the rows each briefing drew on
  const OMIT = [[3, 4], [0, 1]];             // the rows each briefing left out
  const REFRAMED = [[2, '“98% of previous output”'], [5, '“more than one in four did not express a preference”']];
  const row = (i) => `<li><span>${ROWS[i][0]}</span><b>${ROWS[i][1]}</b></li>`;

  const fold = (root) => {
    S.$$(root, '.briefing').forEach((b, side) => {
      const [ri, as] = REFRAMED[side];
      b.insertAdjacentHTML('beforeend', `<div class="c3-fold" aria-hidden="true"><div class="c3-fold-in"><div class="c3-flap">
        <p class="c3-flap-h">Folded under</p><ul>${OMIT[side].map(row).join('')}</ul>
        <p class="c3-flap-r"><span>Reworded</span> ${ROWS[ri][0].toLowerCase()} ${ROWS[ri][1]}, as ${as}</p></div></div></div>`);
    });
  };

  const light = (root) => {
    S.$$(root, '.briefing').forEach((b, side) => {
      b.insertAdjacentHTML('beforeend', `<div class="c3-sheet" aria-hidden="true"><ul>${ROWS.map((r, i) => `<li class="${OMIT[side].includes(i) ? 'is-out' : ''}" style="--k:${i}"><span>${r[0]}</span><b>${r[1]}</b><i class="c3-strip"></i></li>`).join('')}</ul><i class="c3-film"></i></div>`);
    });
  };

  const type = (root) => {
    S.$$(root, '.briefing-tag').forEach((t, side) => t.insertAdjacentHTML('beforeend', `<span class="c3-proof" aria-hidden="true">Proof ${side ? 'B' : 'A'}</span>`));
    S.$$(root, '.evidence tbody tr').forEach((tr, i) => {
      const tags = [0, 1].filter((s) => USED[s].includes(i)).map((s) => `<i class="c3-tag c3-tag-${s ? 'b' : 'a'}">${s ? 'B' : 'A'}</i>`).join('');
      S.$(tr, 'th').insertAdjacentHTML('beforeend', `<span class="c3-used" aria-hidden="true" style="--k:${i}">${tags || '<i class="c3-tag c3-tag-none">unused</i>'}</span>`);
    });
  };

  S.c03Looks = { fold, light, type };
})(window.Sandbox);
