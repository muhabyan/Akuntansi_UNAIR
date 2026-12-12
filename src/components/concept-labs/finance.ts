import type { Model } from './lessons'
import { fmt } from './format'

export const finance: Record<string, Model> = {
  'MNK102/9': {
    title: 'Seberapa peka laba terhadap bunga?',
    prompt: 'Dua pabrik punya operasi yang sama. Satu membayar bunga tetap, satu lagi tanpa utang. Uji seberapa besar perubahan persentase laba sebelum pajak ketika EBIT berubah 1%. Semua angka uang dalam juta rupiah.',
    x: ['EBIT', 'juta', 50, 250, 5, 100], y: ['Bunga tetap', 'juta', 0, 45, 5, 30],
    result: 'Degree of financial leverage', unit: 'kali',
    calc: (ebit, interest) => ebit / (ebit - interest),
    explain: (e, i, d) => `Laba sebelum pajak = ${e} − ${i} = ${e-i} juta. DFL = ${e} ÷ ${e-i} = ${fmt(d)}. Jika EBIT turun 10%, laba sebelum pajak turun ${fmt(10*d)}%. Asumsinya hanya ada beban bunga tetap di luar operasi.`,
    tryNext: 'Mulai dengan bunga nol. Lalu tetapkan bunga 45 dan turunkan EBIT ke 50. Mengapa penurunan 10% bisa menghabiskan seluruh laba?',
  },
  'MNK102/10': {
    title: 'Berapa laba yang masih bisa dibagikan?',
    prompt: 'Laba bersih tersedia Rp600 juta. Perusahaan mendanai bagian ekuitas dari investasi terlebih dahulu. Sisa laba dapat dibagikan jika kas dan pembatasan lain memungkinkan.',
    x: ['Investasi', 'juta', 0, 1500, 50, 800], y: ['Target ekuitas', '%', 20, 100, 5, 60],
    result: 'Dividen residual', unit: 'juta rupiah',
    calc: (capital, weight) => Math.max(0, 600 - capital * weight / 100),
    explain: (c, w, d) => `Kebutuhan ekuitas = ${fmt(c)} × ${w}% = ${fmt(c*w/100)} juta. ` +
      (c*w > 60000 ? `Masih kurang ${fmt(c*w/100-600)} juta jika target dipertahankan. Dividen minimum dalam model ini nol.` :
        `Sisa laba = 600 − ${fmt(c*w/100)} = ${fmt(d)} juta. Payout ratio = ${fmt(d/600*100)}%.`),
    tryNext: 'Tahan porsi ekuitas di 60%. Pada nilai investasi berapa dividen tepat habis? Apa yang berubah jika investasi bertambah lagi?',
  },
  'MNK102/11': {
    title: 'Siapa menalangi siklus kas?',
    prompt: 'Sebuah toko menyimpan barang rata-rata 25 hari sebelum menjualnya secara kredit. Geser lama penagihan pelanggan dan tempo pembayaran aktual ke pemasok.',
    x: ['Penagihan', 'hari', 0, 80, 1, 36], y: ['Pembayaran pemasok', 'hari', 10, 80, 1, 30],
    result: 'Siklus konversi kas (CCC)', unit: 'hari',
    calc: (dso, dpo) => 25 + dso - dpo,
    explain: (s, p, c) => `CCC = DIO + DSO − DPO = 25 + ${s} − ${p} = ${c} hari. ` +
      (c > 0 ? `Toko membayar pemasok rata-rata ${c} hari sebelum menerima kas penjualan.` :
        c < 0 ? `Kas pelanggan masuk rata-rata ${-c} hari lebih dulu. Periksa apakah tempo itu disepakati pemasok.` :
          'Penerimaan dan pembayaran rata-rata bertepatan. Transaksi individual masih bisa membutuhkan dana.'),
    tryNext: 'Cari dua pasangan yang menghasilkan CCC nol. Apakah risiko kredit pelanggan dan hubungan pemasoknya juga sama?',
  },
  'MNK102/12': {
    title: 'Harga tersembunyi dari menunda pembayaran',
    prompt: 'Diskon pemasok berlaku sampai hari ke-10. Alternatifnya, bayar penuh saat jatuh tempo. Dengan tahun 365 hari, bandingkan biaya tahunan efektif jika pola pendanaan ini berulang.',
    x: ['Jatuh tempo', 'hari', 20, 90, 5, 30], y: ['Diskon', '%', 0, 5, 0.5, 2],
    result: 'Biaya efektif tahunan', unit: '%',
    calc: (due, discount) => ((100/(100-discount)) ** (365/(due-10)) - 1) * 100,
    explain: (t, d, rate) => `Dari tagihan 100, toko menahan ${fmt(100-d)} dengan biaya ${fmt(d)} selama ${t-10} hari. Biaya periodik = ${fmt(d)} ÷ ${fmt(100-d)} = ${fmt(100*d/(100-d))}%. Jika dimajemukkan, [100 ÷ ${fmt(100-d)}]^(365/${t-10}) − 1 = ${fmt(rate)}%.`,
    tryNext: 'Tetapkan diskon 2%. Geser tempo dari 30 ke 60 hari. Mengapa biaya per tagihan tetap, tetapi biaya tahunannya turun?',
  },
  'MNK102/13': {
    title: 'Berapa rupiah untuk melunasi impor?',
    prompt: 'Importir harus membeli USD10.000 dalam 90 hari. Sebagian dapat dikunci hari ini pada kurs forward Rp16.000 per USD. Sisanya dibeli pada kurs spot saat jatuh tempo. Abaikan biaya dan selisih kurs jual-beli.',
    x: ['Spot saat jatuh tempo', 'Rp/USD', 14000, 18000, 100, 17000], y: ['Porsi terkunci', '%', 0, 100, 5, 60],
    result: 'Kas yang dibayar', unit: 'juta rupiah',
    calc: (spot, hedge) => (16000*hedge + spot*(100-hedge))/10000,
    explain: (s, h, out) => `USD${fmt(h*100)} × 16.000 ditambah USD${fmt(10000-h*100)} × ${fmt(s)} menghasilkan Rp${fmt(out)} juta. Tanpa forward, biayanya Rp${fmt(s/100)} juta. Semakin besar porsi terkunci, semakin kecil pengaruh perubahan kurs.`,
    tryNext: 'Kunci 100% lalu ubah spot. Jelaskan mengapa kepastian arus kas masih berharga saat spot berakhir di bawah kurs forward.',
  },
  'MNK102/14': {
    title: 'Siapa menikmati sinergi akuisisi?',
    prompt: 'Nilai ekuitas mandiri target Rp400 miliar. Biaya integrasi dalam nilai kini Rp15 miliar. Tawaran tunai mencakup premi di atas nilai mandiri. Gunakan nilai kini sinergi sesudah pajak dan sebelum biaya integrasi.',
    x: ['Sinergi', 'miliar', 0, 180, 5, 90], y: ['Premi', 'miliar', 0, 150, 5, 50],
    result: 'NPV bagi pembeli', unit: 'miliar rupiah',
    calc: (s, p) => s - 15 - p,
    explain: (s, p, v) => `Batas harga saat NPV nol = 400 + ${s} − 15 = ${385+s} miliar. Harga tawaran = 400 + ${p} = ${400+p} miliar. Selisihnya ${v} miliar. ` +
      (v < 0 ? 'Pembeli membayar lebih dari manfaat bersih yang diproyeksikan.' : v > 0 ? 'Nilai ini bergantung pada realisasi sinergi.' : 'Seluruh manfaat bersih tambahan sudah tercermin dalam harga.'),
    tryNext: 'Tetapkan premi 50. Berapa sinergi minimum agar pembeli impas? Uji lagi jika estimasi sinergi awal 90 ternyata terlalu tinggi sepertiga dari nilai awal.',
  },
  'MNK102/15': {
    title: 'Membaca perubahan Z-Score',
    prompt: 'Gunakan model Altman asli untuk ilustrasi perusahaan manufaktur publik di bacaan. Rasio modal kerja/aset 0,10, laba ditahan/aset 0,20 dan nilai pasar ekuitas/total kewajiban 0,50 dijaga tetap.',
    x: ['EBIT / aset', '%', -20, 30, 1, 8], y: ['Penjualan / aset', 'kali', 0.4, 2.4, 0.1, 1.2],
    result: 'Z-Score asli', unit: 'poin',
    calc: (ebit, sales) => (700 + 33*ebit + Math.round(1000*sales))/1000,
    explain: (e, s, z) => `Kontribusi tetap = 1,2 × 0,10 + 1,4 × 0,20 + 0,6 × 0,50 = 0,70. Z = 0,70 + 3,3 × (${fmt(e/100)}) + ${fmt(s)} = ${fmt(z)}. Dalam batas latihan ini, zona ${z < 1.81 ? 'distress' : z > 2.99 ? 'relatif aman' : 'abu-abu'}. Skor ini tidak menyatakan probabilitas gagal.`,
    tryNext: 'Turunkan EBIT/aset dari 8% ke 2% sambil mempertahankan penjualan/aset 1,2. Jelaskan penurunan skor sebesar 0,198 dan data arus kas yang masih diperlukan.',
  },
}
