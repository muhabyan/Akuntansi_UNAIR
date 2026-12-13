import type { ContentBlock, Reading } from '../../types';
import { REVIEW_UAS_TM } from '../../lib/postUts';

function check(question: string, text: string): ContentBlock {
  return { kind: 'self-check', question, answer: [{ kind: 'p', text }] };
}

const accounting: Reading = {
  tm: REVIEW_UAS_TM,
  title: 'Ringkasan UAS AKM II · Dari utang hingga investasi',
  ref: 'Kieso, Weygandt dan Warfield, Intermediate Accounting IFRS edisi ke-5, Bab 13–16. Angka latihan disusun untuk berlatih.',
  intro: 'Baca soal dari sudut pandang entitas. Penerbit obligasi mencatat utang dan beban bunga. Investor mencatat aset dan pendapatan bunga. Arus kas yang sama muncul pada sisi jurnal yang berbeda.',
  objectives: ['Menghitung bunga efektif dan pelunasan utang.', 'Memilah pengaruh instrumen terhadap ekuitas dan EPS.', 'Menentukan tempat pengakuan perubahan nilai investasi.'],
  blocks: [
    { kind: 'h2', text: 'Utang dan beban bunga' },
    { kind: 'p', text: 'Selaraskan periode kupon dan suku bunga efektif. Nilai nominal menentukan kas kupon. Nilai tercatat awal periode menentukan beban bunga. Selisihnya mengubah nilai tercatat.' },
    { kind: 'example', title: 'Obligasi diskonto dengan kupon semesteran', blocks: [
      { kind: 'p', text: 'Nominal 600.000, kupon tahunan 10%, imbal hasil nominal tahunan 12% dengan dua periode per tahun. Nilai tercatat awal 555.840. Satu periode penuh menghasilkan kas kupon 600.000 × 5% = 30.000.' },
      { kind: 'table', headers: ['Periode', 'Nilai awal', 'Bunga 6%', 'Kupon', 'Nilai akhir'], rows: [
        ['Pertama', '555.840', '33.350,40', '30.000', '559.190,40'],
        ['Kedua', '559.190,40', '33.551,42', '30.000', '562.741,82'],
      ] },
      { kind: 'journal', caption: 'Pembayaran pertama oleh penerbit dengan metode nilai tercatat neto', lines: [
        { account: 'Interest Expense', debit: '33.350,40' },
        { account: 'Bonds Payable', credit: '3.350,40', isCredit: true },
        { account: 'Cash', credit: '30.000', isCredit: true },
      ] },
      { kind: 'p', text: 'Beban setahun 66.901,82. Cek silang dengan kas 60.000 ditambah kenaikan utang 6.901,82. Diskonto menyusut sehingga beban periode kedua sedikit lebih besar.' },
    ] },
    check('Sesudah membayar kupon kedua, penerbit melunasi seluruh utang seharga 570.000. Adakah laba atau rugi?', 'Rugi pelunasan 570.000 − 562.741,82 = 7.258,18. Bandingkan harga tebus dengan nilai tercatat pada tanggal pelunasan. Bunga berjalan, jika ada, dipisahkan.'),
    { kind: 'h2', text: 'Ekuitas dan laba per saham' },
    { kind: 'p', text: 'Pembelian saham treasuri mengurangi ekuitas dan saham beredar sejak tanggal pembelian. Dalam metode biaya, selisih penjualan kembali dicatat dalam ekuitas. Saham bonus dan pemecahan saham memerlukan penyesuaian retrospektif atas jumlah saham pembanding.' },
    { kind: 'p', text: 'Untuk obligasi konversi majemuk dengan komponen ekuitas, ukur liabilitas dahulu memakai tingkat pasar utang sejenis tanpa opsi. Alokasikan sisa hasil penerbitan ke ekuitas. Untuk EPS dilusian, uji dampak konversi dan opsi secara terpisah.' },
    check('Laba untuk pemegang saham biasa 120.000 dengan rata-rata 60.000 saham. Konversi menambah 10.000 saham dan menghapus bunga setelah pajak 12.000. Apakah dilutif?', 'EPS dasar = 120.000 ÷ 60.000 = 2,00. Dengan konversi, EPS = 132.000 ÷ 70.000 = 1,89. Instrumen ini dilutif karena EPS turun. Contoh mengasumsikan seluruh laba berasal dari operasi berlanjut dan instrumen beredar sepanjang tahun.'),
    check('Dalam kasus terpisah, ada 8.000 opsi sepanjang tahun, harga eksekusi 15, harga pasar rata-rata 20. Berapa tambahan saham?', 'Kas hipotetis 8.000 × 15 = 120.000 dapat membeli kembali 6.000 saham pada harga 20. Tambahan neto 2.000 saham. Untuk opsi sederhana ini pembilang tetap.'),
    { kind: 'h2', text: 'Investasi utang dan ekuitas' },
    { kind: 'table', headers: ['Investasi', 'Dasar keputusan', 'Dampak utama'], rows: [
      ['Utang pada biaya perolehan diamortisasi', 'Tujuannya menagih arus kas kontraktual berupa pokok dan bunga saja (SPPI).', 'Bunga efektif dan rugi kredit ekspektasian masuk laba rugi.'],
      ['Utang FVOCI', 'Menagih dan menjual, serta memenuhi SPPI.', 'Bunga dan penurunan nilai masuk laba rugi. Akumulasi OCI direklasifikasi saat penghentian pengakuan.'],
      ['Ekuitas FVOCI', 'Pilihan saat pengakuan awal atas saham yang memenuhi syarat dan tidak untuk diperdagangkan.', 'Perubahan nilai wajar di OCI tidak dipindahkan ke laba rugi saat dijual.'],
      ['FVTPL', 'Perubahan nilai wajar diakui melalui laba rugi.', 'Kenaikan atau penurunan nilai wajar memengaruhi laba periode tersebut.'],
    ] },
    check('Ada pengaruh signifikan. Investor memegang 30% saham. Laba investee 100 juta dan dividen total 40 juta. Berapa perubahan investasi dengan metode ekuitas?', 'Bagian laba menambah investasi Rp30 juta. Dividen yang diterima mengurangi investasi Rp12 juta. Kenaikan neto Rp18 juta dengan asumsi tidak ada selisih dasar, transaksi antarentitas, atau penyesuaian lain.'),
  ],
};

