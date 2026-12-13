// Daftar rilis aplikasi. Rilis terbaru ada di urutan pertama.
// Saat ada pembaruan yang perlu diumumkan: tambahkan satu objek baru di paling atas dan naikkan versinya.
// UpdateNotifier membaca LATEST_RELEASE, jadi tidak ada versi lain yang perlu diubah.
export interface AppRelease {
  version: string;
  /** Tanggal rilis dalam bentuk yang siap tampil. */
  date: string;
  /** Satu kalimat pendek untuk judul notifikasi. */
  headline: string;
  notes: string[];
}

export const RELEASES: AppRelease[] = [
  {
    version: 'v1.5.0',
    date: '13 Desember 2026',
    headline: 'Bacaan lebih terpusat dan Alat Belajar baru',
    notes: [
      'Geser sampul semester di beranda untuk memilih mata kuliah.',
      'Di laptop, kolom pencarian melebar ke kiri dan bacaan tetap di tengah saat daftar isi dibuka.',
      'Mulai atau jeda Pomodoro langsung dari Alat Belajar.',
    ],
  },
  {
    version: 'v1.4.0',
    date: '12 Desember 2026',
    headline: '47 simulasi interaktif dan pintasan UAS',
    notes: [
      'Materi tersusun dari TM 1 sampai 14. UTS dan UAS dihitung terpisah.',
      'Tersedia 47 simulasi interaktif. Gunakan pintasan UAS untuk langsung membuka latihan akhir semester.',
      'Tampilan bacaan diperbarui agar materi lebih mudah dibaca di ponsel maupun laptop.',
      'Peluang baru mendapat label “Baru” selama 24 jam pertama.',
      'Buka Perpajakan I atau II untuk melihat pembaruan dari DJP dan JDIH Kementerian Keuangan.',
      'Pembaruan aplikasi berjalan otomatis tanpa memuat ulang kuis yang sedang dikerjakan.',
    ],
  },
  {
    version: 'v1.3.9',
    date: '14 Oktober 2026',
    headline: 'Akuntansi Sektor Publik menuju UAS sesuai RPP',
    notes: [
      'AKK203 TM8-14 memuat sistem pusat/daerah, kinerja, audit, LSM, partai politik, BLU/BLUD dan pembacaan penelitian. Ulasan UAS tersedia terpisah.',
      'Tersedia 60 kuis, 42 flashcard dan 14 kasus dengan rujukan, langkah hitungan serta asumsi latihan. Identitas kartu dipertahankan ketika maknanya tetap.',
      'Diagram, tabel dan grafik menjelaskan basis laporan, konsolidasi, pengukuran kinerja serta batas hasil penelitian. Versi aturan lama dan pembaruan dipisahkan.',
      'Buku RPP, teks final SAK/ISAK 335 dan daftar artikel dosen masih perlu dilengkapi. Laporan audit mencatat celah sumber; materi pra-UTS dipertahankan.',
    ],
  },
  {
    version: 'v1.3.8',
    date: '13 Oktober 2026',
    headline: 'Pengantar Manajemen menuju UAS sesuai RPP',
    notes: [
      'MNU108 TM9–15 mengikuti Understanding Management edisi 12: perubahan, SDM, perilaku individu, leadership, motivasi, komunikasi/tim dan pengendalian. Ulasan UAS tersedia terpisah.',
      'Tersedia 60 kuis, 42 flashcard dan 14 kasus. Kasus yang ditugaskan RPP dibedakan dari latihan buatan dengan asumsi dan panduan analisis.',
      'Diagram dan tabel menjelaskan model, data historis serta batas penerapan. Istilah rasio keuangan, contoh hitungan dan beberapa kesalahan sumber mendapat catatan koreksi.',
      'Bacaan, ulasan UTS dan latihan pra-UTS dipertahankan. Materi ASP tetap ditunda.',
    ],
  },
  {
    version: 'v1.3.7',
    date: '12 Oktober 2026',
    headline: 'Audit sumber dan grafik materi setelah UTS',
    notes: [
      'Manajemen Keuangan menampilkan model MM dengan asumsi terpisah, kurva biaya modal, dividen residual, anggaran kas dan grafik ponsel dengan label terbaca.',
      'AKM II mendapat grafik obligasi, kupon konversi dan kerugian kredit. Perpajakan II memperjelas variabel rumus serta tarif berlapis PPh orang pribadi.',
      'Rujukan bab SIA dan klaim blockchain diperbaiki. PBR I membedakan contoh dokumentasi buku dari batas umum standar; Statistik memperjelas keputusan ANOVA dan indeks moving average.',
      'AKM I, Akuntansi Biaya, Pengantar Bisnis, Teori Ekonomi dan Akuntansi Manajemen mendapat grafik dan contoh sumber. EKPA menambahkan mekanisme tata kelola; Perpajakan I melengkapi dasar pasal dan batas penerapan.',
      'Laporan audit mencatat cakupan, sumber dan bagian yang masih perlu dilengkapi. Pengantar Manajemen dan ASP ditunda; Manajemen Stratejik diaudit secara baca saja.',
    ],
  },
  {
    version: 'v1.3.6',
    date: '12 Oktober 2026',
    headline: 'Manajemen Keuangan berlapis menuju UAS',
    notes: [
      'MNK102 mengikuti TM 9 sampai TM 15 pada kontrak kuliah: struktur modal, dividen, modal kerja, multinasional, merger dan akuisisi, serta corporate failure.',
      'Tersedia 60 kuis, 42 flashcard pra-UAS, dan 14 kasus dengan rujukan halaman dan pembahasan langkah hitungan. Bacaan membedakan bab buku edisi 15 dan 16 serta asumsi angka dari aturan atau data aktual.',
      'Bacaan berlapis memiliki diagram, cek pemahaman, dan contoh sumber. Ulasan UTS memakai kunci 0 dan UAS kunci 16. Artikel Corporate Failure dosen belum tersedia; sumber pelengkap dan batas cakupannya dijelaskan.',
    ],
  },
  {
    version: 'v1.3.5',
    date: '12 Oktober 2026',
    headline: 'Koreksi katalog Akuntansi semester 2 sampai 5',
    notes: [
      'Kode Semester III mengikuti tabel panduan: MNU108, MNK102, AKK202, AKK203, PJK301, SII306, dan AKA201, beserta kode FEB25603011 sampai FEB25603017 dan prasyaratnya.',
      'Akuntansi Manajemen memakai AKM301 (FEB25603020). Accounting Data Analytics memakai AKS301; Manajemen Stratejik tetap MNU307 di semester 5.',
      'AKM III mengikuti rincian panduan: 2 SKS, dengan total semester 4 sebesar 20 SKS. Prasyarat Internal Audit dan Metode Penelitian dinormalisasi menjadi SII306 dan MAS122.',
      'Tautan lama ASP, Manajemen Keuangan, dan Akuntansi Manajemen tetap membuka materi yang sama. Penyimpanan SIA dengan kode lama AKS301 dipindahkan sekali ke SII306 agar tidak bentrok dengan Analytics.',
    ],
  },
  {
    version: 'v1.3.4',
    date: '11 Oktober 2026',
    headline: 'Materi dan latihan pra-UAS Perpajakan II',
    notes: [
      'Perpajakan II PJK301 mencakup TM 9 sampai TM 15 sesuai RPP: 60 kuis, 42 flashcard, dan 14 kasus dengan rujukan halaman atau paragraf serta pembahasan hitungan bertahap.',
      'Contoh membedakan aturan tahun 2024 dan 2025, termasuk TER, natura, PPh OP/badan, PPN, serta simulasi pajak karbon dengan asumsi dan batas sumber yang dijelaskan.',
    ],
  },
  {
    version: 'v1.3.3',
    date: '11 Oktober 2026',
    headline: 'Latihan UAS AKM II dalam bahasa Inggris',
    notes: [
      'Kuis pra-UAS AKM II diperluas menjadi 60 soal berbahasa Inggris, dengan pembahasan Indonesia, rujukan halaman buku, dan pengecoh yang menguji kesalahan hitungan atau pencatatan.',
      'Bank soal pra-UAS berisi 14 kasus dengan tugas hitungan, jurnal, analisis, dan koreksi kesalahan. Prioritas latihan mengikuti RPP dan contoh Kieso sebagai perkiraan fokus ujian.',
    ],
  },
  {
    version: 'v1.3.2',
    date: '11 Oktober 2026',
    headline: 'Perbaikan materi dan latihan AKM II pasca-UTS',
    notes: [
      'AKM II TM 9 sampai TM 15 diperiksa terhadap buku Kieso IFRS edisi kelima dan RPP lokal. Rujukan bab, dividen saham, waran, EPS, serta investasi utang dan ekuitas diperbaiki.',
      'TM 15 kini memuat investasi ekuitas dan metode ekuitas. Latihan pasca-UTS berisi 35 kuis, 42 flashcard, dan 7 kasus esai serta hitungan dengan rujukan halaman PDF buku.',
    ],
  },
  {
    version: 'v1.3.1',
    date: '11 Oktober 2026',
    headline: 'Latihan pasca-UTS Pengauditan Berbasis Risiko I',
    notes: [
      'AKA201 TM 9 sampai TM 15 mendapat 56 soal kuis, 84 flashcard, dan 21 soal esai serta hitungan di bank soal. Topik dan penomoran mengikuti materi pasca-UTS.',
      'Pembahasan latihan memuat rujukan halaman atau paragraf sumber, istilah Inggris dengan penjelasan Indonesia, serta catatan pada angka dan rumusan yang berbeda dalam sumber.',
    ],
  },
  {
    version: 'v1.3.0',
    date: '11 Oktober 2026',
    headline: 'Materi pasca-UTS dan penataan tampilan',
    notes: [
      'Pengauditan Berbasis Risiko I (AKA201) TM 9 sampai TM 15 ditulis ulang mengikuti kontrak kuliah: perencanaan audit, bukti dan prosedur analitis, dokumentasi audit, model risiko, pengendalian internal, pengujian pengendalian dan substantif, sampai CAATs dan program audit. Setiap pertemuan dilengkapi diagram, tabel bernama, kasus, dan uji pemahaman.',
      'Penomoran pertemuan pasca-UTS mengikuti kontrak: TM 9 sampai TM 15 untuk AKK202, MNU108, PJK301, MNK201, AKA201, dan MNS301; TM 8 sampai TM 14 untuk Akuntansi Sektor Publik dan SIA. Pertemuan yang belum terbit tampil sebagai "Sedang disiapkan".',
      'Daftar mata kuliah semester 4 dan 5 disesuaikan dengan buku panduan. Mata kuliah yang belum terisi menampilkan keterangan "Materi sedang disiapkan".',
      'Manajemen Strategik (MNS301) mendapat 132 soal kuis, 176 flashcard, dan 14 kasus bank soal untuk TM 1 sampai TM 7.',
      'Judul tabel di mode laptop dan desktop dirapikan: ikon sejajar dengan baris pertama judul dan margin kirinya sama dengan teks kolom.',
    ],
  },
  {
    version: 'v1.2.0',
    date: 'Sebelum Oktober 2026',
    headline: 'Pembaruan otomatis dan bank soal semester 3',
    notes: [
      'Pembaruan otomatis real-time: deteksi update Vercel seketika saat membuka atau kembali ke aplikasi.',
      'Bank Soal & Kuis Komprehensif Semester 3 (Manajemen Keuangan, Akuntansi Sektor Publik, Akuntansi Manajemen, SIA).',
      'Penataan lisensi perlindungan hak cipta resmi pada seluruh kurikulum dan sistem.',
      'Optimasi performa caching dan pembersihan cache usang secara otomatis.',
    ],
  },
];

export const LATEST_RELEASE: AppRelease = RELEASES[0];
