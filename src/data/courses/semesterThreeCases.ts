export interface LessonCase {
  scenario: string;
  question: string;
  choices: [string, string, string];
  correct: 0 | 1 | 2;
  explanation: string;
}

export const semesterThreeCases: Record<string, Partial<Record<number, LessonCase>>> = {
  MNU108: {
    1: {
      scenario: 'Tim bazar menjual 150 paket dan mencapai target, tetapi biaya kemasan naik sehingga laba turun.',
      question: 'Bagaimana menilai kinerja tim?',
      choices: ['Target penjualan tercapai, tetapi efisiensi pemakaian sumber daya perlu ditinjau.', 'Efisiensi pasti naik karena paket yang terjual banyak.', 'Tim tidak efektif karena biaya naik.'],
      correct: 0,
      explanation: 'Efektivitas dinilai terhadap tujuan. Untuk tujuan volume, tim efektif. Untuk efisiensi, bandingkan biaya kemasan per paket dengan target atau periode pembanding, lalu telusuri penyebab selisihnya.',
    },
    2: {
      scenario: 'Pemasok utama kafe berhenti menerima pesanan, sementara kebiasaan pelanggan bergeser ke pembayaran digital.',
      question: 'Mana yang paling langsung berasal dari task environment?',
      choices: ['Perkembangan teknologi pembayaran.', 'Pemasok yang berhenti menerima pesanan.', 'Pandangan tim soal layanan yang baik.'],
      correct: 1,
      explanation: 'Pemasok punya hubungan operasional langsung dengan organisasi. Perkembangan teknologi yang lebih luas termasuk general environment, sedangkan pandangan bersama tim mencerminkan budaya internal.',
    },
    3: {
      scenario: 'Merek lokal ingin menguji pasar negara tetangga dengan modal terbatas. Produksi masih bisa ditangani pabrik di Indonesia.',
      question: 'Langkah awal mana yang paling sesuai dengan batas modal itu?',
      choices: ['Mendirikan anak perusahaan dan pabrik baru.', 'Mengakuisisi produsen di negara tujuan.', 'Menguji ekspor melalui distributor lokal.'],
      correct: 2,
      explanation: 'Ekspor memungkinkan pengujian permintaan tanpa mendirikan fasilitas produksi di negara tujuan. Kontrol distribusi bisa lebih terbatas, sehingga syarat layanan dan data penjualan perlu disepakati dengan distributor.',
    },
    4: {
      scenario: 'Manajer pengadaan mengetahui salah satu penawar dimiliki saudaranya. Penawar tersebut menawarkan harga terendah.',
      question: 'Apa tindakan yang paling menjaga integritas keputusan?',
      choices: ['Ungkapkan hubungan tersebut dan serahkan penilaian kepada pihak independen.', 'Pilih penawar itu karena harga sudah objektif.', 'Tolak penawar diam-diam tanpa dokumentasi.'],
      correct: 0,
      explanation: 'Harga rendah tidak menghapus konflik kepentingan. Pengungkapan dan penilaian independen membantu menjaga keputusan dapat diperiksa dan semua penawar diperlakukan adil.',
    },
    5: {
      scenario: 'Tujuan awal tim layanan adalah “meningkatkan kepuasan pelanggan”. Tim harus menentukan ukuran keberhasilan untuk triwulan ini.',
      question: 'Rumusan mana yang paling mudah dipantau?',
      choices: ['Buat pelanggan lebih senang secepatnya.', 'Naikkan skor survei dari 76 ke 84 sebelum akhir triwulan, dengan metode survei yang sama.', 'Jadikan tim layanan lebih proaktif.'],
      correct: 1,
      explanation: 'Rumusan kedua menetapkan titik awal, target, tenggat, dan cara ukur yang bisa dibandingkan. Tim masih perlu menilai apakah targetnya realistis dan sesuai dengan tujuan layanan.',
    },
    6: {
      scenario: 'Dua pemasok lolos syarat dasar. Tim punya waktu dua hari dan belum dapat memperkirakan peluang gangguan pengiriman dari masing-masing pemasok.',
      question: 'Apa keputusan yang mencerminkan bounded rationality?',
      choices: ['Anggap peluang gangguan kedua pemasok sama tanpa bukti.', 'Tunda keputusan sampai semua kemungkinan diketahui.', 'Tetapkan ambang mutu dan waktu kirim, lalu pilih alternatif yang memenuhi ambang setelah memeriksa bukti yang tersedia.'],
      correct: 2,
      explanation: 'Keputusan rasional dibatasi informasi dan waktu. Satisficing memilih alternatif yang memenuhi ambang yang masuk akal, setelah mengevaluasi bukti yang sempat dikumpulkan.',
    },
    7: {
      scenario: 'Staf pemasaran tetap melapor ke kepala fungsi untuk pengembangan kompetensi, sekaligus menerima arahan dari manajer proyek untuk peluncuran produk.',
      question: 'Struktur mana yang paling tepat menggambarkan situasi itu?',
      choices: ['Matriks.', 'Fungsional murni.', 'Divisional murni.'],
      correct: 0,
      explanation: 'Struktur matriks menggabungkan otoritas fungsi dan proyek. Manfaat koordinasi lintas fungsi datang bersama risiko prioritas bertabrakan, sehingga keputusan dan jalur eskalasi perlu dibagi dengan jelas.',
    },
  },
  SII306: {
    1: {
      scenario: 'Toko punya catatan penjualan harian. Manajer hanya ingin tahu barang mana yang harus dipesan ulang besok.',
      question: 'Keluaran SIA mana yang paling cocok untuk keputusan itu?',
      choices: ['Arsip semua transaksi yang diurutkan menurut kasir.', 'Daftar SKU dengan stok tersedia, laju penjualan, dan ambang pemesanan ulang.', 'Salinan jurnal penjualan tanpa data persediaan.'],
      correct: 1,
      explanation: 'Data transaksi perlu diolah sesuai keputusan. Stok dan laju penjualan membantu memilih barang, sementara ambang pemesanan memberi kriteria tindak lanjut.',
    },
    2: {
      scenario: 'Analisis menunjukkan penjualan turun 12%. Tim ingin mengetahui apakah penurunan berasal dari retur, jumlah pesanan, atau harga.',
      question: 'Analisis apa yang dibutuhkan pada langkah ini?',
      choices: ['Prediktif, karena ingin meramal penjualan bulan depan.', 'Preskriptif, karena ingin memilih promosi terbaik.', 'Diagnostik, karena ingin mencari penyebab perubahan.'],
      correct: 2,
      explanation: 'Deskriptif menjawab apa yang terjadi. Diagnostik menelusuri mengapa itu terjadi. Pecah perubahan menurut komponen dan cek apakah datanya cukup sebelum menarik kesimpulan.',
    },
    3: {
      scenario: 'Dalam diagram proses penjualan, toko mengirim konfirmasi ke pelanggan yang dimodelkan pada pool terpisah.',
      question: 'Penghubung BPMN mana yang tepat di antara dua pool itu?',
      choices: ['Message flow.', 'Sequence flow.', 'Data association sebagai urutan aktivitas.'],
      correct: 0,
      explanation: 'Message flow menunjukkan pertukaran pesan antarpeserta yang berada di pool terpisah. Sequence flow menunjukkan urutan pekerjaan dalam satu pool.',
    },
    4: {
      scenario: 'Satu faktur bisa memuat banyak produk. Produk yang sama bisa muncul di banyak faktur dengan jumlah berbeda.',
      question: 'Di mana kuantitas tiap produk sebaiknya dicatat?',
      choices: ['Di tabel produk, satu kuantitas tetap per SKU.', 'Di entitas detail faktur yang menghubungkan faktur dan produk.', 'Di tabel faktur, dalam satu kolom kuantitas gabungan.'],
      correct: 1,
      explanation: 'Kuantitas merupakan atribut hubungan antara faktur dan produk. Detail faktur memecah relasi banyak-ke-banyak dan menyimpan jumlah untuk setiap baris transaksi.',
    },
    5: {
      scenario: 'Aplikasi membolehkan staf menyimpan faktur untuk ID pelanggan yang belum terdaftar.',
      question: 'Aturan basis data apa yang langsung mencegah data yatim tersebut?',
      choices: ['Urutkan faktur berdasarkan tanggal.', 'Beri indeks pada total faktur.', 'Wajibkan foreign key dari faktur ke ID pelanggan yang valid.'],
      correct: 2,
      explanation: 'Foreign key menjaga integritas referensial. Pengurutan dan indeks bisa membantu pembacaan atau kinerja, tetapi tidak memastikan pelanggan yang dirujuk benar-benar ada.',
    },
    6: {
      scenario: 'Satu pegawai bisa menerima pembayaran, mencatat penerimaan, dan menyetujui penghapusan piutang.',
      question: 'Perubahan proses mana yang menangani risiko utamanya?',
      choices: ['Pisahkan penerimaan kas, pencatatan, dan persetujuan penghapusan piutang.', 'Percepat pencatatan dengan template yang sama.', 'Tambahkan rekap piutang tanpa penelaah independen.'],
      correct: 0,
      explanation: 'Pemisahan tugas mengurangi peluang satu orang mengambil dana dan menutupi jejak melalui pencatatan atau penghapusan. Rekonsiliasi independen memperkuat kontrol tersebut.',
    },
    7: {
      scenario: 'Bagian utang menerima tagihan 50 unit. Pesanan pembelian mencatat 50 unit, tetapi gudang baru menerima 42.',
      question: 'Apa yang dilakukan sebelum menyetujui pembayaran?',
      choices: ['Bayar penuh karena tagihan sama dengan pesanan.', 'Tahan persetujuan dan selidiki selisih melalui three-way match.', 'Ubah laporan penerimaan menjadi 50 agar dokumen cocok.'],
      correct: 1,
      explanation: 'Three-way match membandingkan pesanan, bukti penerimaan, dan tagihan. Selisih 8 unit harus diklarifikasi atau ditangani sesuai kebijakan sebelum pembayaran disetujui.',
    },
  },
};
