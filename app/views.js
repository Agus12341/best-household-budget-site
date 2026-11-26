// HTML for each page of Ruang Anggaran. Every value is escaped before it
// goes into the page. Interactive pages render their shell here; the
// wiring lives in planner.js, months.js and goals.js.

import { CATEGORIES, BUCKETS, MONTHS, GOALS, EXAMPLES, TIPS, HOUSEHOLD } from './data.js';
import { escapeHtml, pct, rupiah, rupiahShort } from './format.js';

export function nav(current) {
  const links = [
    ['#/', 'Beranda'],
    ['#/perencana', 'Perencana'],
    ['#/bulanan', 'Bulanan'],
    ['#/tabungan', 'Tabungan'],
    ['#/contoh', 'Contoh'],
    ['#/panduan', 'Panduan'],
  ];
  return '<nav aria-label="Navigasi utama">' + links.map(([href, label]) =>
    `<a href="${href}"${href === current ? ' aria-current="page"' : ''}>${label}</a>`).join('') + '</nav>';
}

function categoryRows() {
  return CATEGORIES.filter((c) => c.bucket !== 'save').map((c) =>
    `<tr><td>${escapeHtml(c.label)}</td><td class="num">${rupiah(c.amount)}</td><td class="num">${pct(c.amount, HOUSEHOLD.income)}</td></tr>`).join('');
}

export function dashboard() {
  const spending = CATEGORIES.filter((c) => c.bucket !== 'save').reduce((s, c) => s + c.amount, 0);
  const saving = CATEGORIES.find((c) => c.id === 'savings').amount;
  const last = MONTHS[MONTHS.length - 1];
  const prev = MONTHS[MONTHS.length - 2];
  const savedLast = last.income - last.spending;
  const savedPrev = prev.income - prev.spending;
  const diff = savedLast - savedPrev;
  const legend = CATEGORIES.filter((c) => c.bucket !== 'save').map((c, i) =>
    `<li><span class="dot" style="background:${['#14663f', '#2e8b57', '#d97706', '#2563eb', '#7c3aed', '#db2777', '#0891b2', '#65a30d'][i % 8]}"></span>${escapeHtml(c.label)} <strong>${rupiahShort(c.amount)}</strong></li>`).join('');
  const goalCards = GOALS.slice(0, 3).map((g) => {
    const done = Math.round((100 * g.saved) / g.target);
    return `<li class="goal-mini"><span>${escapeHtml(g.title)}</span><span class="bar"><span style="width:${done}%"></span></span><strong>${done}%</strong></li>`;
  }).join('');
  return `
<section class="hero">
  <p class="kicker">Anggaran keluarga ${escapeHtml(HOUSEHOLD.name)} - ${escapeHtml(HOUSEHOLD.city)}</p>
  <h1>Anggaran keluarga, jelas dan terkendali.</h1>
  <p class="lede">Satu halaman untuk melihat pemasukan, belanja, dan tabungan bulan ini, lalu merencanakannya
  bulan depan. Semua angka di situs ini memakai rupiah dan contoh keluarga sungguhan.</p>
  <p class="cta-row"><a class="button" href="#/perencana">Buka perencana anggaran</a>
  <a class="button ghost" href="#/tabungan">Lihat target tabungan</a></p>
</section>

<section class="cards" aria-label="Ringkasan bulan ini">
  <article class="card"><h2>Pemasukan</h2><p class="big">${rupiah(HOUSEHOLD.income)}</p><p>Penghasilan bersih per bulan</p></article>
  <article class="card"><h2>Belanja</h2><p class="big">${rupiah(spending)}</p><p>${pct(spending, HOUSEHOLD.income)} dari pemasukan</p></article>
  <article class="card"><h2>Tabungan</h2><p class="big">${rupiah(saving)}</p><p>${pct(saving, HOUSEHOLD.income)} dari pemasukan</p></article>
  <article class="card"><h2>Dibanding bulan lalu</h2><p class="big">${diff >= 0 ? '+' : ''}${rupiahShort(diff)}</p><p>Tabungan ${escapeHtml(last.label)} dibanding ${escapeHtml(prev.label)} (${rupiahShort(savedPrev)} jadi ${rupiahShort(savedLast)})</p></article>
</section>

<section class="split">
  <article class="panel">
    <h2>Ke mana uang belanja pergi</h2>
    <p class="muted">November 2026, delapan pos belanja di luar tabungan.</p>
    <canvas id="donut" width="520" height="300" aria-label="Diagram lingkaran pembagian belanja"></canvas>
    <ul class="legend">${legend}</ul>
  </article>
  <article class="panel">
    <h2>Rincian belanja bulan ini</h2>
    <table>
      <thead><tr><th>Pos</th><th class="num">Jumlah</th><th class="num">Dari gaji</th></tr></thead>
      <tbody>${categoryRows()}</tbody>
      <tfoot><tr><td>Total belanja</td><td class="num">${rupiah(spending)}</td><td class="num">${pct(spending, HOUSEHOLD.income)}</td></tr></tfoot>
    </table>
    <p><a href="#/perencana">Ubah angka ini di perencana</a></p>
  </article>
</section>

<section class="split">
  <article class="panel">
    <h2>Target tabungan berjalan</h2>
    <ul class="goal-list">${goalCards}</ul>
    <p><a href="#/tabungan">Atur iuran dan lihat tanggal selesai</a></p>
  </article>
  <article class="panel">
    <h2>Tiga langkah bulan ini</h2>
    <ol class="steps">
      <li><strong>Cek sisa minggu ini.</strong> Belanja dapur tersisa ${rupiah(600000)} sampai tanggal 30.</li>
      <li><strong>Lunasi cicilan kartu kredit.</strong> Sisa ${rupiah(500000)} per bulan, lunas April 2027.</li>
      <li><strong>Pindahkan tabungan dulu.</strong> ${rupiah(saving)} sudah dipindah tanggal 1, sebelum belanja.</li>
    </ol>
    <p><a href="#/panduan">Lima kebiasaan yang membuat anggaran bertahan</a></p>
  </article>
</section>`;
}

