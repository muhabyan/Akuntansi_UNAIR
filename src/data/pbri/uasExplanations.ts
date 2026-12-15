/** Primary learning topic (not official Sub-CPMK mapping) and question-specific reasoning. */
export const UAS_EXPLANATIONS: Record<string, [number, string]> = {
  "C01": [
    1,
    "Pikirkan siapa yang menggunakan laporan, siapa menyusun, dan apa yang auditor dapat jamin. Reasonable assurance mengurangi audit risk ke tingkat rendah yang dapat diterima, bukan nol."
  ],
  "C02": [
    2,
    "Pembatasan sudah muncul sebelum acceptance; bedakan keputusan menerima klien dari keputusan opini setelah audit berlangsung. Akses bukti adalah prasyarat penting."
  ],
  "C03": [
    3,
    "Investasi langsung menyebabkan auditor berpotensi memperoleh manfaat dari hasil laporan. Disclosure tidak otomatis menghilangkan kepentingan finansial atau larangan etika."
  ],
  "C04": [
    4,
    "Bandingkan dua penjelasan atas satu temuan: promo yang sah dan pencatatan revenue tanpa transfer kendali. Bukti pengiriman/acceptance membantu membedakannya."
  ],
  "C05": [
    5,
    "Occurrence menguji transaksi selama periode, existence menguji saldo pada tanggal laporan. Mulailah dari buku bila ingin mengetahui apakah sesuatu yang tercatat benar-benar terjadi atau ada."
  ],
  "C06": [
    5,
    "Untuk mencari utang hilang, jangan mulai dari daftar utang yang sudah tercatat. Mulai dari bukti penerimaan barang atau pembayaran setelah akhir tahun; telusuri kapan kewajiban timbul."
  ],
  "C07": [
    7,
    "Covenant adalah syarat perjanjian utang. Jika salah saji mengubah status pemenuhan syarat, keputusan pemberi pinjaman bisa berubah meski nominal kecil."
  ],
  "C08": [
    6,
    "Informasi yang salah tidak bisa diperbaiki dengan paragraf penekanan. EOM bukan cara menghindari opini modifikasian."
  ],
  "C09": [
    6,
    "Pisahkan tiga pertanyaan: basis going concern tepat atau tidak, ketidakpastian material ada atau tidak, dan disclosure memadai atau tidak. Ketiganya menentukan bentuk laporan."
  ],
  "C10": [
    9,
    "Pelanggan hilang belum berarti laporan salah. Hubungkan kejadian bisnis dengan akun: persediaan mungkin sulit dijual, piutang sulit tertagih, aset mungkin turun nilai."
  ],
  "C11": [
    9,
    "Tone at the top yang buruk memengaruhi banyak proses sekaligus; respons harus mengubah strategi audit keseluruhan, lalu turun ke pengujian akun."
  ],
  "C12": [
    10,
    "Seratus dokumen yang berasal dari sumber yang sama dapat mengulang kelemahan yang sama. Bukti kontradiktif perlu diselesaikan, bukan dihitung jumlahnya saja."
  ],
  "C13": [
    10,
    "Recalculation mengulang hitungan; reperformance mengulang prosedur. Contoh: menghitung total gaji berbeda dengan menjalankan ulang pencocokan timesheet terhadap approval."
  ],
  "C14": [
    10,
    "Preliminary mencari area berisiko, substantive menguji angka dengan ekspektasi yang cukup presisi. Perbandingan yang sama bisa punya tujuan berbeda tergantung desain prosedurnya."
  ],
  "C15": [
    11,
    "Reviewer perlu dapat merekonstruksi alasan kesimpulan dari jejak yang nyata. Isi dokumentasi yang kurang berdasarkan pekerjaan yang benar-benar dilakukan, bukan membuat bukti baru seolah sudah ada."
  ],
  "C16": [
    12,
    "Pressure menjelaskan dorongan, opportunity menjelaskan kesempatan, rationalization menjelaskan pembenaran. Ketiganya indikator untuk merancang prosedur, bukan putusan fraud."
  ],
  "C17": [
    13,
    "Pelatihan menunjukkan kebijakan, tetapi tanpa tindak lanjut belum ada bukti budaya akuntabilitas atau monitoring bekerja. Cari minutes, eskalasi dan tindakan korektif."
  ],
  "C18": [
    14,
    "Satu walkthrough membuktikan alur tertentu ditelusuri, bukan bahwa approval bekerja sepanjang tahun. Pilih bukti operating effectiveness sesuai frekuensi, perubahan dan risiko."
  ],
  "C19": [
    13,
    "Aturan otomatis hanyalah seandal konfigurasi dan akses yang menopangnya. Jika admin dapat mengganti limit tanpa review, output normal hari ini tidak cukup untuk membuktikan aturan selalu sama."
  ],
  "C20": [
    14,
    "Jika jejak transaksi hanya tersedia melalui pemrosesan otomatis, substantive saja mungkin tidak cukup. Uji kontrol yang menghasilkan data tersebut; tetap lakukan substantive pada area material."
  ],
  "C21": [
    14,
    "Dua kegagalan bukan otomatis salah saji moneter. Tanyakan siapa, kapan, mengapa, apakah sistematis dan apakah ada kontrol kompensasi."
  ],
  "C22": [
    15,
    "Menguji apakah aturan menolak input salah adalah test data. Menghitung ulang diskon transaksi nyata adalah parallel simulation. Pilih sesuai pertanyaan audit."
  ],
  "C23": [
    15,
    "Nol exception hanya bermakna jika populasi dan aturan pencarian andal. Jika data void tidak diekspor, algoritme sempurna pun tidak bisa menemukannya."
  ],
  "C24": [
    10,
    "Pemilihan item terbesar menjawab item tersebut saja. Untuk menyimpulkan populasi, desain sampling yang relevan atau prosedur atas sisa populasi."
  ],
  "C25": [
    15,
    "Ubah kata 'cek' menjadi kata kerja yang dapat diuji: pilih item, cocokkan sumber, hitung ulang, catat exception. Sertakan timing dan extent berdasarkan risiko."
  ],
  "N01": [
    10,
    "Mulai rata-rata saldo, bukan saldo akhir: (800+1.200)/2. Turnover 7,3 berarti 7,3 kali setahun; DSO 50 berarti perkiraan 50 hari."
  ],
  "N02": [
    10,
    "Gunakan COGS karena inventory dicatat dengan basis biaya. DIO berbanding terbalik dengan turnover; gunakan angka sebelum pembulatan saat menghitung selisih."
  ],
  "N03": [
    10,
    "Hitung margin masing-masing tahun dulu, lalu selisih. −7 pp adalah pengurangan langsung 25−32; perubahan relatif membagi selisih dengan margin awal 32."
  ],
  "N04": [
    10,
    "Reklasifikasi utang jangka panjang menjadi lancar menambah denominator, bukan mengubah kas atau total utang. Rasio turun karena kewajiban segera meningkat."
  ],
  "N05": [
    10,
    "Current ratio memakai semua aset lancar; quick ratio mengeluarkan inventory dan prepaid karena tidak langsung tersedia untuk membayar utang."
  ],
  "N06": [
    10,
    "EBIT turun 40% berarti tersisa 60%: 420×0,6. Bunga tetap 140. Coverage menunjukkan kemampuan laba operasi menutup bunga, bukan kepastian pembayaran kas."
  ],
  "N07": [
    10,
    "Rugi mengurangi equity dari 600 menjadi 450, sedangkan debt tetap. Rasio naik karena denominator mengecil; nyatakan definisi debt."
  ],
  "N08": [
    7,
    "Keluarkan gain sekali sesuai asumsi soal, lalu 5% dari benchmark normal. Performance dihitung dari overall, bukan langsung dari PBT."
  ],
  "N09": [
    7,
    "Perubahan laba aktual dapat memengaruhi materiality. Hitung ulang overall dan performance, lalu tanyakan apakah bukti yang sudah diperoleh masih memadai."
  ],
  "N10": [
    7,
    "Tiga kesalahan dinyatakan independen dan searah, sehingga dapat dijumlah dalam ilustrasi. Nilai > threshold tidak langsung menentukan pervasive."
  ],
  "N11": [
    12,
    "Konversi semua persen ke desimal, hitung IR×CR, baru bagi AR. CR lebih tinggi berarti DR yang dapat diterima turun."
  ],
  "N12": [
    12,
    "Soal pertama mencari AR dengan perkalian; soal kedua mencari DR dengan pembagian. Target AR lebih kecil berarti perlu respons audit lebih kuat."
  ],
  "N13": [
    10,
    "Kalikan saldo setiap kelompok dengan loss rate yang diberikan; jumlahkan hasil, bukan persentasenya. Selisih allowance memengaruhi nilai bersih piutang."
  ],
  "N14": [
    10,
    "NRV bukan harga jual bruto; kurangi biaya jual dan, jika ada, biaya penyelesaian. Bandingkan per unit dengan biaya, lalu kalikan jumlah unit."
  ],
  "N15": [
    5,
    "Gunakan transfer kendali, bukan tanggal invoice. Asumsikan delivery 31 Desember pada transaksi kedua memang memindahkan kendali. Gross menjumlah magnitudo; net memperhitungkan arah."
  ],
  "N16": [
    10,
    "Bedakan penyesuaian bank karena timing (deposit in transit/outstanding cheque) dari penyesuaian buku karena transaksi belum tercatat (bank charge). Kedua saldo harus sama."
  ],
  "N17": [
    14,
    "Empat kegagalan dari 50 = 8%, bukan 4%. Bandingkan tolerable rate, tetapi evaluasi sampling risk dan penyebab sebelum memutuskan reliance."
  ],
  "N18": [
    10,
    "Ekspektasi payroll berasal dari jumlah pegawai × gaji × bulan. Selisih yang melampaui toleransi perlu diinvestigasi; belum otomatis sebesar salah saji."
  ],
  "N19": [
    10,
    "CCC menunjukkan estimasi waktu kas terikat: hari piutang + hari inventory − hari utang. DPO dikurangkan karena kredit pemasok menunda pembayaran."
  ],
  "N20": [
    10,
    "Proyeksi rasio menggunakan nilai sampel, bukan jumlah item. Hasil 80 juta adalah estimasi populasi sesuai model soal; bukan otomatis jurnal koreksi."
  ],
  "T01": [
    14,
    "Pisahkan void (transaksi hilang) dari sync (periode salah). Kontrol perusahaan harus disebut sebelum cara auditor menguji efektivitasnya."
  ],
  "T02": [
    14,
    "Count tanpa review memengaruhi keandalan kuantitas; barang rusak memengaruhi nilai. Gunakan dua baris berbeda agar asersi dan prosedur tidak tertukar."
  ],
  "T03": [
    13,
    "Konflik approval adalah kelemahan wewenang; model ECL stale adalah kelemahan estimasi. Bukti kredit dan validasi model menjawab risiko yang berbeda."
  ],
  "T04": [
    14,
    "Progress tanpa bukti meningkatkan risiko pendapatan terlalu tinggi; variation order perlu diuji hak kontraktual. Invoice saja tidak cukup."
  ],
  "T05": [
    5,
    "Dokumen POD yang hilang terkait keberadaan/ketepatan periode revenue. Biaya Desember yang masuk Januari terkait completeness dan cut-off utang."
  ],
  "T06": [
    14,
    "Refund harus terhubung order yang sah; settlement harus cocok dengan sumber independen. Uji kontrol rekonsiliasi dan uji angka rekonsiliasi secara terpisah."
  ],
  "T07": [
    5,
    "Kas diterima tidak sama dengan revenue earned. Cek periode layanan dan kewajiban kontrak, serta akses yang dapat mengubah tanggal."
  ],
  "T08": [
    13,
    "Pisahkan ghost employee (occurrence) dan lembur tak sah (accuracy/occurrence). Kontrolnya berasal dari HR dan approval independen."
  ],
  "T09": [
    13,
    "Perubahan vendor bank memunculkan risiko pembayaran tidak sah; invoice tanpa PO memunculkan risiko pembelian tidak terjadi. Three-way match bukan bukti mutlak semua transaksi sah."
  ],
  "T10": [
    14,
    "Pemegang kas tidak seharusnya menjadi satu-satunya reviewer rekonsiliasi. Cek lama perlu ditelusuri, bukan otomatis dihapus."
  ],
  "T11": [
    5,
    "Biaya maintenance rutin bukan otomatis aset; disposals yang masih di register mengganggu existence. Uji jenis pengeluaran dan dokumen pelepasan."
  ],
  "T12": [
    6,
    "Register legal kurang lengkap adalah risiko liabilitas; larangan akses surat pengacara adalah masalah bukti. Jangan menyamakan keduanya sebagai salah saji yang sudah diketahui."
  ],
  "T13": [
    12,
    "Hubungan pihak berelasi membutuhkan identifikasi dan pengungkapan sesuai fakta. Transaksi tanpa alasan bisnis perlu diuji; hubungan keluarga saja tidak membuktikan fraud."
  ],
  "T14": [
    10,
    "Estimasi warranty tergantung data klaim dan asumsi. Review model dan kontrol perubahan, kemudian uji perhitungan serta sensitivitas secara independen."
  ],
  "T15": [
    13,
    "Board oversight terkait budaya dan monitoring; keterlambatan exception report terkait informasi dan komunikasi. Pilih komponen berdasarkan mekanisme yang gagal."
  ],
  "T16": [
    13,
    "Migrasi mengancam completeness/accuracy data; akses vendor mengancam integritas dan override. Uji rekonsiliasi old/new dan log akses."
  ],
  "T17": [
    10,
    "Konfirmasi melalui klien mengurangi keandalan karena auditor kehilangan kontrol jalur; inquiry count tidak cukup membuktikan existence. Pilih prosedur alternatif."
  ],
  "T18": [
    11,
    "Identitas sampel dan hasil deviation adalah jejak bukti. Perbaikan dokumentasi harus mencerminkan prosedur aktual, bukan membuat hasil fiktif."
  ],
  "T19": [
    15,
    "Harga negatif perlu test data untuk aturan input. Ekspor void yang hilang perlu validasi completeness populasi sebelum menjalankan analitik."
  ],
  "T20": [
    6,
    "Keduanya material tetapi sebab modifikasi berbeda: salah saji diketahui vs keterbatasan bukti. Pervasiveness pada kasus kedua menyebabkan disclaimer."
  ],
  "K01": [
    15,
    "Mulai margin sebagai sinyal, lalu pisahkan risiko tanggal posting dan keberadaan inventory. Uji aturan POS melalui TOC, sedangkan bukti transfer kendali dan test count menguji angka. Opini hanya setelah hasil diketahui."
  ],
  "K02": [
    14,
    "Turnover 4x lebih lambat dari 6x, lalu hitung NRV barang rusak. Risiko valuation berbeda dari existence akibat count oleh staf gudang. Salah saji 75+40 =115 juta melebihi materiality, tetapi pervasiveness masih perlu dinilai."
  ],
  "K03": [
    12,
    "Hitung ECL tiap kelompok sebelum menjumlah, kemudian telusuri penyebab model stale dan konflik approval. Gap 27 di bawah 40 tidak otomatis immaterial karena ada indikasi bias dan target modal."
  ],
  "K04": [
    9,
    "Hitung progres dengan metode yang diberikan. Tekanan bonus dan estimasi tanpa review menjadi sinyal fraud risk; verifikasi progress dan cost-to-complete. Adverse hanya jika salah saji material pervasive tetap tidak dikoreksi."
  ],
  "K05": [
    14,
    "Karena platform diasumsikan agent, bagian merchant bukan revenue platform. Uji asumsi kontrak, refund dan settlement. Besarnya salah saji tidak menggantikan evaluasi pervasiveness."
  ],
  "K06": [
    12,
    "Reklasifikasi mengubah kewajiban lancar dan rasio, bukan total utang. Hubungkan likuiditas dengan forecast dan pendanaan, lalu bedakan ketepatan basis going concern serta kecukupan pengungkapan."
  ],
  "K07": [
    5,
    "Tiga dari dua belas bulan telah diberikan: revenue 60 dan kewajiban 180. Overstatement revenue dan understatement liability merupakan dua sisi dari satu kesalahan, bukan 360."
  ],
  "K08": [
    12,
    "Selisih payroll 300 juta adalah sinyal, bukan nilai fraud. Uji leavers, lembur, dan rekening duplikat. Jika ghost payment ditemukan, nilai aspek kualitatif dan kemungkinan meluas."
  ],
  "K09": [
    14,
    "Observed deviation 15% mengukur kegagalan approval, bukan kerugian uang. Rekening vendor sama dengan pegawai adalah red flag; verifikasi ownership dan transaksi sebelum kesimpulan."
  ],
  "K10": [
    6,
    "Kriteria provisi diberikan terpenuhi, sehingga hitung estimasi dan salah saji lain tanpa overlap. Jika bukti cukup dan material non-pervasive, qualified; bila bukti tidak cukup, gunakan jalur limitation."
  ],
  "K11": [
    5,
    "Repair 120 seharusnya beban; penyusutan 12 sudah dibukukan, sehingga selisih laba dan nilai PPE 108. Disposal adalah risiko berbeda; jangan menghitung nilai tanpa data."
  ],
  "K12": [
    15,
    "Gap migrasi 80 perlu ditelusuri, bukan langsung dianggap salah saji. CR naik menurunkan allowable DR. Rekonsiliasi sumber dan konfirmasi independen dapat memberi bukti alternatif."
  ],
  "K13": [
    10,
    "Rekonsiliasi menjelaskan selisih timing dan transaksi belum dibukukan. Cek fiktif mengubah kualitas bukti; telusuri efek sebenarnya di ledger sebelum menentukan jurnal."
  ],
  "K14": [
    5,
    "Barang konsinyasi milik pemasok bukan aset entitas; barang sendiri di pihak ketiga harus dinilai untuk completeness. Gross 350 dan net 50 tidak boleh dipakai untuk mengabaikan masing-masing salah saji."
  ],
  "K15": [
    6,
    "Nilai inventory 900 juta jauh di atas threshold, tetapi masih harus mencoba prosedur alternatif. Jika tidak cukup dan dampak potensial pervasive, disclaimer, bukan adverse."
  ]
};
