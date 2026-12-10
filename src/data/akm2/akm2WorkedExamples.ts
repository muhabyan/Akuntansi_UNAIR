import type { ContentBlock, JournalLine } from '../../types';
import { workedExample as example } from '../courses/workedExample';

function journal(lines: JournalLine[], title = 'Jurnal (dalam juta rupiah)', compactOnMobile = false): ContentBlock {
  return { kind: 'journal', title, compactOnMobile, lines: lines.map(line => ({ ...line, isCredit: Boolean(line.credit) })) };
}

const standards: Record<string, string> = {
  'IAS 8': 'ias-8-basis-of-preparation-of-financial-statements',
  'IAS 16': 'ias-16-property-plant-and-equipment',
  'IAS 19': 'ias-19-employee-benefits',
  'IAS 28': 'ias-28-investments-in-associates-and-joint-ventures',
  'IAS 32': 'ias-32-financial-instruments-presentation',
  'IAS 33': 'ias-33-earnings-per-share',
  'IAS 36': 'ias-36-impairment-of-assets',
  'IAS 37': 'ias-37-provisions-contingent-liabilities-and-contingent-assets',
  'IAS 38': 'ias-38-intangible-assets',
  'IFRS 9': 'ifrs-9-financial-instruments',
  'IFRS 15': 'ifrs-15-revenue-from-contracts-with-customers',
};

function source(chapter: number, standard: string) {
  const linked = standard.replace(/\b(?:IAS|IFRS) \d+\b/g, code => standards[code]
    ? `[${code}](https://www.ifrs.org/issued-standards/list-of-standards/${standards[code]}/)`
    : code);
  return `Rujukan • RPP AKM II dan Kieso, Weygandt & Warfield, Intermediate Accounting IFRS 5e, Bab ${chapter}. Standar terkait dari IFRS Foundation: ${linked}.`;
}

