// The savings goals: each goal card has a monthly contribution slider, and
// the projected finish date is recomputed from November 2026 on every move.

import { GOALS } from './data.js';
import { finishLabel, rupiah } from './format.js';

const START_YEAR = 2026;
const START_MONTH = 10; // November, 0-based

export function initGoals() {
  GOALS.forEach((goal) => {
    const card = document.querySelector(`[data-goal="${goal.id}"]`);
    if (!card) return;
    const slider = card.querySelector('input[type="range"]');
    const monthlyOut = card.querySelector('.goal-monthly');
    const finishOut = card.querySelector('.goal-finish');
    const remaining = goal.target - goal.saved;

    function update() {
      const monthly = Number(slider.value);
      monthlyOut.textContent = rupiah(monthly);
      if (monthly <= 0) {
        finishOut.textContent = 'naikkan iuran supaya ada tanggal selesainya';
        return;
      }
      const months = Math.ceil(remaining / monthly);
      finishOut.textContent = 'selesai sekitar ' + finishLabel(START_YEAR, START_MONTH, months) + ' (' + months + ' bulan lagi)';
    }

    slider.addEventListener('input', update);
    update();
  });
}