export function planner() {
  const rows = CATEGORIES.map((c) => {
    const bucket = BUCKETS[c.bucket];
    return `<div class="plan-row" data-cat="${c.id}">
      <label for="in-${c.id}">${escapeHtml(c.label)} <span class="muted">(${escapeHtml(bucket.label)})</span></label>
      <input type="range" id="range-${c.id}" min="0" max="5000000" step="50000" value="${c.amount}" aria-label="Geser jumlah ${escapeHtml(c.label)}">
      <span class="plan-amount"><input type="number" id="in-${c.id}" min="0" step="10000" value="${c.amount}" aria-label="Jumlah rupiah ${escapeHtml(c.label)}"></span>
      <small class="muted">${escapeHtml(c.detail)}</small>
    </div>`;
  }).join('');
  const presets = [
    ['hartono', 'Keluarga Hartono - Rp 12 jt'],
    ['young', 'Pasangan muda - Rp 9,5 jt'],
    ['single', 'Ibu tunggal - Rp 7 jt'],
  ].map(([key, label]) => `<button type="button" class="chip" data-preset="${key}">${label}</button>`).join('');
  return `
<h1>Perencana anggaran</h1>
<p class="lede">Geser atau ketik angka tiap pos, dan total langsung berubah. Mulai dari contoh
keluarga, atau isi dengan angka rumah tanggamu sendiri.</p>

<div class="presets" role="group" aria-label="Contoh anggaran siap pakai">${presets}</div>

<section class="panel">
  <label class="income-label" for="in-income">Penghasilan bersih per bulan (Rp)</label>
  <input type="number" id="in-income" min="0" step="10000" value="${HOUSEHOLD.income}">
  <p class="muted">Gaji setelah pajak dan iuran, ditambah penghasilan lain yang rutin.</p>
</section>

<section class="panel" aria-label="Pos anggaran">
  ${rows}
</section>

<section class="panel results" aria-live="polite">
  <h2>Hasilnya</h2>
  <dl class="totals">
    <div><dt>Total belanja dan tabungan</dt><dd id="total-out">${rupiah(HOUSEHOLD.income)}</dd></div>
    <div><dt>Sisa</dt><dd id="left-out">Rp 0</dd></div>
  </dl>
  <p id="verdict" class="verdict"></p>
  <h3>Dibanding aturan 50/30/20</h3>
  <div id="buckets-out"></div>
  <canvas id="hbars" width="640" height="180" aria-label="Diagram batang kebutuhan, keinginan, dan tabungan"></canvas>
</section>`;
}

