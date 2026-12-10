import { workedExample as example } from '../courses/workedExample';

const source = (chapter: number, page: number) =>
  `Rujukan • RPS SIA dan Richardson, Chang & Smith, Accounting Information Systems, 4e ISE, Bab ${chapter}, mulai hlm. cetak ${page}.`;

export const siaProcessCases = {
  1: example('Studi kasus: dari transaksi ke keputusan stok', 'Toko cabang sering kehabisan barang meski dashboard menunjukkan stok tersedia.', [
    'Kasir mencatat SKU dan kuantitas. Gudang melaporkan barang diterima, barang rusak, dan retur. Sistem memperbarui persediaan dengan ID transaksi yang sama.',
    'Bandingkan stok fisik dengan saldo sistem dan telusuri gap ke bukti retur, penerimaan, atau penjualan. Penelaah selisih terpisah dari pemegang stok.',
    'Manajer memakai stok tersedia, barang dalam pesanan, dan laju penjualan untuk memutuskan pemesanan ulang. Ukur hasil lewat frekuensi kehabisan stok.',
  ], source(1, 2)),
  2: example('Studi kasus: mencari penyebab margin turun', 'Direktur melihat margin turun 3 poin persentase. Tim perlu menentukan apakah pemicunya diskon, retur, atau biaya produk.', [
    'Rumuskan pertanyaan diagnostik. Ambil baris faktur, retur, diskon, serta biaya per SKU untuk periode pembanding yang setara.',
    'Periksa kelengkapan dengan merekonsiliasi jumlah transaksi dan total rupiah ke buku besar. Hubungkan retur dengan baris faktur asli agar tidak terhitung dua kali.',
    'Hitung kontribusi tiap faktor terhadap penurunan margin. Konfirmasi temuan terbesar pada sampel bukti sebelum merekomendasikan tindakan.',
  ], source(2, 42)),
  3: example('Studi kasus: memodelkan batas kredit pelanggan', 'Toko B2B ingin menggambarkan apa yang terjadi saat pesanan melewati batas kredit.', [
    'Dalam pool penjual, gunakan **sequence flow** untuk menunjukkan urutan tugas dari tim penjualan ke tim kredit. Kedua tim berada di lane berbeda milik penjual.',
    'Setelah tim kredit memeriksa pesanan, gunakan **exclusive gateway**. Cabang disetujui masuk ke pelepasan pesanan. Cabang ditolak masuk ke pemberitahuan penolakan.',
    'Jika pelanggan berada di pool tersendiri, gunakan **message flow** untuk pesan konfirmasi atau penolakan. Simpan keputusan kredit dan hasil pemberitahuan agar keduanya dapat ditelusuri.',
  ], `${source(4, 174)} [OMG BPMN 2.0.2, bagian Message Flow](https://www.omg.org/spec/BPMN/2.0.2/PDF/#page=149).`, {
    kind: 'self-check',
    question: 'Tim penjualan dan tim kredit digambar dalam dua lane penjual. Pelanggan ada di pool terpisah. Pilih jenis flow untuk serah tugas internal dan pemberitahuan penolakan kepada pelanggan.',
    answer: [{ kind: 'p', text: 'Antar-lane dalam pool penjual memakai **sequence flow** karena urutan pekerjaan berlanjut. Pemberitahuan ke pool pelanggan memakai **message flow** karena ada pertukaran pesan antarpartisipan.' }],
  }),
  4: example('Studi kasus: memodelkan faktur dan produk', 'Faktur F101 berisi P01 sebanyak 2 unit dan P02 sebanyak 1 unit. P01 juga ada pada F102 dengan harga diskon.', [
    'Pisahkan entitas Faktur, Produk, dan Detail Faktur. Faktur dan Produk masing-masing memiliki hubungan satu-ke-banyak ke Detail Faktur.',
    'Simpan kuantitas dan harga transaksi di baris detail. Gunakan kombinasi ID faktur dan nomor baris agar setiap detail dapat diidentifikasi.',
    'Tahan detail yang tidak merujuk faktur atau produk valid. Uji F101 dan F102 untuk memastikan perubahan harga katalog tidak mengubah harga penjualan historis.',
  ], source(5, 210)),
  5: example('Studi kasus: mengendalikan master data di ERP', 'Impor data menghasilkan pelanggan ganda dan faktur yang menunjuk ID pelanggan tidak dikenal.', [
    'Muat impor ke area pemeriksaan. Cek ID unik, kolom wajib, dan referensi sebelum data diposting.',
    'Primary key menolak ID ganda, sedangkan foreign key menjaga faktur merujuk pelanggan yang ada. Duplikat identitas nyata dengan ID berbeda perlu aturan pencocokan dan review tersendiri.',
    'Rekonsiliasi jumlah baris dan nilai faktur yang diterima atau ditolak. Simpan log pengecualian dan batasi akses persetujuan perubahan master.',
  ], source(6, 236)),
  6: example('Studi kasus: mencegah tagihan sebelum barang dikirim', 'Pesanan 10 unit masuk, tetapi gudang baru mengirim 6. Sistem sempat menyiapkan faktur 10 unit.', [
    'Pesanan disetujui kredit, gudang menyiapkan barang, dan bagian pengiriman mengonfirmasi 6 unit dengan dokumen pengiriman.',
    'Billing mencocokkan surat pesanan dengan konfirmasi pengiriman. Terbitkan tagihan untuk 6 unit dan sisakan 4 unit sebagai pesanan terbuka.',
    'Setelah pembayaran, cocokkan mutasi bank dan informasi pembayaran ke piutang faktur. Rekonsiliasi bank oleh petugas independen mendeteksi penerimaan yang belum dicatat.',
  ], source(7, 282)),
  7: example('Studi kasus: menangani faktur pemasok yang berbeda', 'Pemasok menagih seluruh pesanan. Baru 90 dari 100 unit yang diterima dan lolos pemeriksaan gudang. Harga yang disetujui Rp50.000 per unit, sebelum pajak.', [
    'Periksa nomor PO dan item pada tiga dokumen. Harga satuan sesuai. Faktur menagih 10 unit lebih banyak dari yang lolos pemeriksaan. Selisihnya 10 × Rp50.000 = **Rp500.000**.',
    'Tahan faktur dan minta bukti pengiriman susulan atau koreksi faktur. Jika kontrak serta prosedur mengizinkan persetujuan parsial, Rp4.500.000 adalah nilai 90 unit yang didukung bukti penerimaan. Persetujuan parsial tetap perlu didokumentasikan.',
    'Jejak pemeriksaan harus memperlihatkan tiga dokumen, alasan pengecualian, siapa yang menyetujui penyelesaiannya, dan pembayaran yang benar-benar keluar.',
  ], `${source(8, 322)} [GAO/CIGIE Financial Audit Manual, Volume 1](https://www.gao.gov/assets/gao-25-107705.pdf#page=231) memberi contoh pencocokan ketiga dokumen sebelum faktur disetujui.`, {
    kind: 'table',
    title: 'Tiga dokumen yang diperiksa',
    headers: ['Dokumen', 'Kuantitas', 'Apa yang dibuktikan'],
    stackOnMobile: true,
    rows: [
      ['Purchase order (PO)', '100 unit', 'Barang, harga, dan jumlah yang diotorisasi.'],
      ['Laporan penerimaan', '90 unit diterima baik', 'Kuantitas yang benar-benar diterima dan lolos pemeriksaan.'],
      ['Faktur pemasok', '100 unit', 'Jumlah yang ditagih pemasok.'],
    ],
  }, {
    kind: 'figure',
    overview: {
      heading: 'Alur persetujuan faktur',
      cards: [
        { title: '1. Kumpulkan bukti', subtitle: 'Pengadaan, gudang, dan bagian utang', items: ['Gunakan nomor PO yang sama untuk menautkan dokumen.'], takeaway: '' },
        { title: '2. Cocokkan dokumen', subtitle: 'Bagian utang', items: ['Periksa barang, kuantitas yang diterima baik, harga satuan, dan faktur ganda.'], takeaway: '' },
        { title: '3A. Data cocok', subtitle: 'Pejabat berwenang', items: ['Setujui pembayaran. Petugas lain mencocokkan pembayaran dengan mutasi bank.'], takeaway: '' },
        { title: '3B. Ada selisih', subtitle: 'Bagian utang dan penelaah', items: ['Tahan faktur. Catat pengecualian dan minta bukti sebelum melepas pembayaran.'], takeaway: '' },
      ],
    },
  }, {
    kind: 'self-check',
    question: 'Variasi kasus. Gudang menerima 10 unit susulan, tetapi 5 unit ditolak saat inspeksi. Berapa nilai yang bisa didukung oleh bukti, dan apa status faktur awal?',
    answer: [{ kind: 'p', text: 'Total yang diterima baik 95 unit, senilai **Rp4.750.000** sebelum pajak. Faktur awal untuk 100 unit masih berselisih Rp250.000. Tahan sampai koreksi atau selesaikan bagian yang sah melalui persetujuan parsial sesuai prosedur.' }],
  }),
  8: example('Studi kasus: menelusuri bahan ke barang jadi', 'BOM mensyaratkan 200 kg bahan untuk 100 unit. Produksi memakai 212 kg untuk 100 unit yang lolos uji mutu.', [
    'Rencana produksi memicu perintah kerja. Gudang menyerahkan bahan dengan bukti pengeluaran yang menyebut ID perintah kerja.',
    'Catat penggunaan 212 kg ke barang dalam proses. Selisih pemakaian fisik = 212 − 200 = 12 kg. Cari bukti scrap, cacat, atau penggantian bahan sebelum menyimpulkan penyebab.',
    'Sesudah inspeksi, gudang mencatat 100 unit barang jadi. Cocokkan perintah kerja, bukti pengeluaran, catatan scrap, dan laporan penyelesaian.',
  ], source(9, 350)),
  9: example('Studi kasus: uji integrasi pembelian, produksi, dan penjualan', 'Satu pesanan pelanggan memicu produksi. Produksi tertunda karena sebagian bahan hasil pembelian ditolak saat penerimaan.', [
    'Modelkan PO dan penerimaan, perintah kerja dan pengeluaran bahan, lalu pengiriman dan faktur. Tentukan ID penghubung dan pihak yang bertanggung jawab pada tiap handoff.',
    'Jalankan transaksi normal sampai buku besar. Jalankan lagi dengan penolakan 5 unit dan pastikan stok tersedia hanya bertambah sebesar unit diterima.',
    'Cocokkan laporan persediaan dan penjualan ke transaksi yang diuji. Dokumentasikan hasil yang diharapkan, hasil aktual, dan bukti perbaikan untuk setiap pengecualian.',
  ], source(10, 376)),
  10: example('Studi kasus: kontrol atas perubahan rekening pemasok', 'Staf bagian utang menerima permintaan perubahan rekening melalui email menjelang pembayaran.', [
    'Risiko: uang dialihkan ke rekening yang salah. Verifikasi melalui kontak pemasok yang sudah terdaftar, lalu minta persetujuan independen atas perubahan master.',
    'Sistem menyimpan nilai sebelum dan sesudah, identitas pelaku, waktu, dan persetujuan. Pisahkan hak mengubah master dan menyetujui pembayaran.',
    'Telaah log perubahan rekening sebelum batch pembayaran. Uji satu sampel dan telusuri bukti verifikasi, persetujuan, serta pembayaran aktual.',
  ], source(11, 386)),
  11: example('Studi kasus: mengendalikan insiden akun keuangan', 'Pemantauan mendeteksi login akun keuangan yang tidak wajar sebelum jadwal pembayaran mingguan.', [
    'Laporkan ke tim respons, amankan akun yang terdampak, dan tahan transaksi yang belum bisa diverifikasi. Pertahankan log akses serta jejak persetujuan.',
    'Bandingkan perubahan rekening dan pembayaran dengan dokumen sah. Tentukan data dan periode yang terdampak serta tanggung jawab pemulihan.',
    'Pulihkan akses dengan autentikasi berlapis dan hak minimum. Uji pemulihan dan minta penelaah independen menyetujui pelepasan transaksi yang ditahan.',
  ], source(12, 420)),
  12: example('Studi kasus: mengendalikan tagging XBRL', 'Pendapatan konsolidasian 2026 tercantum Rp1.250 juta, tetapi hasil pelaporan bertag berbeda dari laporan yang telah ditelaah.', [
    'Rekonsiliasi total dengan buku besar dan laporan konsolidasian sebelum tagging. Pilih konsep taksonomi pendapatan yang sesuai definisi.',
    'Cek periode, entitas, unit IDR dan skala. Jika input 1.250 disajikan dalam jutaan, nilai yang direpresentasikan adalah Rp1.250.000.000.',
    'Jalankan validasi dan bandingkan kembali nilai, periode, serta pembanding 2025 dengan laporan yang disetujui. Penelaah lain menandatangani hasil sebelum pengiriman.',
  ], source(14, 470)),
  13: example('Studi kasus: persetujuan manual untuk pengecualian otomatis', 'Sistem otomatis menyarankan pembayaran setelah status paket berubah menjadi tiba, padahal pembeli melaporkan barang rusak.', [
    'Tentukan sumber data penerimaan dan kualitas. Pisahkan bukti pengiriman dari bukti bahwa barang lolos pemeriksaan.',
    'Tetapkan jalur pengecualian sebelum pelepasan pembayaran: tahan, kumpulkan bukti, lalu minta persetujuan petugas berwenang. Catat alasan dan waktu keputusan.',
    'Jika AI menggolongkan keluhan, audit sampel kesalahan menurut kategori pemasok atau produk. Simpan versi aturan dan sediakan intervensi manusia untuk kasus meragukan.',
  ], source(15, 494)),
  14: example('Studi kasus: memutuskan kelayakan proyek IT', 'Perusahaan mempertimbangkan proyek Rp120 juta. Manfaat kas bersih diperkirakan Rp55 juta per akhir tahun selama 3 tahun, dengan tingkat diskonto 10%.', [
    'Hitung PV manfaat: 55/1,10 + 55/1,10² + 55/1,10³ ≈ Rp136,78 juta. NPV ≈ Rp16,78 juta.',
    'Pisahkan estimasi biaya dari hasil yang harus dibuktikan, misalnya persentase pembayaran yang sudah lolos pencocokan dan pengurangan waktu rekonsiliasi.',
    'Rencanakan dependensi pembersihan data, migrasi, uji penerimaan pengguna, dan cutover. Tetapkan pemilik serta kriteria lulus untuk tiap tahap sebelum keputusan go-live.',
  ], source(17, 550)),
};