export const akm2WorkedExamples = {
  1: example('Contoh hitung: pembelian tanah dan gedung sekaligus', 'Total harga Rp900 juta. Nilai wajar tanah Rp400 juta dan gedung Rp600 juta. Gedung dipakai sendiri.', [
    'Klasifikasikan tanah dan gedung sebagai aset tetap. Jumlahkan nilai wajar Rp400 juta + Rp600 juta = Rp1.000 juta.',
    'Alokasikan harga gabungan menurut bobot nilai wajar. Tanah 40% × Rp900 juta = Rp360 juta. Gedung 60% × Rp900 juta = Rp540 juta.',
    'Catat keduanya terpisah. Depresiasi gedung dimulai saat siap digunakan. Tanah berumur manfaat tidak terbatas tidak disusutkan.',
  ], source(9, 'IAS 16'), journal([
    { account: 'Tanah', debit: '360' }, { account: 'Gedung', debit: '540' }, { account: 'Kas', credit: '900' },
  ])),
  2: example('Contoh hitung: penggantian komponen aset tetap', 'Komponen lama berbiaya Rp90 juta dengan akumulasi depresiasi Rp70 juta. Komponen pengganti Rp32 juta memenuhi kriteria pengakuan. Tiada hasil pelepasan.', [
    'Nilai tercatat komponen lama = Rp90 juta − Rp70 juta = Rp20 juta. Hentikan pengakuan komponen lama dan akui rugi Rp20 juta.',
    'Kapitalisasi Rp32 juta sebagai komponen baru. Mulai depresiasi saat komponen itu siap digunakan.',
  ], source(9, 'IAS 16'), journal([
    { date: 'Pelepasan', account: 'Akumulasi depresiasi komponen lama', debit: '70' },
    { account: 'Rugi pelepasan', debit: '20' }, { account: 'Komponen lama', credit: '90' },
    { date: 'Akuisisi', account: 'Komponen baru', debit: '32' }, { account: 'Kas', credit: '32' },
  ])),
  3: example('Contoh hitung: perubahan estimasi depresiasi', 'Mesin Rp120 juta, nilai residu Rp20 juta, umur awal 5 tahun. Setelah 2 tahun, sisa umur diperkirakan 4 tahun dengan residu baru Rp12 juta.', [
    'Depresiasi awal = (120 − 20) ÷ 5 = Rp20 juta per tahun. Nilai tercatat pada akhir tahun kedua = 120 − 40 = Rp80 juta.',
    'Depresiasi tahunan baru = (80 − 12) ÷ 4 = Rp17 juta. Terapkan sejak perubahan estimasi, tanpa menyajikan ulang dua tahun pertama.',
  ], source(10, 'IAS 16 dan IAS 8'), journal([
    { date: 'Tahun ketiga', account: 'Beban depresiasi', debit: '17' }, { account: 'Akumulasi depresiasi', credit: '17' },
  ])),
  4: example('Contoh hitung: alokasi rugi impairment CGU', 'Nilai tercatat CGU Rp500 juta, termasuk goodwill Rp60 juta, mesin A Rp264 juta, dan mesin B Rp176 juta. Jumlah terpulihkan Rp400 juta. Batas per aset tidak membatasi alokasi dalam soal.', [
    'Rugi impairment = 500 − 400 = Rp100 juta. Alokasikan Rp60 juta ke goodwill terlebih dahulu.',
    'Bagikan sisa Rp40 juta menurut nilai tercatat 264:176. Mesin A turun Rp24 juta dan mesin B Rp16 juta.',
    'Jumlah tercatat sesudahnya = 0 + 240 + 160 = Rp400 juta. Goodwill yang telah diturunkan tidak dipulihkan.',
  ], source(10, 'IAS 36'), journal([
    { account: 'Rugi penurunan nilai', debit: '100' }, { account: 'Goodwill', credit: '60' },
    { account: 'Akumulasi penurunan nilai mesin A', credit: '24' }, { account: 'Akumulasi penurunan nilai mesin B', credit: '16' },
  ])),
  5: example('Contoh hitung: pisahkan riset dari pengembangan', 'Proyek perangkat lunak internal mengeluarkan Rp40 juta pada fase riset serta Rp18 juta pada pengembangan sebelum kriteria kapitalisasi terpenuhi. Setelah seluruh kriteria dipenuhi, biaya langsung yang memenuhi syarat Rp72 juta.', [
    'Bebankan Rp40 juta + Rp18 juta = Rp58 juta. Biaya yang telah dibebankan tidak dibalik ketika kriteria kemudian terpenuhi.',
    'Kapitalisasi Rp72 juta biaya yang memenuhi syarat setelah tanggal tersebut. Mulai amortisasi saat aset siap digunakan bila umur manfaat terbatas.',
  ], source(11, 'IAS 38'), journal([
    { account: 'Beban riset dan pengembangan', debit: '58' }, { account: 'Aset pengembangan', debit: '72' },
    { account: 'Kas atau utang terkait', credit: '130' },
  ])),
  6: example('Contoh hitung: pengakuan provisi garansi', 'Perusahaan menjual 10.000 barang dengan garansi jaminan mutu. Dari pengalaman, 3% diperkirakan perlu perbaikan Rp100.000 dan 1% perlu penggantian Rp500.000. Kategori kerusakan saling eksklusif.', [
    'Penjualan menimbulkan kewajiban kini. Untuk populasi besar, ukur provisi dengan nilai ekspektasian.',
    'Perbaikan = 10.000 × 3% × Rp100.000 = Rp30 juta. Penggantian = 10.000 × 1% × Rp500.000 = Rp50 juta.',
    'Akui provisi Rp80 juta. Saat klaim diselesaikan, bebankan penggunaan ke provisi sesuai biaya aktual.',
  ], source(12, 'IAS 37'), journal([
    { account: 'Beban garansi', debit: '80' }, { account: 'Provisi garansi', credit: '80' },
  ])),
  7: example('Contoh hitung: pisahkan uang muka dan kewajiban penggajian', 'Perusahaan menerima uang muka Rp24 juta atas pesanan yang belum diserahkan. Gaji bruto akhir bulan Rp80 juta, potongan pegawai Rp8 juta, dan gaji belum dibayar.', [
    'Catat uang muka sebagai liabilitas kontrak Rp24 juta sampai kewajiban pelaksanaan dipenuhi.',
    'Beban gaji = bruto Rp80 juta. Utang gaji bersih = Rp80 juta − Rp8 juta = Rp72 juta. Potongan Rp8 juta dicatat sebagai utang kepada pihak penerima.',
    'Tunjukkan jatuh tempo dan penyelesaiannya. Saat gaji dan potongan dibayar, hapus masing-masing utang.',
  ], source(12, 'IAS 19 dan IFRS 15'), journal([
    { date: 'Terima uang muka', account: 'Kas', debit: '24' }, { account: 'Liabilitas kontrak', credit: '24' },
    { date: 'Akhir bulan', account: 'Beban gaji', debit: '80' }, { account: 'Utang gaji', credit: '72' },
    { account: 'Utang potongan penggajian', credit: '8' },
  ])),
  9: example('Contoh hitung: obligasi diskonto dari harga sampai pelunasan', 'Obligasi nominal Rp100 juta memiliki kupon tahunan 8% dan jatuh tempo 2 tahun. Yield tahunan 10%. Tidak ada biaya penerbitan.', [
    'Harga = 8/1,10 + 108/1,10² = Rp96,529 juta. Akui liabilitas awal sebesar kas yang diterima.',
    'Tahun 1: bunga efektif Rp9,653 juta, kas kupon Rp8 juta, amortisasi Rp1,653 juta. Nilai tercatat akhir Rp98,182 juta.',
    'Tahun 2: bunga efektif Rp9,818 juta dan amortisasi Rp1,818 juta. Nilai tercatat kembali ke nominal Rp100 juta sebelum pelunasan.',
  ], source(13, 'IFRS 9'), journal([
    { date: 'Terbit', account: 'Kas', debit: '96,529' }, { account: 'Utang obligasi', credit: '96,529' },
    { date: 'Tahun 1', account: 'Beban bunga', debit: '9,653' }, { account: 'Kas', credit: '8,000' },
    { account: 'Utang obligasi', credit: '1,653' },
    { date: 'Tahun 2', account: 'Beban bunga', debit: '9,818' }, { account: 'Kas', credit: '8,000' },
    { account: 'Utang obligasi', credit: '1,818' },
    { date: 'Pelunasan', account: 'Utang obligasi', debit: '100,000' }, { account: 'Kas', credit: '100,000' },
  ])),
  10: example('Contoh hitung: penghentian utang sebelum jatuh tempo', 'Pada tanggal pelunasan, nilai tercatat liabilitas Rp102 juta dan harga penebusan Rp99 juta. Tidak ada bunga berjalan atau biaya lain.', [
    'Identifikasi nilai tercatat pada tanggal pelunasan. Nilai Rp102 juta sudah mencakup amortisasi hingga tanggal tersebut.',
    'Laba penghentian = nilai tercatat Rp102 juta − kas Rp99 juta = Rp3 juta. Sajikan dalam laba rugi.',
  ], source(13, 'IFRS 9'), journal([
    { account: 'Liabilitas jangka panjang', debit: '102' }, { account: 'Kas', credit: '99' },
    { account: 'Laba penghentian utang', credit: '3' },
  ])),
  11: example('Contoh hitung: penjualan kembali saham treasuri', 'Entitas membeli kembali 1.000 saham senilai Rp25.000 per saham. Kemudian 600 saham dijual kembali Rp30.000 per saham. Gunakan metode biaya.', [
    'Pembelian memakai kas Rp25 juta dan mengurangi ekuitas sebesar Rp25 juta.',
    'Penjualan kembali menerima Rp18 juta. Biaya 600 saham Rp15 juta. Selisih Rp3 juta masuk ekuitas.',
    'Sisa saham treasuri 400 saham dengan nilai Rp10 juta sebagai pengurang ekuitas.',
  ], source(14, 'IAS 32'), journal([
    { date: 'Beli kembali', account: 'Saham treasuri', debit: '25' }, { account: 'Kas', credit: '25' },
    { date: 'Jual kembali', account: 'Kas', debit: '18' }, { account: 'Saham treasuri', credit: '15' },
    { account: 'Tambahan modal disetor dari saham treasuri', credit: '3' },
  ])),
  12: example('Contoh hitung: obligasi konversi sebagai instrumen majemuk', 'Obligasi diterbitkan pada harga Rp100 juta. Nominal Rp100 juta, kupon tahunan 6%, jatuh tempo satu tahun, dan yield tanpa hak konversi 10%. Opsi memenuhi syarat fixed-for-fixed.', [
    'Arus kas kontraktual akhir tahun = Rp106 juta. Komponen liabilitas = Rp106 juta ÷ 1,10 = Rp96,364 juta.',
    'Komponen ekuitas = hasil penerbitan Rp100 juta − Rp96,364 juta = Rp3,636 juta.',
    'Bunga efektif setahun Rp9,636 juta. Selisih atas kupon Rp6 juta menambah liabilitas Rp3,636 juta sebelum keputusan penyelesaian.',
  ], source(15, 'IAS 32 dan IFRS 9'), journal([
    { date: 'Terbit', account: 'Kas', debit: '100,000' }, { account: 'Utang obligasi konversi', credit: '96,364' },
    { account: 'Ekuitas opsi konversi', credit: '3,636' },
    { date: 'Setahun', account: 'Beban bunga', debit: '9,636' }, { account: 'Kas kupon', credit: '6,000' },
    { account: 'Utang obligasi konversi', credit: '3,636' },
  ])),
  13: example('Contoh hitung: EPS dasar dan dilusian', 'Laba untuk saham biasa Rp240 juta. Saham biasa awal 100.000 dan 40.000 saham baru diterbitkan 1 Juli. Opsi beredar sepanjang tahun untuk 20.000 saham dengan harga pelaksanaan Rp8.000. Rata-rata harga pasar Rp10.000.', [
    'Rata-rata tertimbang saham = 100.000 + 40.000 × 6/12 = 120.000. EPS dasar = Rp240 juta ÷ 120.000 = Rp2.000.',
    'Asumsikan opsi dieksekusi: 20.000 × Rp8.000 menghasilkan Rp160 juta. Dengan harga pasar rata-rata Rp10.000, hasil itu diasumsikan membeli 16.000 saham. Penyebut EPS bertambah 20.000 − 16.000 = **4.000 saham**.',
    'EPS dilusian = Rp240 juta ÷ 124.000 ≈ Rp1.935,48. Dalam kasus ini seluruh laba berasal dari operasi berkelanjutan. Opsi menurunkan EPS, sehingga 4.000 saham masuk penyebut. Tidak ada transaksi kas atau penerbitan saham aktual, sehingga perhitungan ini tidak membuat jurnal.',
  ], source(15, 'IAS 33, par. 41–47'), {
    kind: 'self-check',
    question: 'Jika harga pasar rata-rata turun menjadi Rp7.000, apakah opsi dengan harga pelaksanaan Rp8.000 menambah penyebut EPS dilusian pada kasus ini?',
    answer: [{ kind: 'p', text: 'Tidak. Harga pelaksanaan melebihi harga pasar rata-rata, sehingga opsi bersifat antidilutif dalam kasus ini. Dengan asumsi tidak ada instrumen dilutif lain, EPS dilusian tetap Rp2.000.' }],
  }),
  14: example('Contoh hitung: amortised cost investasi utang', 'Investor membeli obligasi nominal Rp100 juta. Kupon 8% dibayar tiap akhir tahun, yield efektif 10%, dan pokok dilunasi pada akhir tahun kedua. Tidak ada biaya transaksi dan aset tidak mengalami penurunan nilai kredit dalam ilustrasi bunga ini.', [
    'Karena model bisnisnya **hold to collect** dan arus kas kontraktual hanya pokok dan bunga (SPPI), ukur dengan amortised cost. Harga beli = 8 ÷ 1,10 + 108 ÷ 1,10² = Rp96,529 juta.',
    'Kalikan saldo bruto awal periode dengan 10% untuk memperoleh pendapatan bunga. Kupon kas tetap 8% × nominal, yaitu Rp8 juta. Selisih bunga efektif dan kupon menambah aset karena obligasi dibeli pada harga diskonto.',
    'Pisahkan pengukuran kerugian kredit ekspektasian (ECL). Tabel dan jurnal di sini melacak nilai bruto. Data risiko kredit dan pencatatan cadangan dibahas di bagian ECL pada TM yang sama.',
  ], source(16, 'IFRS 9, par. 4.1.2, 5.1.1, 5.4.1 dan 5.5'), {
    kind: 'table',
    title: 'Tabel amortisasi investasi utang (Rp juta)',
    headers: ['Periode', 'Saldo awal bruto', 'Bunga efektif', 'Kupon kas', 'Amortisasi', 'Saldo akhir bruto'],
    align: ['left', 'right', 'right', 'right', 'right', 'right'],
    stackOnMobile: 'always',
    rows: [
      ['Tahun 1', '96,529', '9,653', '8,000', '1,653', '98,182'],
      ['Tahun 2', '98,182', '9,818', '8,000', '1,818', '100,000'],
    ],
    caption: 'Angka disajikan tiga desimal. Saldo tahun kedua ditunjukkan sesudah kupon dan sebelum penerimaan pokok.',
  }, journal([
    { date: 'Pembelian', account: 'Investasi utang', debit: '96,529' }, { account: 'Kas', credit: '96,529' },
    { date: 'Tahun 1', account: 'Kas', debit: '8,000' }, { account: 'Investasi utang', debit: '1,653' },
    { account: 'Pendapatan bunga', credit: '9,653' },
    { date: 'Tahun 2', account: 'Kas', debit: '8,000' }, { account: 'Investasi utang', debit: '1,818' },
    { account: 'Pendapatan bunga', credit: '9,818' },
    { date: 'Pelunasan pokok', account: 'Kas', debit: '100,000' },
    { account: 'Investasi utang', credit: '100,000' },
  ], 'Jurnal investasi utang dari pembelian sampai pelunasan (Rp juta)', true), {
    kind: 'self-check',
    question: 'Variasi kasus. Saldo bruto awal Rp97 juta, nominal Rp100 juta, kupon tahunan 8%, dan bunga efektif 9%. Berapa pendapatan bunga, saldo akhir bruto, serta jurnal untuk periode ini?',
    answer: [
      { kind: 'ol', items: [
        'Bunga efektif = 9% × Rp97 juta = **Rp8,730 juta**.',
        'Kupon kas Rp8 juta. Selisih Rp0,730 juta menambah nilai tercatat bruto menjadi **Rp97,730 juta**.',
      ] },
      journal([
        { account: 'Kas', debit: '8,000' }, { account: 'Investasi utang', debit: '0,730' },
        { account: 'Pendapatan bunga', credit: '8,730' },
      ], 'Jurnal pendapatan bunga untuk variasi kasus (Rp juta)'),
    ],
  }),
  15: example('Contoh hitung: metode ekuitas dan dividen', 'Investor membayar Rp300 juta untuk 30% saham entitas dengan pengaruh signifikan. Investee memperoleh laba Rp100 juta dan membagikan dividen Rp20 juta. Abaikan penyesuaian nilai wajar, OCI dan impairment.', [
    'Akui investasi awal Rp300 juta. Bagian laba = 30% × Rp100 juta = Rp30 juta dan menambah nilai tercatat.',
    'Dividen diterima = 30% × Rp20 juta = Rp6 juta dan mengurangi nilai tercatat investasi.',
    'Nilai tercatat akhir = 300 + 30 − 6 = Rp324 juta.',
  ], source(16, 'IAS 28'), journal([
    { date: 'Akuisisi', account: 'Investasi pada entitas asosiasi', debit: '300' }, { account: 'Kas', credit: '300' },
    { date: 'Bagian laba', account: 'Investasi pada entitas asosiasi', debit: '30' },
    { account: 'Bagian laba entitas asosiasi', credit: '30' },
    { date: 'Dividen', account: 'Kas', debit: '6' }, { account: 'Investasi pada entitas asosiasi', credit: '6' },
  ])),
};