export function monthly() {
  const options = MONTHS.map((m, i) =>
    `<option value="${i}"${i === MONTHS.length - 1 ? ' selected' : ''}>${escapeHtml(m.label)}</option>`).join('');
  const rows = MONTHS.map((m, i) => {
    const saved = m.income - m.spending;
    return `<tr data-month="${i}"><td>${escapeHtml(m.label)}</td><td class="num">${rupiah(m.income)}</td><td class="num">${rupiah(m.spending)}</td><td class="num">${rupiah(saved)}</td><td class="num">${pct(saved, m.income)}</td></tr>`;
  }).join('');
  return `
<h1>Enam bulan terakhir</h1>
<p class="lede">Pilih satu bulan untuk melihat ceritanya, atau bandingkan semuanya di grafik.
Penghasilan ${escapeHtml(HOUSEHOLD.name)} tetap ${rupiah(HOUSEHOLD.income)} tiap bulan; yang berubah adalah belanjanya.</p>

<section class="panel">
  <label for="month-pick">Bulan yang dilihat</label>
  <select id="month-pick">${options}</select>
  <div id="month-detail" aria-live="polite"></div>
</section>

<section class="panel">
  <h2>Belanja lawan tabungan</h2>
  <p class="muted">Batang hijau: belanja. Batang oranye: tabungan. Agustus melonjak karena biaya masuk sekolah.</p>
  <canvas id="month-bars" width="640" height="300" aria-label="Grafik batang belanja dan tabungan enam bulan"></canvas>
  <table>
    <thead><tr><th>Bulan</th><th class="num">Pemasukan</th><th class="num">Belanja</th><th class="num">Tabungan</th><th class="num">Tingkat tabungan</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>
</section>`;
}

export function goalsPage() {
  const cards = GOALS.map((g) => {
    const done = Math.round((100 * g.saved) / g.target);
    const left = g.target - g.saved;
    return `<article class="panel goal-card" data-goal="${g.id}">
    <h2>${escapeHtml(g.title)}</h2>
    <p class="muted">${escapeHtml(g.why)}</p>
    <p class="goal-nums"><strong>${rupiah(g.saved)}</strong> dari ${rupiah(g.target)} <span class="muted">(${done}% - kurang ${rupiah(left)})</span></p>
    <p class="bar big-bar"><span style="width:${done}%"></span></p>
    <label for="goal-${g.id}">Iuran per bulan (Rp)</label>
    <input type="range" id="goal-${g.id}" min="0" max="2000000" step="50000" value="${g.monthly}">
    <p class="goal-out"><strong class="goal-monthly">${rupiah(g.monthly)}</strong> per bulan -
    <span class="goal-finish"></span></p>
  </article>`;
  }).join('');
  return `
<h1>Target tabungan</h1>
<p class="lede">Empat target ${escapeHtml(HOUSEHOLD.name)}. Geser iuran bulanannya dan tanggal
selesainya langsung berubah. Semua target dihitung dari posisi November 2026.</p>
<div class="goal-grid">${cards}</div>
<section class="panel">
  <h2>Kenapa dana darurat didahulukan</h2>
  <p>Dana darurat itu tabungan yang dipakai kalau penghasilan berhenti: sakit, motor rusak,
  atau kerjaan hilang. Tiga kali pengeluaran bulanan, sekitar ${rupiah(30000000)}, sudah cukup
  untuk keluarga ini. Setelah penuh, iuran Rp 1.000.000 per bulannya pindah ke DP rumah,
  dan target itu selesai hampir dua tahun lebih cepat.</p>
</section>`;
}

