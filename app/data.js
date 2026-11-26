// Sample data for Ruang Anggaran: one fictional household (Keluarga Hartono),
// six months of history, four savings goals and three example households.
// All amounts are Indonesian rupiah (IDR) per month unless noted.

export const HOUSEHOLD = {
  name: 'Keluarga Hartono',
  members: 'Budi (38), Sari (35), dan dua anak (9 dan 6)',
  city: 'Bekasi, Jawa Barat',
  income: 12000000,
  note: 'Penghasilan bersih gabungan per bulan, setelah pajak dan BPJS.',
};

export const CATEGORIES = [
  { id: 'housing', label: 'Tempat tinggal', bucket: 'need', amount: 3000000, detail: 'Cicilan rumah subsidi dan iuran RT' },
  { id: 'food', label: 'Makanan dan dapur', bucket: 'need', amount: 2400000, detail: 'Belanja pasar, warung, dan bekal anak' },
  { id: 'transport', label: 'Transportasi', bucket: 'need', amount: 1200000, detail: 'Bensin motor, tol, dan ojek sesekali' },
  { id: 'utilities', label: 'Listrik, air, internet', bucket: 'need', amount: 850000, detail: 'Token listrik, PDAM, dan wifi 50 Mbps' },
  { id: 'education', label: 'Pendidikan anak', bucket: 'need', amount: 1000000, detail: 'SPP dua anak dan les renang' },
  { id: 'health', label: 'Kesehatan', bucket: 'need', amount: 400000, detail: 'Obat, vitamin, dan dana dokter' },
  { id: 'debt', label: 'Cicilan utang', bucket: 'need', amount: 500000, detail: 'Cicilan kartu kredit, lunas April 2027' },
  { id: 'leisure', label: 'Hiburan dan makan di luar', bucket: 'want', amount: 600000, detail: 'Nonton, jajan, dan makan di luar dua kali' },
  { id: 'savings', label: 'Tabungan', bucket: 'save', amount: 2050000, detail: 'Disisihkan di awal bulan, sebelum belanja' },
];

export const BUCKETS = {
  need: { label: 'Kebutuhan', target: 50, color: '#14663f' },
  want: { label: 'Keinginan', target: 30, color: '#d97706' },
  save: { label: 'Tabungan', target: 20, color: '#2563eb' },
};

export const MONTHS = [
  { key: '2026-06', label: 'Juni 2026', income: 12000000, spending: 9800000, note: 'Lebaran sudah lewat, belanja normal.' },
  { key: '2026-07', label: 'Juli 2026', income: 12000000, spending: 10150000, note: 'Beli seragam dan buku tahun ajaran baru.' },
  { key: '2026-08', label: 'Agustus 2026', income: 12000000, spending: 11300000, note: 'Biaya masuk sekolah anak pertama.' },
  { key: '2026-09', label: 'September 2026', income: 12000000, spending: 9600000, note: 'Bulan paling hemat, masak di rumah terus.' },
  { key: '2026-10', label: 'Oktober 2026', income: 12000000, spending: 10050000, note: 'Servis motor dan ganti ban.' },
  { key: '2026-11', label: 'November 2026', income: 12000000, spending: 9950000, note: 'Sesuai rencana, tabungan penuh.' },
];

export const GOALS = [
  {
    id: 'emergency',
    title: 'Dana darurat',
    target: 36000000,
    saved: 14500000,
    monthly: 1000000,
    why: 'Tiga kali pengeluaran bulanan, untuk jaga-jaga kalau ada yang sakit atau kehilangan penghasilan.',
  },
  {
    id: 'holiday',
    title: 'Liburan keluarga ke Yogyakarta',
    target: 8000000,
    saved: 3200000,
    monthly: 400000,
    why: 'Kereta, hotel tiga malam, dan jajan di Malioboro untuk empat orang.',
  },
  {
    id: 'motorbike',
    title: 'Motor baru',
    target: 20000000,
    saved: 6750000,
    monthly: 500000,
    why: 'Ganti motor lama yang sudah sepuluh tahun dan sering mogok.',
  },
  {
    id: 'house',
    title: 'DP rumah kedua',
    target: 75000000,
    saved: 12000000,
    monthly: 1000000,
    why: 'Uang muka 20 persen untuk rumah dekat sekolah anak, target lima tahun.',
  },
];