const systems: Reading = {
  tm: REVIEW_UAS_TM,
  title: 'Ringkasan UAS SIA · Menelusuri satu pesanan produksi',
  ref: 'Richardson, Chang dan Smith, Accounting Information Systems edisi ke-4, Bab 9–12, 14, 15 dan 17. Kasus latihan disusun untuk menghubungkan ketujuh topik.',
  intro: 'Pabrik menyelesaikan 100 unit. Sistem justru melaporkan 120 unit. Telusuri pesanan, data, dan pengendaliannya sebelum mengusulkan pembelian sistem baru.',
  objectives: ['Menelusuri transaksi dari lantai produksi ke laporan.', 'Menghubungkan risiko dengan kontrol dan bukti.', 'Menilai manfaat proyek sistem informasi.'],
  blocks: [
    { kind: 'h2', text: 'Dari produksi ke basis data' },
    { kind: 'p', text: 'Cocokkan perintah produksi, bon bahan, kartu waktu, dan bukti barang selesai. Bahan langsung, tenaga kerja langsung, dan overhead membentuk biaya produksi. Saat barang selesai, biaya berpindah dari barang dalam proses ke barang jadi.' },
    check('Bahan langsung Rp6 juta, tenaga kerja Rp3 juta dan overhead Rp1 juta. Tidak ada barang dalam proses awal atau akhir. Apa dampak salah hitung unit?', 'Biaya total Rp10 juta. Dengan 100 unit, biayanya Rp100.000 per unit. Jika dibagi 120, hasilnya sekitar Rp83.333 per unit. Total biaya yang sama bisa menyembunyikan kesalahan kuantitas.'),
    check('Satu pesanan memiliki beberapa bon bahan. Mengapa jumlah unit selesai dapat membesar setelah tabel digabung?', 'Satu baris pesanan terulang pada setiap baris bon. Periksa kunci primer dan asing. Ringkas pemakaian bahan per nomor pesanan dahulu, kemudian gabungkan ke tabel pesanan dan rekonsiliasi jumlah unit.'),
    { kind: 'h2', text: 'Dari selisih ke pengendalian' },
    { kind: 'table', headers: ['Risiko', 'Pengendalian', 'Bukti yang diperiksa'], rows: [
      ['Konfirmasi selesai tercatat dua kali', 'Validasi ID konfirmasi unik sebelum penyimpanan.', 'Riwayat transaksi ditolak dan dua dokumen yang diduga ganda.'],
      ['Kuantitas diubah tanpa izin', 'Pisahkan pencatatan, persetujuan, dan penelaahan perubahan.', 'Hak akses, catatan perubahan, dan persetujuan koreksi.'],
      ['Gangguan menghentikan produksi', 'Siapkan pemulihan data dan lakukan uji pemulihan berkala.', 'Hasil uji pemulihan dibanding target waktu dan kehilangan data.'],
    ] },
    { kind: 'p', text: 'Dalam COSO, penilaian risiko menentukan apa yang dapat salah. Aktivitas pengendalian merespons risiko itu. Informasi dan komunikasi membawa pengecualian ke penanggung jawab. Pemantauan menilai tindak lanjut. Lingkungan pengendalian memengaruhi pelaksanaan keempatnya.' },
    check('Target waktu pemulihan empat jam dan toleransi kehilangan data satu jam. Sistem pulih dalam tiga jam tetapi data dua jam terakhir hilang. Target mana yang gagal?', 'Recovery time objective (RTO) terpenuhi. Recovery point objective (RPO) terlewati satu jam. Kecepatan pemulihan dan umur data yang dipulihkan merupakan ukuran berbeda.'),
    { kind: 'h2', text: 'Dari pelaporan ke keputusan investasi' },
    { kind: 'p', text: 'Pada laporan XBRL, cocokkan konsep dalam taksonomi, entitas, periode, dan unit. Saldo persediaan memakai konteks pada satu tanggal. Beban pokok penjualan mencakup suatu periode. Dokumen yang lolos validasi struktur masih dapat berisi angka sumber yang keliru.' },
    check('Apakah blockchain atau AI otomatis menyelesaikan selisih 20 unit?', 'Catatan yang sulit diubah masih bisa menyimpan input yang salah. AI dapat menandai pola tidak wajar untuk ditelaah. Periksa bukti fisik dan duplikasi pencatatan dahulu, lalu tentukan teknologi yang sesuai penyebabnya.'),
    check('Perbaikan memerlukan Rp60 juta di awal dan memberi penghematan neto Rp35 juta setiap akhir tahun selama dua tahun. Jika tingkat diskonto 10%, berapa NPV?', 'NPV = −60 + 35 ÷ 1,10 + 35 ÷ 1,10² = Rp0,74 juta. Margin manfaatnya tipis. Pada penghematan Rp34 juta per tahun, NPV turun menjadi sekitar −Rp0,99 juta. Uji asumsi penghematan sebelum menyetujui proyek.'),
  ],
};

export const examReview = { AKK202: accounting, SII306: systems };