export function examples() {
  const cards = EXAMPLES.map((e) => {
    const total = e.rows.reduce((s, r) => s + r[1], 0);
    const saving = e.rows.find((r) => /Tabungan/.test(r[0]));
    const rate = saving ? pct(saving[1], e.income) : '0%';
    const rows = e.rows.map(([label, amount]) =>
      `<tr><td>${escapeHtml(label)}</td><td class="num">${rupiah(amount)}</td></tr>`).join('');
    return `<article class="panel example">
    <h2>${escapeHtml(e.title)}</h2>
    <p class="muted">${escapeHtml(e.who)}</p>
    <p>Penghasilan <strong>${rupiah(e.income)}</strong> per bulan - total pos ${rupiah(total)}, tingkat tabungan <strong>${rate}</strong>.</p>
    <table><tbody>${rows}</tbody></table>
    <h3>Bacaannya</h3>
    <p>${escapeHtml(e.reading)}</p>
  </article>`;
  }).join('');
  return `
<h1>Contoh anggaran tiga keluarga</h1>
<p class="lede">Angka nyata dari tiga rumah tangga berbeda, supaya kamu bisa membandingkan
dengan keadaanmu sendiri. Tidak ada yang sempurna; yang ada hanya yang cocok.</p>
<div class="example-grid">${cards}</div>
<p><a class="button" href="#/perencana">Coba angka ini di perencana</a></p>`;
}

export function guide() {
  const tips = TIPS.map((t, i) =>
    `<li><label><input type="checkbox" class="tip-check" data-tip="${i}"> <strong>${escapeHtml(t.title)}.</strong> ${escapeHtml(t.text)}</label></li>`).join('');
  return `
<h1>Panduan singkat</h1>
<p class="lede">Anggaran bukan soal pelit. Anggaran itu soal memutuskan dulu, sebelum uangnya habis
sendiri, untuk apa setiap rupiah bekerja.</p>

<section class="panel">
  <h2>Aturan 50/30/20</h2>
  <p>Bagi penghasilan bersih jadi tiga kantong: <strong>50 persen</strong> untuk kebutuhan
  (rumah, makan, transport, tagihan), <strong>30 persen</strong> untuk keinginan (hiburan, jajan,
  langganan), dan <strong>20 persen</strong> untuk tabungan dan melunasi utang. Keluarga Hartono
  saat ini 78 / 5 / 17: kebutuhannya besar karena dua anak sekolah, tapi tabungannya tetap jalan.</p>
  <p>Kalau kebutuhanmu di atas 60 persen, jangan kecil hati. Turunkan satu pos besar, biasanya
  tempat tinggal atau makan, bukan sepuluh pos kecil sekaligus.</p>
</section>

<section class="panel">
  <h2>Mulai dalam 15 menit</h2>
  <ol class="checklist">${tips}</ol>
  <p id="tip-count" class="muted">0 dari 5 kebiasaan dicentang.</p>
</section>

<section class="panel">
  <h2>Kalau anggaran jebol di tengah bulan</h2>
  <p>Itu normal, bukan gagal. Pindahkan dari pos keinginan ke pos yang jebol, catat kenapa,
  dan perbaiki angkanya bulan depan. Anggaran yang bertahan adalah anggaran yang direvisi,
  bukan yang dipatuhi sempurna.</p>
</section>`;
}

export function missing() {
  return `<h1>Halaman tidak ada</h1>
<p>Tidak ada halaman di alamat ini. <a href="#/">Kembali ke beranda</a>.</p>`;
}
