// The budget planner: editable income and category amounts, live totals,
// a 50/30/20 comparison and a plain verdict. State lives in this module
// and is rebuilt from the page inputs on every change.

import { CATEGORIES, BUCKETS, PRESETS } from './data.js';
import { rupiah, pct } from './format.js';
import { drawHbars } from './charts.js';

function readNumber(input) {
  const n = Number(input.value);
  return Number.isFinite(n) && n >= 0 ? Math.round(n) : 0;
}

function bucketTotals(amounts) {
  const totals = { need: 0, want: 0, save: 0 };
  CATEGORIES.forEach((c) => {
    totals[c.bucket] += amounts[c.id] || 0;
  });
  return totals;
}

function verdictText(income, total, buckets) {
  if (income <= 0) return 'Isi dulu penghasilan bulanannya, supaya perencana bisa menghitung.';
  if (total > income) {
    return 'Rencana ini melebihi penghasilan sebesar ' + rupiah(total - income) + '. Turunkan satu pos besar, biasanya tempat tinggal atau makan, sampai sisanya nol atau positif.';
  }
  const needShare = (100 * buckets.need) / income;
  const saveShare = (100 * buckets.save) / income;
  if (saveShare >= 20) {
    return 'Bagus: tabungan sudah ' + pct(buckets.save, income) + ' dari penghasilan, di atas patokan 20 persen. Sisa ' + rupiah(income - total) + ' belum dialokasikan.';
  }
  if (needShare > 60) {
    return 'Kebutuhan ' + pct(buckets.need, income) + ' dari penghasilan, di atas patokan 50 persen. Itu wajar untuk keluarga dengan anak, tapi tabungan cuma ' + pct(buckets.save, income) + ': coba sisihkan tabungan di awal bulan sebelum belanja.';
  }
  return 'Seimbang. Sisa ' + rupiah(income - total) + ' belum dialokasikan; pindahkan ke tabungan kalau tidak ada keperluan lain.';
}

function renderBuckets(income, buckets) {
  const host = document.getElementById('buckets-out');
  host.innerHTML = Object.keys(BUCKETS).map((key) => {
    const b = BUCKETS[key];
    const actual = income ? (100 * buckets[key]) / income : 0;
    const mark = actual <= b.target ? 'di bawah patokan' : 'di atas patokan';
    return `<p class="bucket-line"><strong>${b.label}:</strong> ${rupiah(buckets[key])} (${pct(buckets[key], income)}) -
      patokan ${b.target}% - ${mark}</p>`;
  }).join('');
  const canvas = document.getElementById('hbars');
  if (canvas) {
    drawHbars(canvas, Object.keys(BUCKETS).map((key) => ({
      label: BUCKETS[key].label,
      value: buckets[key],
      color: BUCKETS[key].color,
    })));
  }
}

export function initPlanner() {
  const incomeInput = document.getElementById('in-income');
  if (!incomeInput) return;

  function collect() {
    const amounts = {};
    CATEGORIES.forEach((c) => {
      const input = document.getElementById('in-' + c.id);
      amounts[c.id] = input ? readNumber(input) : 0;
    });
    return amounts;
  }

  function recalc() {
    const income = readNumber(incomeInput);
    const amounts = collect();
    const total = Object.values(amounts).reduce((s, v) => s + v, 0);
    const buckets = bucketTotals(amounts);
    document.getElementById('total-out').textContent = rupiah(total);
    const left = document.getElementById('left-out');
    left.textContent = (income - total < 0 ? '- ' : '') + rupiah(Math.abs(income - total));
    left.classList.toggle('over', total > income);
    document.getElementById('verdict').textContent = verdictText(income, total, buckets);
    renderBuckets(income, buckets);
  }

  CATEGORIES.forEach((c) => {
    const num = document.getElementById('in-' + c.id);
    const range = document.getElementById('range-' + c.id);
    num.addEventListener('input', () => {
      range.value = String(Math.min(readNumber(num), 5000000));
      recalc();
    });
    range.addEventListener('input', () => {
      num.value = range.value;
      recalc();
    });
  });
  incomeInput.addEventListener('input', recalc);

  document.querySelectorAll('[data-preset]').forEach((button) => {
    button.addEventListener('click', () => {
      const preset = PRESETS[button.dataset.preset];
      if (!preset) return;
      incomeInput.value = String(preset.income);
      CATEGORIES.forEach((c) => {
        const num = document.getElementById('in-' + c.id);
        const range = document.getElementById('range-' + c.id);
        num.value = String(preset.amounts[c.id] || 0);
        range.value = String(Math.min(preset.amounts[c.id] || 0, 5000000));
      });
      document.querySelectorAll('[data-preset]').forEach((b) => b.classList.remove('active'));
      button.classList.add('active');
      recalc();
    });
  });

  recalc();
}
