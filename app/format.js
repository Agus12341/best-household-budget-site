// Small formatting helpers: rupiah amounts, percentages and Indonesian dates.

export function rupiah(n) {
  const rounded = Math.round(n);
  return 'Rp ' + rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function rupiahShort(n) {
  if (Math.abs(n) >= 1000000) {
    const jt = n / 1000000;
    return 'Rp ' + (Number.isInteger(jt) ? String(jt) : jt.toFixed(1).replace('.', ',')) + ' jt';
  }
  if (Math.abs(n) >= 1000) {
    return 'Rp ' + Math.round(n / 1000) + ' rb';
  }
  return rupiah(n);
}

export function pct(part, whole) {
  if (!whole) return '0%';
  return (100 * part / whole).toFixed(1).replace('.', ',') + '%';
}

const MONTH_NAMES = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];

// Months from a starting month (year, 0-based month) until a goal is reached.
export function finishLabel(startYear, startMonth, monthsLeft) {
  if (!Number.isFinite(monthsLeft) || monthsLeft <= 0) return 'sudah tercapai';
  if (monthsLeft > 600) return 'lebih dari 50 tahun - naikkan iuran bulanan';
  const total = startMonth + monthsLeft;
  const year = startYear + Math.floor(total / 12);
  const month = total % 12;
  return MONTH_NAMES[month] + ' ' + year;
}

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
}
