import type { AdvancedStudyCard, FlashcardCategory } from '../../types';
import { strategyTopics, type Meeting } from '../manstrat/strategyTopics';

function deck(tm: Meeting, cards: [string, FlashcardCategory, string, string][]): AdvancedStudyCard[] {
  const [topic, number, pages] = strategyTopics[tm];
  return cards.map(([key, category, front, back]) => ({
    id: `mnu307-uas-${tm}-${key}`, phase: 'pra-uas', tm, topic, category, front,
    back: `${back} [Dess dkk., edisi 11, kasus ${number}, hal. ${pages}]`,
  }));
}

export const MNU307_FC_UAS = [
  ...deck(9, [
    ['nilai', 'Konsep', 'Masalah apa yang dipecahkan TheoryBridge.com?', 'Manajer sulit menyaring riset untuk praktik. Ringkasan singkat mengurangi waktu mencari dan membaca temuan yang relevan.'],
    ['gratis', 'Mekanisme', 'Bagaimana model freemium menghasilkan pendapatan?', 'Akses dasar gratis menarik pembaca. Sebagian membayar manfaat tambahan yang cukup bernilai bagi mereka.'],
    ['akun', 'Miskonsepsi', 'Mengapa dua akun korporat dibagi 2.000 pendaftar belum menunjukkan konversi?', 'Akun organisasi dan pendaftar individu berasal dari dua jalur. Belum ada bukti bahwa kedua pembeli berasal dari kelompok pendaftar itu.'],
    ['retensi', 'Rumus', 'Bagaimana menghitung retensi pembaca minggu kedua?', 'Bagi jumlah pembaca minggu pertama yang kembali pada minggu kedua dengan seluruh pembaca minggu pertama.'],
    ['bukti', 'Perbandingan', 'Apa beda gejala dan hipotesis dalam kasus pembaca pasif?', 'Gejala dapat diamati, misalnya pembaca berhenti setelah satu artikel. Dugaan bahwa topiknya kurang relevan perlu diuji.'],
    ['uji', 'Prosedur', 'Bagaimana menguji kesediaan manajer membayar?', 'Tawarkan paket dengan harga nyata kepada kelompok sasaran. Tentukan lebih dulu berapa pembelian yang cukup untuk melanjutkan.'],
  ]),
  ...deck(10, [
    ['pemasok', 'Konsep', 'Mengapa alih daya H&M menimbulkan masalah pengawasan?', 'Merek mengatur pesanan tetapi pabrik dikelola pihak lain. Pekerjaan yang diteruskan kepada subkontraktor dapat luput dari pemeriksaan.'],
    ['tekanan', 'Mekanisme', 'Bagaimana keputusan pembeli memengaruhi kondisi kerja pemasok?', 'Harga yang ditekan dan tenggat pendek dapat mendorong lembur berlebih atau pengalihan pekerjaan ke fasilitas yang belum diperiksa.'],
    ['audit', 'Perbandingan', 'Apa beda cakupan audit dan tingkat kelulusan?', 'Cakupan membandingkan pabrik yang diaudit dengan seluruh pabrik. Kelulusan membandingkan pabrik yang lolos dengan yang diaudit.'],
    ['klaim', 'Miskonsepsi', 'Apa penyebut angka daur ulang 35% dalam kasus H&M?', 'Penyebutnya pakaian yang dikumpulkan melalui program pengembalian. Angka itu tidak menggambarkan seluruh pakaian yang dijual.'],
    ['tindak', 'Pengendalian', 'Apa bukti bahwa temuan audit telah ditangani?', 'Periksa ulang perbaikan di lokasi dan catat apakah pelanggaran yang sama muncul kembali pada periode berikutnya.'],
    ['insentif', 'Contoh', 'Bagaimana menyelaraskan bonus pembelian dengan tanggung jawab sosial?', 'Syaratkan verifikasi kondisi kerja sebelum memberi bonus atas harga dan ketepatan pengiriman.'],
  ]),
  ...deck(11, [
    ['otonomi', 'Prinsip', 'Mengapa rumah mode LVMH memerlukan otonomi desain?', 'Gaya yang khas membedakan merek dalam satu grup. Penyeragaman desain bisa menghilangkan alasan pelanggan memilih merek tertentu.'],
    ['pusat', 'Klasifikasi', 'Fungsi mana yang ditangani kantor pusat LVMH dalam kasus?', 'Keuangan, akuntansi, hukum dan pajak. Presiden tiap rumah mode menyusun rencana bisnisnya sendiri.'],
    ['mutu', 'Perbandingan', 'Bagaimana kebebasan desain berjalan bersama standar produksi?', 'Desainer bebas mengeksplorasi ide. Perajin berlatih dan mengikuti urutan kerja rinci agar hasil konsisten.'],
    ['sinergi', 'Konsep', 'Kapan kepemilikan bersama menciptakan sinergi?', 'Ketika manfaat tambahan seperti penghematan distribusi melebihi biaya koordinasi dan kerugian akibat benturan antarmerek.'],
    ['gerai', 'Pengendalian', 'Apa tanda perluasan distribusi mengikis eksklusivitas?', 'Proporsi barang terjual dengan harga penuh turun di wilayah ekspansi dibanding wilayah serupa setelah pengaruh musim dikendalikan.'],
    ['platform', 'Miskonsepsi', 'Mengapa omzet daring belum menunjukkan nilai tambahan bagi LVMH?', 'Sebagian pembeli mungkin hanya pindah dari butik. Perhitungkan kontribusi butik yang hilang serta biaya pengiriman dan retur.'],
  ]),
  ...deck(12, [
    ['hub', 'Mekanisme', 'Bagaimana pusat transit Dubai memperluas jangkauan Emirates?', 'Satu penerbangan masuk dapat memasok penumpang ke beberapa rute lanjutan jika jadwal transit memungkinkan.'],
    ['jaringan', 'Miskonsepsi', 'Mengapa rute yang tampak rugi mungkin perlu dipertahankan?', 'Penutupan bisa menghilangkan kontribusi penumpang sambungan pada rute lain yang lebih besar daripada penghematan bersih rute asal.'],
    ['tetap', 'Konsep', 'Mengapa penurunan penumpang menekan laba begitu cepat?', 'Pendapatan tiket menghilang sementara banyak biaya armada tetap harus dibayar. Biaya tetap per penumpang pun meningkat.'],
    ['impas', 'Rumus', 'Bagaimana menghitung tingkat keterisian impas tanpa kargo?', 'Bagi biaya tetap penerbangan dengan kontribusi per penumpang, lalu bagi jumlah penumpang impas itu dengan kapasitas kursi.'],
    ['kargo', 'Rumus', 'Bagaimana menilai peran kargo saat pendapatan penumpang jatuh?', 'Bagi tambahan pendapatan kargo dengan penurunan pendapatan penumpang. Bandingkan pula biaya untuk menilai dampaknya pada laba.'],
    ['layanan', 'Contoh', 'Apa yang menjaga konsistensi layanan premium Emirates?', 'Seleksi awak dan pelatihan layanan mengubah janji merek menjadi pengalaman yang dapat diulang pada berbagai penerbangan.'],
  ]),
  ...deck(13, [
    ['merek', 'Mekanisme', 'Apa yang mendukung perubahan Samsung menuju merek premium?', 'Riset desain memperbaiki pengalaman produk. Komunikasi global dan gerai khusus membantu pelanggan memahami manfaatnya.'],
    ['waktu', 'Prosedur', 'Bagaimana mengurangi waktu pengembangan tanpa memotong uji mutu?', 'Cari antrean persetujuan yang berulang dan satukan keputusan yang tumpang tindih. Pertahankan pengujian teknis.'],
    ['lab', 'Konsep', 'Apa peran C-Lab dalam inovasi Samsung?', 'Program ini memberi ruang bagi karyawan untuk menguji gagasan baru sebelum perusahaan memutuskan apakah akan mengembangkannya.'],
    ['komponen', 'Perbandingan', 'Apa manfaat dan risiko memproduksi komponen sendiri?', 'Koordinasi desain dan pasokan bisa lebih erat. Namun kapasitas yang dibangun menyerap modal dan berisiko menganggur.'],
    ['peluang', 'Rumus', 'Berapa biaya ekonomi transfer komponen ketika pabrik penuh?', 'Tambahkan biaya variabel produksi dan kontribusi penjualan luar yang dikorbankan akibat transfer internal.'],
    ['segmen', 'Miskonsepsi', 'Mengapa kenaikan pendapatan semikonduktor belum membuktikan margin naik?', 'Biaya segmen bisa tumbuh lebih cepat. Laba operasi grup tidak memisahkan hasil setiap divisi.'],
  ]),
  ...deck(14, [
    ['platform', 'Konsep', 'Apa ciri model awal Alibaba sebagai perantara?', 'Alibaba mempertemukan penjual kecil dan pembeli. Pedagang tetap memiliki persediaan dalam model pasar daring awal ini.'],
    ['jejaring', 'Mekanisme', 'Bagaimana efek jaringan bekerja di pasar daring dua sisi?', 'Ragam penjual menarik pembeli. Bertambahnya pembeli meningkatkan peluang penjualan sehingga penjual lain tertarik bergabung.'],
    ['transaksi', 'Perbandingan', 'Apa beda nilai transaksi pasar dan pendapatan platform?', 'Nilai transaksi mengukur barang yang diperdagangkan. Pendapatan platform berasal dari bagian yang menjadi haknya seperti komisi dan iklan.'],
    ['margin', 'Rumus', 'Bagaimana membaca kenaikan pendapatan disertai penurunan laba operasi positif?', 'Margin operasi turun karena laba operasi sebagai pembilang mengecil sementara pendapatan sebagai penyebut membesar.'],
    ['asli', 'Pengendalian', 'Bagaimana menilai verifikasi keaslian barang secara berimbang?', 'Periksa barang palsu yang lolos lewat sampel acak dan hitung penjual sah yang keliru ditolak.'],
    ['ritel', 'Perbandingan', 'Apa konsekuensi masuk ke ritel fisik bagi Alibaba?', 'Toko dapat mendekatkan stok ke pembeli tetapi menambah biaya sewa, persediaan dan pengelolaan lokasi.'],
  ]),
  ...deck(15, [
    ['portofolio', 'Prinsip', 'Mengapa P&G melepas sebagian merek?', 'Portofolio yang lebih kecil memungkinkan dana dan perhatian manajemen dipusatkan pada kategori yang dianggap paling menjanjikan.'],
    ['mitra', 'Mekanisme', 'Bagaimana Connect and Develop memperluas sumber inovasi?', 'P&G memanfaatkan teknologi dari mitra luar sehingga tim internal dapat mengembangkan gagasan yang sudah memiliki dasar teknis.'],
    ['ulang', 'Pengendalian', 'Mengapa teknologi dari mitra belum tentu mempercepat peluncuran?', 'Tim internal dapat mengulang pekerjaan yang sudah dilakukan. Standar penerimaan bukti bersama membantu mengurangi pengulangan.'],
    ['varian', 'Miskonsepsi', 'Kapan penjualan varian baru melebihkan pertumbuhan kategori?', 'Saat pembelian varian baru menggantikan pembelian produk lama milik grup. Kurangi kontribusi yang hilang untuk mengukur hasil tambahan.'],
    ['kategori', 'Prinsip', 'Apa yang perlu menyertai tanggung jawab penjualan unit kategori?', 'Wewenang atas keputusan yang memengaruhi penjualan, misalnya promosi lokal dalam batas anggaran dan pedoman merek.'],
    ['stok', 'Rumus', 'Bagaimana membedakan kiriman ke peritel dari penjualan ke konsumen?', 'Tanpa kehilangan atau retur, penjualan akhir sama dengan persediaan awal ditambah kiriman lalu dikurangi persediaan akhir.'],
  ]),
];
