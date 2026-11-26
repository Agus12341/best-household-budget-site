// The monthly view: a month selector with a short note per month, and the
// six-month bar chart of spending against savings.

import { MONTHS } from './data.js';
import { escapeHtml, pct, rupiah } from './format.js';
import { drawBars } from './charts.js';

export function initMonths() {
  const pick = document.getElementById('month-pick');
  if (!pick) return;
  const detail = document.getElementById('month-detail');

  function show(index) {
    const m = MONTHS[index];
    const saved = m.income - m.spending;
    detail.innerHTML = `<h2>${escapeHtml(m.label)}</h2>
      <p>Pemasukan ${rupiah(m.income)}, belanja ${rupiah(m.spending)}, tabungan
      <strong>${rupiah(saved)}</strong> (${pct(saved, m.income)} dari pemasukan).</p>
      <p class="muted">${escapeHtml(m.note)}</p>`;
    document.querySelectorAll('[data-month]').forEach((row) => {
      row.classList.toggle('selected', Number(row.dataset.month) === index);
    });
  }

  pick.addEventListener('change', () => show(Number(pick.value)));
  show(MONTHS.length - 1);

  const canvas = document.getElementById('month-bars');
  if (canvas) {
    drawBars(canvas, MONTHS.map((m) => ({
      label: m.label.split(' ')[0].slice(0, 3),
      values: [m.spending, m.income - m.spending],
    })), { padLeft: 76 });
  }
}