export const EXAMPLES = [
  {
    id: 'young-couple',
    title: 'Pasangan muda di Jakarta',
    who: 'Rani (27) dan Dimas (29), menikah satu tahun, tanpa anak, kos di Jakarta Selatan.',
    income: 9500000,
    rows: [
      ['Sewa kos', 2000000],
      ['Makanan dan dapur', 1900000],
      ['Transportasi', 900000],
      ['Listrik, air, internet, pulsa', 850000],
      ['Kesehatan', 300000],
      ['Hiburan', 700000],
      ['Tabungan dan dana darurat', 2850000],
    ],
    reading:
      'Tanpa anak dan tanpa cicilan, pasangan ini bisa menabung 30 persen dari penghasilan. Kuncinya: sewa kos Rp 2 juta dan masak sendiri empat hari seminggu. Dana darurat mereka penuh dalam 14 bulan, lalu tabungan dialihkan ke DP apartemen.',
  },
  {
    id: 'hartono',
    title: 'Keluarga empat orang di Bekasi',
    who: 'Keluarga Hartono, contoh utama situs ini: dua orang tua bekerja, dua anak sekolah dasar.',
    income: 12000000,
    rows: [
      ['Tempat tinggal', 3000000],
      ['Makanan dan dapur', 2400000],
      ['Transportasi', 1200000],
      ['Listrik, air, internet', 850000],
      ['Pendidikan anak', 1000000],
      ['Kesehatan', 400000],
      ['Cicilan utang', 500000],
      ['Hiburan', 600000],
      ['Tabungan', 2050000],
    ],
    reading:
      'Kebutuhan mereka 78 persen dari penghasilan, jauh di atas patokan 50 persen, dan itu wajar untuk keluarga dengan dua anak di kota besar. Yang mereka jaga: tabungan 17 persen tetap disisihkan di awal bulan, dan cicilan kartu kredit lunas April 2027, yang membebaskan Rp 500.000 per bulan untuk dana darurat.',
  },
  {
    id: 'single-mum',
    title: 'Ibu tunggal dengan satu anak',
    who: 'Maya (34), guru honorer, satu anak usia 7 tahun, tinggal di rumah orang tua di Bandung.',
    income: 7000000,
    rows: [
      ['Iuran ke orang tua', 1000000],
      ['Makanan dan dapur', 1900000],
      ['Transportasi', 600000],
      ['Listrik, air, internet', 600000],
      ['Pendidikan anak', 800000],
      ['Kesehatan', 400000],
      ['Hiburan', 500000],
      ['Tabungan', 1200000],
    ],
    reading:
      'Tinggal bersama orang tua memangkas biaya rumah sampai Rp 1 juta, dan itu yang membuat tabungan 17 persen mungkin. Prioritas Maya: dana darurat Rp 10 juta dulu, baru menabung untuk laptop anak. Belanja dapur dijaga dengan menu mingguan yang ditulis tiap Minggu malam.',
  },
];

export const PRESETS = {
  hartono: {
    label: 'Keluarga Hartono - Rp 12 jt',
    income: 12000000,
    amounts: { housing: 3000000, food: 2400000, transport: 1200000, utilities: 850000, education: 1000000, health: 400000, debt: 500000, leisure: 600000, savings: 2050000 },
  },
  young: {
    label: 'Pasangan muda - Rp 9,5 jt',
    income: 9500000,
    amounts: { housing: 2000000, food: 1900000, transport: 900000, utilities: 850000, education: 0, health: 300000, debt: 0, leisure: 700000, savings: 2850000 },
  },
  single: {
    label: 'Ibu tunggal - Rp 7 jt',
    income: 7000000,
    amounts: { housing: 1000000, food: 1900000, transport: 600000, utilities: 600000, education: 800000, health: 400000, debt: 0, leisure: 500000, savings: 1200000 },
  },
};

export const TIPS = [
  {
    title: 'Bayar diri sendiri dulu',
    text: 'Pindahkan tabungan di tanggal gajian, sebelum uang sempat dibelanjakan. Keluarga Hartono memindahkan Rp 2.050.000 setiap tanggal 1, dan sisanya yang dipakai belanja.',
  },
  {
    title: 'Satu amplop untuk satu keperluan',
    text: 'Bagi uang belanja mingguan ke amplop terpisah: dapur, transport, jajan. Kalau amplop habis, tunggu minggu depan. Cara lama ini masih paling ampuh menghentikan bocor halus.',
  },
  {
    title: 'Catat tiga hari pertama',
    text: 'Tidak perlu mencatat selamanya. Catat semua pengeluaran tiga hari saja, dan pola bocornya langsung kelihatan: biasanya jajan, langganan, atau ongkir.',
  },
  {
    title: 'Aturan 50/30/20 itu patokan, bukan hukum',
    text: 'Kebutuhan 50 persen, keinginan 30 persen, tabungan 20 persen. Keluarga dengan anak kecil sering butuh 70 persen untuk kebutuhan, dan itu tidak apa-apa: yang penting tabungannya tidak nol.',
  },
  {
    title: 'Satu tagihan besar, satu rencana',
    text: 'Biaya tahunan seperti pajak motor, SPP masuk sekolah, atau asuransi jangan dibayar mendadak. Bagi 12 dan sisihkan tiap bulan, jadi tidak pernah kaget.',
  },
];
