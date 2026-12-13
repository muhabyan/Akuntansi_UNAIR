import type { MeetingContent, PracticeReport } from './akdasPraUTS';

// Latihan interaktif tersedia melalui registri kuis, kartu, dan bank soal AKK106.
type Lesson = Omit<MeetingContent, 'quiz' | 'flashcards' | 'bankQuestions' | 'templates' | 'references' | 'practiceReports'> & {
  standards: string[];
  practice: PracticeReport;
  journal?: PracticeReport;
};

function journal(
  title: string,
  caseDescription: string,
  step: string,
  rows: [event: string, account: string, debit: string, credit: string][],
): PracticeReport {
  return {
    title, caseDescription, rawData: [], requiredOutputs: [],
    stepByStepSolution: [step],
    finalReport: {
      title: 'Jurnal dalam juta rupiah',
      columns: ['Peristiwa', 'Akun', 'Debit', 'Kredit'],
      rows,
    },
  };
}

const lessons: Lesson[] = [
  {
    meeting: 8,
    title: 'Accounting for Receivables',
    topicGroup: 'Toko sudah menyerahkan barang, tetapi pembeli belum membayar. Berapa yang layak diharapkan masuk ke rekening?',
    standards: ['IFRS 9', 'Kieso dkk., Intermediate Accounting IFRS edisi ke-5, Bab 6, PDF hlm. 532–533 dan 537'],
    learningObjectives: [
      'Membedakan piutang usaha dari wesel tagih.',
      'Menghitung cadangan akhir dan jurnal penyesuaian dari daftar umur piutang.',
      'Memisahkan pokok dan bunga wesel antarperiode.',
    ],
    prerequisite: ['Penjualan kredit, jurnal penyesuaian, dan saldo normal akun kontra aset.'],
    conceptMap: ['Penjualan kredit → umur piutang → estimasi kerugian → nilai neto → penagihan atau hapus buku.'],
    sections: [
      {
        heading: 'Kapan timbul hak tagih?',
        paragraphs: [
          'Saat toko menyerahkan barang secara kredit dan hanya perlu menunggu jatuh tempo untuk menagih, toko mendebit Piutang Usaha dan mengkredit Penjualan. Penerimaan uang kemudian mendebit Kas dan mengkredit Piutang Usaha. Pendapatan hanya muncul sekali.',
          'Wesel tagih memuat janji tertulis untuk membayar. Jika pelanggan mengganti tagihan dengan wesel senilai sama, debit Wesel Tagih dan kredit Piutang Usaha. Untuk wesel berbunga sederhana, pisahkan pokok dari bunga yang sudah menjadi hak perusahaan.',
        ],
        formulas: ['Bunga sederhana = pokok × suku bunga tahunan × bagian tahun yang telah berlalu'],
      },
      {
        heading: 'Mengukur risiko sebelum tagihan jatuh tempo',
        paragraphs: [
          'Untuk piutang dagang jangka pendek tanpa komponen pendanaan signifikan, estimasikan kerugian kredit sepanjang umur piutang. Dalam latihan ini, kelompokkan pelanggan dengan risiko serupa menurut lama tunggakan. Tarif tiap kelompok sudah mempertimbangkan pengalaman penagihan, kondisi kini, dan perkiraan ke depan.',
          'Jumlah hasil perkalian tiap saldo dengan tarifnya menjadi target saldo kredit cadangan. Bandingkan target dengan saldo cadangan yang sudah dibukukan. Saldo debit awal memperbesar penyesuaian yang diperlukan.',
        ],
        formulas: ['Piutang neto = piutang bruto − cadangan kerugian kredit'],
      },
      {
        heading: 'Menghapus satu tagihan',
        paragraphs: [
          'Ketika pemulihan suatu tagihan tidak lagi dapat diharapkan secara wajar, hapus bagian tersebut dari pembukuan. Untuk tagihan yang telah dicadangkan penuh, debit Cadangan Kerugian Kredit dan kredit Piutang Usaha. Perbarui pula rincian saldo pelanggan.',
        ],
      },
    ],
    workedExamples: [{
      title: 'Wesel melewati akhir tahun',
      case: 'Pada 1 November, toko menerima wesel Rp24 juta, bunga 9% setahun, jatuh tempo empat bulan kemudian. Gunakan hitungan bulan.',
      solutionSteps: [
        'Bunga empat bulan = Rp24 juta × 9% × 4/12 = Rp720.000.',
        'Pada 31 Desember, dua bulan sudah berlalu. Debit Piutang Bunga dan kredit Pendapatan Bunga masing-masing Rp360.000.',
        'Saat pelunasan, debit Kas Rp24.720.000. Kredit Wesel Tagih Rp24 juta, Piutang Bunga Rp360.000, dan Pendapatan Bunga Rp360.000.',
      ],
      conclusion: 'Kas diterima sekaligus, sedangkan tiap tahun memperoleh dua bulan pendapatan bunga.',
    }],
    practice: {
      title: 'Rekonsiliasi cadangan toko',
      caseDescription: 'Gunakan satuan juta rupiah. Susun daftar umur piutang akhir bulan.',
      rawData: ['Belum jatuh tempo 80 dengan tarif 1%.', 'Terlambat 1–30 hari 20 dengan tarif 6%.', 'Cadangan bersaldo kredit 0,5 sebelum penyesuaian.'],
      requiredOutputs: ['Hitung saldo target, jurnal penyesuaian, dan piutang neto.'],
      stepByStepSolution: [
        'Target kredit 0,8 + 1,2 = 2. Tambahan yang diperlukan 2 − 0,5 = 1,5.',
        'Debit Beban Kerugian Kredit 1,5 dan kredit Cadangan Kerugian Kredit 1,5.',
      ],
      finalReport: {
        title: 'Piutang akhir bulan (juta rupiah)',
        columns: ['Kelompok', 'Bruto', 'Cadangan', 'Neto'],
        rows: [['Belum jatuh tempo', '80', '0,8', '79,2'], ['Terlambat', '20', '1,2', '18,8'], ['Total', '100', '2', '98']],
      },
    },
    journal: journal(
      'Jurnal wesel tagih dari penerimaan sampai pelunasan',
      'Pada contoh wesel Rp24 juta, anggap pelanggan mengganti piutang usaha dengan wesel bernilai sama pada 1 November. Perusahaan tidak membuat jurnal pembalik.',
      'Bunga dua bulan pertama menjadi piutang pada 31 Desember. Saat wesel lunas, hapus piutang bunga itu dan akui pendapatan hanya untuk dua bulan berikutnya.',
      [
        ['1 November', 'Wesel Tagih', '24', ''],
        ['', 'Piutang Usaha', '', '24'],
        ['31 Desember', 'Piutang Bunga', '0,36', ''],
        ['', 'Pendapatan Bunga', '', '0,36'],
        ['1 Maret', 'Kas', '24,72', ''],
        ['', 'Wesel Tagih', '', '24'],
        ['', 'Piutang Bunga', '', '0,36'],
        ['', 'Pendapatan Bunga', '', '0,36'],
      ],
    ),
    commonMistakes: ['Menjurnal seluruh saldo target sebagai beban tanpa memeriksa saldo cadangan sebelumnya.'],
    quickSummary: ['Daftar umur piutang menentukan saldo akhir cadangan. Jurnal penyesuaian hanya mencatat selisih menuju saldo itu.'],
  },
  {
    meeting: 9,
    title: 'Plant Assets, Natural Resources, and Intangible Assets',
    topicGroup: 'Sebuah mesin perlu dipasang, diuji, dan dirawat. Pengeluaran mana yang membentuk harga perolehannya?',
    standards: ['IAS 16', 'IAS 38', 'Kieso dkk., Intermediate Accounting IFRS edisi ke-5, Bab 10, PDF hlm. 858–859'],
    learningObjectives: [
      'Memilah biaya perolehan dan beban pemeliharaan.',
      'Menghitung penyusutan sampai tanggal pelepasan serta laba atau rugi pelepasan.',
      'Membedakan penyusutan, deplesi, dan amortisasi.',
    ],
    prerequisite: ['Akun kontra aset dan jurnal penyesuaian.'],
    conceptMap: ['Biaya perolehan → siap digunakan → alokasi biaya → nilai tercatat → pelepasan.'],
    sections: [
      {
        heading: 'Menentukan biaya sampai aset siap dipakai',
        paragraphs: [
          'Mesin produksi digunakan selama beberapa periode. Pada model biaya, mulailah dengan harga setelah diskon, pajak pembelian yang tidak dapat dipulihkan, dan biaya langsung untuk membawa mesin ke lokasi dan kondisi yang diperlukan. Contohnya ongkos kirim dan pemasangan.',
          'Pelatihan operator dan perawatan rutin dibebankan ketika terjadi. Untuk penggantian komponen besar yang memenuhi syarat pengakuan aset, catat komponen baru dan hentikan pengakuan nilai tercatat komponen lama.',
        ],
      },
      {
        heading: 'Mengalokasikan biaya sepanjang masa pakai',
        paragraphs: [
          'Mulai penyusutan saat aset siap digunakan. Garis lurus sesuai untuk konsumsi manfaat yang merata. Jika jam kerja mesin lebih mewakili pemakaian, bagi jumlah yang dapat disusutkan dengan taksiran jam total, lalu kalikan dengan jam aktual.',
          'Sebelum menjual aset, catat penyusutan sampai tanggal pelepasan. Pada model biaya, keluarkan harga perolehan dan akumulasi penyusutan dari buku. Perhitungkan rugi penurunan nilai jika ada.',
        ],
        formulas: [
          'Penyusutan tahunan garis lurus = (biaya perolehan − nilai residu) ÷ umur manfaat',
          'Laba atau rugi pelepasan = hasil pelepasan neto − nilai tercatat',
        ],
      },
      {
        heading: 'Sumber daya alam dan hak takberwujud',
        paragraphs: [
          'Untuk ilustrasi deplesi tambang, alokasikan biaya berdasarkan unit yang diekstraksi. Biaya yang melekat pada hasil tambang yang belum dijual tetap dalam persediaan.',
          'Lisensi dengan masa manfaat terbatas diamortisasi sejak siap digunakan. Aset takberwujud dengan umur manfaat takterbatas diuji penurunan nilainya setidaknya setiap tahun tanpa amortisasi rutin.',
        ],
      },
    ],
    workedExamples: [{
      title: 'Menjual kendaraan setelah tiga tahun',
      case: 'Kendaraan seharga Rp150 juta dengan residu Rp30 juta disusutkan selama enam tahun secara garis lurus. Setelah tiga tahun penuh, kendaraan dijual Rp85 juta. Abaikan biaya penjualan dan penurunan nilai.',
      solutionSteps: [
        'Penyusutan tahunan = (150 − 30) ÷ 6 = 20 juta. Akumulasi tiga tahun = 60 juta.',
        'Nilai tercatat 90 juta. Harga jual 85 juta menghasilkan rugi 5 juta.',
        'Dalam juta rupiah, debit Kas 85, Akumulasi Penyusutan 60, dan Rugi Pelepasan 5. Kredit Kendaraan 150.',
      ],
      conclusion: 'Bandingkan hasil penjualan dengan nilai tercatat pada tanggal jual.',
    }],
    practice: {
      title: 'Alokasi biaya tambang',
      caseDescription: 'Hitung hanya komponen deplesi. Abaikan biaya pengolahan dan persediaan awal.',
      rawData: ['Biaya neto setelah residu Rp360 juta untuk 60.000 ton.', 'Perusahaan menambang 9.000 ton dan menjual 7.000 ton.'],
      requiredOutputs: ['Alokasikan deplesi ke HPP dan persediaan akhir.'],
      stepByStepSolution: [
        'Tarif = Rp360 juta ÷ 60.000 = Rp6.000 per ton. Deplesi produksi = Rp54 juta.',
        'Sebanyak 2.000 ton masih di gudang, sehingga Rp12 juta dari alokasi tetap berada dalam persediaan.',
      ],
      finalReport: {
        title: 'Deplesi menurut aliran unit',
        columns: ['Tujuan', 'Ton', 'Deplesi (Rp juta)'],
        rows: [['HPP', '7.000', '42'], ['Persediaan akhir', '2.000', '12'], ['Total', '9.000', '54']],
      },
    },
    journal: journal(
      'Jurnal deplesi dan penjualan hasil tambang',
      'Gunakan hasil latihan tambang. Tunjukkan hanya bagian deplesi dalam biaya produksi dan beban pokok penjualan.',
      'Saat penambangan, seluruh deplesi masuk ke persediaan. Ketika 7.000 ton terjual, pindahkan Rp42 juta ke HPP. Sisanya Rp12 juta tetap dalam persediaan.',
      [
        ['Produksi', 'Persediaan Hasil Tambang', '54', ''],
        ['', 'Akumulasi Deplesi', '', '54'],
        ['Penjualan', 'Harga Pokok Penjualan', '42', ''],
        ['', 'Persediaan Hasil Tambang', '', '42'],
      ],
    ),
    commonMistakes: ['Menyusutkan aset untuk setahun penuh ketika baru siap digunakan di tengah tahun.', 'Mengurangi nilai tercatat dengan nilai residu sekali lagi saat penjualan.'],
    quickSummary: ['Biaya perolehan mencakup penyiapan aset. Pola pemanfaatan menentukan metode alokasi, sedangkan tanggal pelepasan menentukan batas penyusutan.'],
  },
  {
    meeting: 10,
    title: 'Liabilities',
    topicGroup: 'Pinjaman, tagihan pemasok, dan garansi sama-sama dapat mewajibkan perusahaan mengeluarkan sumber daya. Cara mengukurnya berbeda.',
    standards: ['IAS 1', 'IAS 37', 'Kieso dkk., Intermediate Accounting IFRS edisi ke-5, Bab 12, PDF hlm. 1019'],
    learningObjectives: [
      'Memilah liabilitas jangka pendek dan jangka panjang.',
      'Mengakui bunga terutang sesuai waktu yang berlalu.',
      'Membedakan provisi dari liabilitas kontinjensi.',
    ],
    prerequisite: ['Akrual beban, nilai pokok, dan bunga sederhana.'],
    conceptMap: ['Peristiwa masa lalu → kewajiban kini → pengukuran → klasifikasi → pelunasan.'],
    sections: [
      {
        heading: 'Membaca tanggal pelaporan dan jadwal angsuran',
        paragraphs: [
          'Utang pemasok yang diselesaikan dalam siklus operasi normal termasuk jangka pendek meskipun siklus itu melebihi setahun. Untuk pinjaman biasa, teliti angsuran yang jatuh tempo dalam 12 bulan serta hak perusahaan pada tanggal pelaporan untuk menunda penyelesaian setidaknya 12 bulan.',
          'Pisahkan angsuran pokok jangka pendek dari bagian jangka panjang. Bunga yang telah berjalan dan belum dibayar menimbulkan utang bunga tersendiri. Bunga masa depan belum seluruhnya menjadi beban hari ini.',
        ],
      },
      {
        heading: 'Menghitung biaya pinjaman',
        paragraphs: [
          'Untuk wesel sederhana yang terbit pada nilai nominal tanpa biaya transaksi, catat kas masuk sebagai utang sebesar pokok. Debit Beban Bunga dan kredit Utang Bunga untuk bunga yang terakumulasi sampai tanggal pelaporan.',
          'Pada obligasi, kupon menentukan pembayaran kas berkala. Jika kupon lebih kecil dari imbal hasil pasar pada penerbitan, obligasi biasa dengan pelunasan pada nominal akan terbit dengan diskonto. Dalam metode bunga efektif, diskonto ini menambah nilai tercatat utang secara bertahap.',
        ],
        formulas: ['Bunga wesel sederhana = pokok × tarif tahunan × bulan berjalan ÷ 12'],
      },
      {
        heading: 'Kapan ketidakpastian dicatat?',
        paragraphs: [
          'Provisi diakui ketika peristiwa masa lalu menimbulkan kewajiban kini, arus keluar sumber daya kemungkinan besar terjadi, dan jumlahnya dapat diestimasi secara andal. Untuk banyak garansi mutu yang serupa, gunakan perkiraan biaya tertimbang berdasarkan peluang setiap hasil.',
          'Jika kewajiban hanya mungkin ada atau arus keluar belum cukup mungkin, evaluasi pengungkapan liabilitas kontinjensi di catatan. Secara umum, jika kemungkinan arus keluar sangat kecil, pengungkapan tersebut tidak diperlukan.',
        ],
      },
    ],
    workedExamples: [{
      title: 'Membagi bunga antarperiode',
      case: 'Perusahaan menerbitkan wesel nominal Rp60 juta pada 1 Desember, bunga sederhana 12% setahun selama tiga bulan. Pokok dan bunga dibayar saat jatuh tempo.',
      solutionSteps: [
        'Kas masuk Rp60 juta menambah Utang Wesel sebesar jumlah yang sama.',
        'Pada 31 Desember, debit Beban Bunga dan kredit Utang Bunga Rp600.000 untuk satu bulan.',
        'Pada pelunasan, debit Utang Wesel Rp60 juta, Utang Bunga Rp600.000, dan Beban Bunga Rp1,2 juta. Kredit Kas Rp61,8 juta.',
      ],
      conclusion: 'Dari bunga Rp1,8 juta, hanya Rp1,2 juta menjadi beban tahun berikutnya.',
    }],
    practice: {
      title: 'Bagian pinjaman yang segera jatuh tempo',
      caseDescription: 'Susun cuplikan liabilitas per 31 Desember dalam juta rupiah.',
      rawData: ['Utang usaha 25 jatuh tempo Januari.', 'Pokok pinjaman 120 diangsur 30 setiap 30 Juni selama empat tahun ke depan. Perusahaan berhak mengikuti jadwal tersebut.', 'Bunga terutang 2 dibayar Januari.'],
      requiredOutputs: ['Hitung total jangka pendek dan jangka panjang.'],
      stepByStepSolution: ['Hanya satu angsuran pokok jatuh tempo dalam 12 bulan. Sisanya 120 − 30 = 90.', 'Tambahkan utang usaha dan utang bunga ke angsuran pertama.'],
      finalReport: {
        title: 'Liabilitas (juta rupiah)',
        columns: ['Pos', 'Jangka pendek', 'Jangka panjang'],
        rows: [['Utang usaha', '25', '0'], ['Pokok pinjaman', '30', '90'], ['Bunga terutang', '2', '0'], ['Total', '57', '90']],
      },
    },
    journal: journal(
      'Jurnal di buku penerbit wesel',
      'Telusuri wesel Rp60 juta sejak uang diterima pada 1 Desember sampai jatuh tempo tiga bulan kemudian. Perusahaan tidak membuat jurnal pembalik.',
      'Beban satu bulan pada tahun pertama menjadi utang bunga. Beban dua bulan berikutnya baru diakui pada tahun kedua.',
      [
        ['1 Desember', 'Kas', '60', ''],
        ['', 'Utang Wesel', '', '60'],
        ['31 Desember', 'Beban Bunga', '0,6', ''],
        ['', 'Utang Bunga', '', '0,6'],
        ['1 Maret', 'Utang Wesel', '60', ''],
        ['', 'Utang Bunga', '0,6', ''],
        ['', 'Beban Bunga', '1,2', ''],
        ['', 'Kas', '', '61,8'],
      ],
    ),
    commonMistakes: ['Membebankan bunga yang sudah diakui tahun lalu untuk kedua kalinya saat pelunasan.', 'Mencatat seluruh pengeluaran masa depan yang direncanakan sebagai provisi.'],
    quickSummary: ['Pisahkan pokok dan bunga, periksa hak menunda pelunasan, lalu nilai ketidakpastian berdasarkan bukti yang tersedia.'],
  },
  {
    meeting: 11,
    title: 'Corporations: Organization, Share Transactions, Dividends & Retained Earnings',
    topicGroup: 'Ikuti perubahan hak pemegang saham sejak penerbitan hingga pembagian dividen.',
    standards: ['IAS 32', 'Kieso dkk., Intermediate Accounting IFRS edisi ke-5, Bab 14, PDF hlm. 1181 dan 1196–1200'],
    learningObjectives: [
      'Memisahkan modal saham, agio, saldo laba, dan saham treasuri.',
      'Menentukan saham beredar dan dividen tunai yang terutang.',
      'Merekonsiliasi ekuitas akhir dengan transaksi pemilik dan laba.',
    ],
    prerequisite: ['Persamaan akuntansi dan proses penutupan akun nominal.'],
    conceptMap: ['Saham diterbitkan → saham treasuri → saham beredar → dividen → saldo laba akhir.'],
    sections: [
      {
        heading: 'Modal disetor dan laba yang ditahan',
        paragraphs: [
          'Perseroan mencatat kekayaan dan kewajibannya secara terpisah dari pemilik. Saat perseroan menerbitkan saham biasa bernominal, jumlah lembar dikali nominal masuk ke Modal Saham. Kelebihan harga terbit di atas nominal masuk ke Agio Saham. Abaikan biaya penerbitan dalam latihan ini.',
          'Penjualan saham lama antarinvestor di bursa tidak mengubah kas perseroan. Bedakan transaksi ini dari penerbitan saham baru yang menghasilkan setoran kepada perseroan.',
        ],
      },
      {
        heading: 'Menghitung saham beredar',
        paragraphs: [
          'Pembelian kembali saham sendiri yang disimpan sebagai saham treasuri mengurangi ekuitas. Dengan metode biaya, debit Saham Treasuri sebesar kas yang dibayarkan dan kredit Kas. Saham treasuri tidak ikut menerima dividen.',
          'Untuk soal dengan beberapa kelas saham, baca hak tiap kelas terlebih dahulu. Saham preferen dapat memiliki prioritas dividen dan syarat kumulatif. Dalam contoh berikut, seluruh saham adalah saham biasa dengan hak identik.',
        ],
        formulas: ['Saham beredar = saham diterbitkan − saham treasuri'],
      },
      {
        heading: 'Membedakan pengesahan dan pembayaran',
        paragraphs: [
          'Ketika dividen tunai disahkan dan kewajiban timbul, debit Saldo Laba dan kredit Utang Dividen. Pencatatan daftar pemegang saham menentukan penerima. Saat pembayaran, debit Utang Dividen dan kredit Kas.',
          'Pemecahan saham dua untuk satu menggandakan jumlah lembar dan membagi dua nominal tiap lembar. Total modal saham dan persentase kepemilikan setiap pemegang tetap sama.',
        ],
      },
    ],
    workedExamples: [{
      title: 'Menerbitkan saham di atas nominal',
      case: 'PT Rona menerbitkan 20.000 lembar bernominal Rp500 dengan harga Rp800 per lembar. Semua dibayar tunai.',
      solutionSteps: [
        'Kas masuk = 20.000 × Rp800 = Rp16 juta.',
        'Nominal total = 20.000 × Rp500 = Rp10 juta. Agio = Rp16 juta − Rp10 juta = Rp6 juta.',
        'Debit Kas Rp16 juta, kredit Modal Saham Rp10 juta, dan kredit Agio Saham Rp6 juta.',
      ],
      conclusion: 'Ekuitas bertambah Rp16 juta. Laba periode berjalan tetap karena seluruh kenaikan berasal dari pemilik.',
    }],
    practice: {
      title: 'Jembatan saldo laba',
      caseDescription: 'Susun laporan saldo laba sederhana tanpa koreksi periode lalu.',
      rawData: ['Saldo laba awal Rp18 juta dan laba neto Rp7 juta.', 'Dari 30.000 lembar diterbitkan, 5.000 merupakan saham treasuri. Dividen tunai Rp100 per saham beredar disahkan pada akhir tahun.'],
      requiredOutputs: ['Hitung utang dividen dan saldo laba akhir.'],
      stepByStepSolution: ['Saham beredar 25.000 lembar, sehingga timbul utang dividen Rp2,5 juta.', 'Tambahkan laba neto dan kurangi dividen yang telah disahkan.'],
      finalReport: {
        title: 'Perubahan saldo laba',
        columns: ['Pos', 'Rp juta'],
        rows: [['Saldo awal', '18'], ['Laba neto', '7'], ['Dividen', '(2,5)'], ['Saldo akhir', '22,5']],
      },
    },
    journal: journal(
      'Jurnal dividen dari pengesahan sampai pembayaran',
      'Dalam latihan saldo laba, 25.000 saham beredar berhak atas Rp100 per lembar. Anggap dividen dibayarkan pada awal tahun berikutnya.',
      'Perseroan mengurangi saldo laba saat kewajiban timbul. Tanggal pencatatan pemegang saham hanya menentukan penerima. Pembayaran kemudian melunasi utang.',
      [
        ['Pengesahan', 'Saldo Laba', '2,5', ''],
        ['', 'Utang Dividen', '', '2,5'],
        ['Pembayaran', 'Utang Dividen', '2,5', ''],
        ['', 'Kas', '', '2,5'],
      ],
    ),
    commonMistakes: ['Menghitung dividen atas seluruh saham diterbitkan ketika ada saham treasuri.', 'Memasukkan agio saham ke pendapatan.'],
    quickSummary: ['Tentukan siapa yang menerima kas dan kapan kewajiban dividen timbul. Pisahkan perubahan modal disetor dari perubahan saldo laba.'],
  },
  {
    meeting: 12,
    title: 'Investments',
    topicGroup: 'Dua investasi dapat menghasilkan kas yang sama dan pendapatan yang berbeda. Mulailah dari hak yang diperoleh investor.',
    standards: ['IFRS 9', 'IAS 28', 'Kieso dkk., Intermediate Accounting IFRS edisi ke-5, Bab 16, PDF hlm. 1377 dan 1390–1392'],
    learningObjectives: [
      'Mengidentifikasi investasi utang dan investasi ekuitas.',
      'Menghitung hasil bunga efektif dan perubahan nilai tercatat obligasi.',
      'Menjelaskan pengaruh laba dan dividen pada metode ekuitas.',
    ],
    prerequisite: ['Bunga akrual, harga nominal, dan hak pemegang saham.'],
    conceptMap: ['Hak kontraktual → model bisnis atau tingkat pengaruh → dasar pengukuran → pendapatan dan arus kas.'],
    sections: [
      {
        heading: 'Investasi utang dan arus kas kontraktual',
        paragraphs: [
          'Investor obligasi bertindak sebagai kreditur. Untuk menentukan pengukuran, periksa apakah pembayaran menurut kontrak semata-mata berupa pokok dan bunga atas sisa pokok. Jika syarat itu terpenuhi, lihat cara portofolio dikelola.',
        ],
        bullets: [
          'Tujuan menagih arus kas kontraktual umumnya mengarah ke biaya perolehan diamortisasi.',
          'Tujuan menagih sekaligus menjual umumnya mengarah ke nilai wajar melalui penghasilan komprehensif lain (FVOCI).',
          'Jika salah satu syarat untuk kedua kategori itu tidak terpenuhi, gunakan nilai wajar melalui laba rugi (FVTPL). Latihan ini mengabaikan opsi penetapan khusus.',
        ],
      },
      {
        heading: 'Memisahkan kupon dan hasil efektif',
        paragraphs: [
          'Pada obligasi biasa dengan biaya perolehan diamortisasi dan tanpa penurunan kualitas kredit, hitung kas menggunakan nominal. Gunakan nilai tercatat bruto awal periode untuk menghitung pendapatan bunga efektif. Kedua suku bunga harus memakai periode yang sama.',
        ],
        formulas: ['Kas kupon = nominal × tarif kupon per periode', 'Nilai bruto akhir = nilai bruto awal + bunga efektif − kupon diterima − pelunasan pokok'],
      },
      {
        heading: 'Saham dan pengaruh atas perusahaan lain',
        paragraphs: [
          'Saham untuk diperdagangkan diukur pada nilai wajar melalui laba rugi. Untuk investasi saham tertentu yang tidak diperdagangkan, pilihan FVOCI yang tidak dapat dibatalkan dapat dibuat saat pengakuan awal. Akumulasi perubahan nilai wajar saham tersebut tetap di ekuitas saat dijual.',
          'Jika investor berpengaruh signifikan tanpa mengendalikan entitas, metode ekuitas umumnya berlaku pada investasi di entitas asosiasi. Hak suara 20% atau lebih merupakan indikasi yang dapat dibantah dengan bukti lain. Periksa juga keterlibatan dalam keputusan kebijakan.',
        ],
      },
    ],
    workedExamples: [{
      title: 'Obligasi dibeli dengan premium',
      case: 'Investor membayar Rp104 juta untuk obligasi nominal Rp100 juta yang diukur pada biaya perolehan diamortisasi. Kupon 9% dibayar tiap akhir tahun dan hasil efektif 7% per tahun. Hitung satu tahun penuh tanpa pelunasan pokok atau kerugian kredit.',
      solutionSteps: [
        'Kas kupon = 9% × Rp100 juta = Rp9 juta.',
        'Pendapatan bunga = 7% × Rp104 juta = Rp7,28 juta.',
        'Debit Kas Rp9 juta. Kredit Pendapatan Bunga Rp7,28 juta dan Investasi Obligasi Rp1,72 juta.',
      ],
      conclusion: 'Nilai tercatat bruto turun menjadi Rp102,28 juta karena sebagian kas memulihkan premium pembelian.',
    }],
    practice: {
      title: 'Bagian laba entitas asosiasi',
      caseDescription: 'Investor menggunakan metode ekuitas sejak awal tahun. Semua angka dalam juta rupiah. Abaikan selisih dasar pengukuran dan perubahan ekuitas lain.',
      rawData: ['Harga perolehan 75 untuk kepemilikan 30%.', 'Laba asosiasi 40 dan dividen tunai total 10.'],
      requiredOutputs: ['Tentukan pendapatan, kas masuk, dan saldo investasi.'],
      stepByStepSolution: ['Bagian laba 30% × 40 = 12 menambah investasi dan pendapatan.', 'Kas dividen 30% × 10 = 3 mengurangi investasi karena bagian laba sudah diakui.'],
      finalReport: {
        title: 'Mutasi investasi (juta rupiah)',
        columns: ['Peristiwa', 'Mutasi', 'Saldo'],
        rows: [['Pembelian', '75', '75'], ['Bagian laba', '12', '87'], ['Penerimaan dividen', '(3)', '84']],
      },
    },
    journal: journal(
      'Jurnal investasi pada entitas asosiasi',
      'Gunakan kepemilikan 30% dalam latihan. Anggap pembelian dan pembayaran dividen dilakukan tunai, tanpa jeda antara pengesahan dan pembayaran dividen.',
      'Investor mengakui bagian laba sebesar Rp12 juta saat asosiasi memperoleh laba. Dividen Rp3 juta kemudian mengurangi nilai investasi menjadi Rp84 juta.',
      [
        ['Pembelian', 'Investasi pada Asosiasi', '75', ''],
        ['', 'Kas', '', '75'],
        ['Bagian laba', 'Investasi pada Asosiasi', '12', ''],
        ['', 'Bagian Laba Asosiasi', '', '12'],
        ['Dividen', 'Kas', '3', ''],
        ['', 'Investasi pada Asosiasi', '', '3'],
      ],
    ),
    commonMistakes: ['Mengalikan suku bunga efektif dengan nominal meskipun obligasi dibeli dengan premium atau diskonto.', 'Mengakui dividen lagi sebagai pendapatan pada metode ekuitas.'],
    quickSummary: ['Kupon mengatur penerimaan kas. Hasil efektif mengukur pendapatan bunga. Dalam metode ekuitas, bagian laba menambah investasi dan distribusi menguranginya.'],
  },
  {
    meeting: 13,
    title: 'Statement of Cash Flows',
    topicGroup: 'Perusahaan mencatat laba, tetapi kasnya menyusut. Telusuri tagihan pelanggan, belanja aset, dan pelunasan pendanaan.',
    standards: ['IAS 7'],
    learningObjectives: [
      'Mengklasifikasikan transaksi kas dan mengidentifikasi transaksi nonkas.',
      'Menentukan arus kas operasi dengan metode langsung dan tidak langsung.',
      'Mencocokkan saldo awal dengan saldo akhir kas dan setara kas.',
    ],
    prerequisite: ['Laba akrual, perubahan modal kerja, dan pelepasan aset tetap.'],
    conceptMap: ['Perubahan kas → operasi, investasi, pendanaan → rekonsiliasi saldo awal dan akhir.'],
    sections: [
      {
        heading: 'Apa yang masuk dalam laporan?',
        paragraphs: [
          'Kas meliputi uang tunai dan simpanan yang dapat ditarik sewaktu-waktu. Setara kas merupakan investasi jangka pendek sangat likuid yang mudah ditukar dengan jumlah kas yang diketahui dan berisiko kecil mengalami perubahan nilai. Transfer internal antarunsur kas dan setara kas tidak mengubah totalnya.',
        ],
        bullets: [
          'Operasi mencakup penerimaan pelanggan dan pembayaran kepada pemasok serta pegawai.',
          'Investasi mencakup pembelian mesin tunai dan penerimaan dari pelepasan mesin.',
          'Pendanaan mencakup setoran modal, penerimaan pinjaman, dan pelunasan pokok pinjaman.',
        ],
      },
      {
        heading: 'Dua cara menjelaskan kas operasi',
        paragraphs: [
          'Metode langsung menampilkan kelompok penerimaan dan pembayaran kas. Jika seluruh penjualan dilakukan secara kredit dan tidak ada retur atau penghapusan, gunakan pergerakan piutang untuk menurunkan kas yang diterima dari pelanggan.',
          'Pada metode tidak langsung dalam latihan ini, mulai dari laba neto. Tambahkan kembali beban nonkas seperti penyusutan, keluarkan laba pelepasan aset, lalu sesuaikan modal kerja operasi. Kenaikan aset operasi seperti piutang mengurangi kas relatif terhadap laba. Kenaikan utang pemasok menambahnya.',
        ],
        formulas: ['Penerimaan pelanggan = penjualan kredit + piutang awal − piutang akhir'],
      },
      {
        heading: 'Menelusuri transaksi di luar laba',
        paragraphs: [
          'Jika mesin dengan nilai tercatat 12 dijual tunai 15, laba pelepasan 3 sudah masuk laba neto. Kurangi 3 dalam rekonsiliasi operasi dan laporkan seluruh penerimaan 15 dalam investasi.',
          'Penerbitan saham untuk memperoleh peralatan tanpa kas tidak masuk ketiga arus kas. Ungkapkan transaksi investasi dan pendanaan nonkas yang relevan secara terpisah.',
        ],
      },
    ],
    workedExamples: [{
      title: 'Membuktikan kedua metode sama',
      case: 'Usaha jasa mencatat pendapatan kredit 90, beban upah 54, dan penyusutan 6 dalam juta rupiah. Piutang naik 8 dan utang upah naik 2. Tidak ada transaksi lain.',
      solutionSteps: [
        'Metode langsung menghasilkan penerimaan 90 − 8 = 82 dan pembayaran upah 54 − 2 = 52.',
        'Kas operasi = 82 − 52 = 30.',
        'Metode tidak langsung memulai dari laba 90 − 54 − 6 = 30. Tambahkan penyusutan 6, kurangi kenaikan piutang 8, lalu tambahkan kenaikan utang upah 2.',
      ],
      conclusion: 'Keduanya menghasilkan kas operasi 30. Kesamaan dengan laba di sini terjadi karena tiga penyesuaian saling menutup.',
    }],
    practice: {
      title: 'Mengapa saldo kas berkurang?',
      caseDescription: 'Susun laporan ringkas dalam juta rupiah. Abaikan dampak kurs.',
      rawData: ['Kas awal 32, arus kas operasi neto 26.', 'Membeli mesin tunai 45, menerima pinjaman 18, membayar pokok 6.'],
      requiredOutputs: ['Kelompokkan arus kas, lalu hitung kas akhir.'],
      stepByStepSolution: ['Kas investasi keluar 45. Pendanaan neto = 18 − 6 = 12.', 'Perubahan total = 26 − 45 + 12 = −7.'],
      finalReport: {
        title: 'Rekonsiliasi kas (juta rupiah)',
        columns: ['Pos', 'Jumlah'],
        rows: [['Saldo awal', '32'], ['Operasi', '26'], ['Investasi', '(45)'], ['Pendanaan', '12'], ['Saldo akhir', '25']],
      },
    },
    commonMistakes: ['Mengurangi penyusutan sekali lagi dari laba.', 'Menyajikan hanya keuntungan penjualan mesin sebagai arus kas investasi.'],
    quickSummary: ['Periksa perubahan kas dengan menjumlahkan ketiga aktivitas dan dampak kurs bila ada. Bandingkan hasilnya dengan saldo pada laporan posisi keuangan.'],
  },
  {
    meeting: 14,
    title: 'Financial Statement Analysis',
    topicGroup: 'Penjualan meningkat. Apakah perusahaan lebih menguntungkan dan lebih mampu membayar kewajibannya?',
    standards: [],
    learningObjectives: [
      'Menghitung perubahan antarperiode dan komposisi dalam satu periode.',
      'Menafsirkan likuiditas, solvabilitas, serta profitabilitas.',
      'Menguraikan imbal hasil aset dan merumuskan pertanyaan lanjutan.',
    ],
    prerequisite: ['Laporan laba rugi, laporan posisi keuangan, dan arus kas operasi.'],
    conceptMap: ['Tentukan pembanding → samakan dasar angka → hitung rasio → jelaskan perubahan → cari bukti pendukung.'],
    sections: [
      {
        heading: 'Memilih dasar perbandingan',
        paragraphs: [
          'Analisis horizontal mengukur perubahan pos dari tahun dasar. Bila angka dasar nol, tampilkan perubahan absolut karena persentase pertumbuhan tidak terdefinisi. Jika angka dasar negatif, jelaskan peralihan laba atau rugi secara langsung.',
          'Analisis vertikal menyatakan pos sebagai bagian dari angka acuan pada periode yang sama. Gunakan penjualan neto untuk komposisi laba rugi dan total aset untuk laporan posisi keuangan. Margin dari 8% ke 10% naik dua poin persentase atau 25% secara relatif.',
        ],
        formulas: ['Pertumbuhan = (nilai kini − nilai dasar) ÷ nilai dasar × 100%'],
      },
      {
        heading: 'Likuiditas dan solvabilitas',
        paragraphs: [
          'Rasio lancar menggambarkan cakupan kewajiban jangka pendek oleh aset lancar. Rasio cepat mempersempit pembilang menjadi kas, investasi jangka pendek yang likuid, dan piutang neto. Periksa juga umur piutang serta seberapa cepat persediaan dapat dijual.',
          'Untuk mengukur ketergantungan pada pendanaan kreditur, bandingkan total liabilitas dengan total aset. Kemampuan menutup bunga dapat dinilai dengan membagi laba sebelum bunga dan pajak dengan beban bunga. Bandingkan perusahaan sejenis dan periksa arus kasnya.',
        ],
        formulas: ['Rasio lancar = aset lancar ÷ liabilitas jangka pendek', 'Rasio liabilitas terhadap aset = total liabilitas ÷ total aset'],
      },
      {
        heading: 'Menguraikan imbal hasil aset',
        paragraphs: [
          'Laba dan penjualan mencakup satu periode. Total aset diukur pada tanggal tertentu. Gunakan rata-rata aset awal dan akhir sebagai pendekatan jika tidak ada data lebih rinci. Perubahan besar di tengah tahun dapat membuat rata-rata dua titik kurang mewakili.',
          'Margin mengukur laba per rupiah penjualan. Perputaran aset mengukur penjualan per rupiah aset rata-rata. Dua perusahaan dengan ROA sama dapat mencapainya melalui kombinasi margin dan perputaran yang berbeda.',
        ],
        formulas: ['ROA = laba neto ÷ rata-rata total aset', 'ROA = margin laba neto × perputaran aset'],
      },
    ],
    workedExamples: [{
      title: 'Likuiditas yang bergantung pada stok',
      case: 'Aset lancar terdiri dari kas 15, piutang neto 25, dan persediaan 60. Liabilitas jangka pendek 50. Semua angka dalam juta rupiah.',
      solutionSteps: [
        'Rasio lancar = (15 + 25 + 60) ÷ 50 = 2 kali.',
        'Rasio cepat = (15 + 25) ÷ 50 = 0,8 kali.',
        'Selisih 1,2 kali berasal dari persediaan. Periksa umur stok dan jadwal pembayaran sebelum menyimpulkan kemampuan melunasi tagihan.',
      ],
      conclusion: 'Angka lancar yang tinggi dapat menyembunyikan ketergantungan pada penjualan stok.',
    }],
    practice: {
      title: 'Menilai perubahan ROA',
      caseDescription: 'Bandingkan dua tahun menggunakan angka juta rupiah.',
      rawData: ['Tahun pertama penjualan 500, laba neto 50, rata-rata aset 400.', 'Tahun kedua penjualan 720, laba neto 54, rata-rata aset 600.'],
      requiredOutputs: ['Hitung margin neto, perputaran aset, dan ROA. Jelaskan bagaimana laba naik ketika ROA turun.'],
      stepByStepSolution: ['Margin tahun kedua 54 ÷ 720 = 7,5%. Perputaran aset = 720 ÷ 600 = 1,2 kali.', 'ROA turun karena margin dan perputaran sama-sama turun. Laba naik 8%, sedangkan aset rata-rata naik 50%. Telusuri komponen beban dan pemanfaatan aset baru.'],
      finalReport: {
        title: 'Dekomposisi ROA',
        columns: ['Ukuran', 'Tahun 1', 'Tahun 2'],
        rows: [['Margin neto', '10%', '7,5%'], ['Perputaran aset', '1,25 kali', '1,20 kali'], ['ROA', '12,5%', '9%']],
      },
    },
    commonMistakes: ['Membandingkan rasio perusahaan dengan siklus usaha yang sangat berbeda tanpa meninjau konteks.', 'Menganggap kenaikan penjualan pasti memperbaiki margin.'],
    quickSummary: ['Mulai dari pertanyaan bisnis. Jelaskan pembilang dan penyebut yang berubah, lalu uji penjelasan dengan catatan laporan keuangan serta arus kas.'],
  },
];

export const akdasPraUAS = {
  meetings: lessons.map(({ standards, practice, journal, ...lesson }) => ({
    ...lesson,
    references: [`Weygandt, Kimmel & Kieso, Financial Accounting: IFRS edisi ke-3, Bab ${lesson.meeting}`, ...standards],
    practiceReports: journal ? [practice, journal] : [practice],
    templates: [],
  })),
};
