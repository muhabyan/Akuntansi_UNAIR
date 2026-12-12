import type { Decision, Model } from './lessons'
import { fmt } from './format'

export const management: Record<string, Decision | Model> = {
  'MNU108/9': {
    title: 'Mengapa gudang kembali ke buku tulis?',
    prompt: 'Satu minggu setelah aplikasi stok diluncurkan, hanya 3 dari 12 petugas yang memakainya setiap hari. Label lama sering gagal dipindai. Petugas khawatir selisih data akan memengaruhi penilaian kerja.',
    start: 'Pilih langkah minggu kedua',
    options: [
      ['Hapus buku tulis di semua giliran kerja', 'Pencatatan bisa terputus.', 'Aturan baru menekan orang untuk pindah. Saat pemindai gagal, petugas kehilangan cara mencatat pengecualian. Hitung barang yang lolos tanpa catatan sebelum menilai adopsi.'],
      ['Uji label baru bersama satu regu dan sepakati cara melaporkan selisih', 'Dua hambatan bisa diuji.', 'Regu ikut merancang perubahan. Bandingkan keberhasilan pemindaian dan kelengkapan laporan selisih sebelum dan sesudah uji coba. Libatkan giliran malam sebelum memperluasnya.'],
      ['Ulangi pelatihan dengan label contoh yang baru', 'Latihan bisa lancar sementara operasi tersendat.', 'Pelatihan menguji keterampilan dasar. Coba ulangi dengan label lama dan tanyakan bagaimana petugas akan melaporkan selisih tanpa takut dihukum.'],
    ],
    tryNext: 'Jika pemindaian kini berhasil 99% tetapi pengguna harian tetap tiga orang, dugaan mana yang perlu diperiksa lebih dulu?',
  },
  'MNU108/10': {
    title: 'Siapa yang bisa mengambil alih besok?',
    prompt: 'Anggaran lembur dipotong selama tiga bulan. Hanya satu orang mampu menutup buku tanpa bantuan. Dua pegawai paruh waktu berminat belajar, tetapi rapat pelatihan selalu berlangsung seusai jam kerja mereka.',
    start: 'Atur pengembangan tim',
    options: [
      ['Beri seluruh tugas penutupan kepada pegawai berpengalaman', 'Kecepatan saat ini terjaga.', 'Tim tetap bergantung pada satu orang. Saat ia cuti, tidak ada pengganti yang pernah mengerjakan penutupan secara mandiri.'],
      ['Buka pendaftaran pelatihan malam untuk semua', 'Undangan merata, akses masih terbatas.', 'Uji inklusi lewat siapa yang benar-benar bisa ikut dan mencoba tugas. Jadwal di luar jam kerja tetap menyisihkan dua calon.'],
      ['Rotasi tugas terbimbing saat jam kerja dan uji kompetensi tiap peserta', 'Kapasitas cadangan bisa diukur.', 'Sisihkan waktu mentor dari tugas rutin. Ukur keberhasilan lewat jumlah peserta yang bisa menutup buku simulasi dengan akurat dan tepat waktu.'],
    ],
    tryNext: 'Bagaimana kamu mengukur penghematan lembur sekaligus memastikan tim siap ketika volume transaksi pulih?',
  },
  'MNU108/11': {
    title: 'Terlambat dua kali, siapa penyebabnya?',
    prompt: 'Dina menyerahkan laporan cabang dua hari terlambat dalam dua minggu terakhir. Kamu baru saja kecewa karena ia menolak tugas tambahan. Dalam rapat evaluasi, kamu harus menjelaskan keterlambatan itu.',
    start: 'Periksa kesan pertama',
    options: [
      ['Bandingkan waktu masuk data tiap cabang dan riwayat tugas Dina', 'Konteks mengubah diagnosis.', 'Ternyata data dari cabang yang sama juga terlambat untuk dua rekan lain. Tugas Dina di cabang lain selesai tepat waktu. Polanya mengarah ke alur kirim data.'],
      ['Cari kejadian lain saat Dina menolak pekerjaan', 'Bukti terkumpul secara selektif.', 'Kamu berisiko mengalami bias konfirmasi. Penolakan atas tugas tambahan belum menjelaskan waktu penerimaan data untuk tugas utama.'],
      ['Nyatakan bahwa Dina kurang disiplin', 'Sebab pribadi diasumsikan terlalu dini.', 'Dua kejadian menunjukkan pola waktu, tetapi penyebab situasional belum diperiksa. Pisahkan pengamatan dan penilaian dalam percakapan pribadi.'],
    ],
    tryNext: 'Susun satu pertanyaan yang memberi Dina ruang untuk mengoreksi kesanmu tanpa mengabaikan tenggat.',
  },
  'MNU108/12': {
    title: 'Satu tim, dua tingkat kesiapan',
    prompt: 'Raka antusias tetapi baru belajar rekonsiliasi. Mira sudah tiga kali memimpin rekonsiliasi dengan hasil akurat dan siap mengambil tanggung jawab lagi. Keduanya harus selesai Jumat.',
    start: 'Bagikan arahan',
    options: [
      ['Minta keduanya bekerja mandiri sampai Jumat', 'Masalah Raka mungkin terlambat terlihat.', 'Kesediaan Raka tinggi, keterampilannya masih berkembang. Tinjau contoh pertama bersamanya agar kesalahan tidak berulang di seluruh akun.'],
      ['Tunjukkan langkah awal kepada Raka dan sepakati hasil akhir dengan Mira', 'Intensitas arahan mengikuti kesiapan.', 'Periksa pekerjaan awal Raka, lalu kurangi bantuan saat ia makin terampil. Mira memilih metode sendiri dengan batas waktu dan jalur eskalasi yang jelas.'],
      ['Periksa setiap langkah keduanya secara langsung', 'Perhatian pemimpin menjadi hambatan.', 'Raka mendapat struktur, tetapi Mira harus menunggu persetujuan untuk tugas yang dikuasainya. Delegasi bisa membebaskan waktu untuk mendampingi Raka.'],
    ],
    tryNext: 'Mira besok pindah ke sistem baru yang belum pernah ia gunakan. Bagian keputusan mana yang kamu ubah?',
  },
  'MNU108/13': {
    title: 'Mengapa bonus tidak mengubah perilaku?',
    prompt: 'Staf menganggap bonus akhir bulan menarik. Mereka yakin bisa mencapai target dengan usaha tambahan, tetapi tiga tim yang melampaui target tahun lalu masih menunggu pembayaran.',
    start: 'Pilih intervensi',
    options: [
      ['Naikkan nominal bonus', 'Daya tarik hadiah meningkat.', 'Nilai hadiah atau valence sudah tinggi. Janji yang lebih besar tetap sulit dipercaya bila pembayaran sebelumnya belum jelas.'],
      ['Latih staf agar mampu mencapai target', 'Keyakinan terhadap kemampuan bisa naik.', 'Pelatihan memperkuat hubungan usaha dengan kinerja. Staf justru meragukan hubungan berikutnya, yaitu kinerja dengan imbalan.'],
      ['Telusuri pembayaran lama dan publikasikan kriteria serta jadwal yang bisa dipenuhi', 'Kepercayaan bisa dibangun kembali.', 'Ini memperbaiki hubungan kinerja dengan imbalan. Periksa realisasi pembayaran dan tanyakan kembali persepsi staf sesudah satu periode.'],
    ],
    tryNext: 'Bagaimana diagnosis berubah jika bonus selalu tepat waktu, tetapi target mustahil dicapai dengan alat yang tersedia?',
  },
  'MNU108/14': {
    title: 'Satu pesan, dua tanggal peluncuran',
    prompt: 'Tim produk membaca “siap Jumat” sebagai siap diuji. Tim penjualan sudah menjanjikan akses ke pelanggan Jumat pagi. Keduanya bekerja dari kota berbeda dan masih punya dua hari.',
    start: 'Pilih cara berkoordinasi',
    options: [
      ['Teruskan pesan awal ke seluruh tim', 'Semakin banyak orang menerima ambiguitas yang sama.', 'Jangkauan bertambah. Arti kata siap masih terbuka sehingga kedua tim dapat mempertahankan jadwal yang bertentangan.'],
      ['Pertemukan kedua tim, minta mereka mengulang kesepakatan, lalu catat keputusan', 'Perbedaan tafsir terlihat sebelum tenggat.', 'Percakapan langsung memberi ruang tanya jawab. Catatan bersama harus memuat syarat lulus uji, pemilik tugas, waktu akses, dan siapa yang menghubungi pelanggan.'],
      ['Biarkan tiap ketua tim membuat jadwal terpisah', 'Rencana lokal selesai lebih cepat.', 'Penjualan tetap bergantung pada hasil pengujian. Tanpa titik serah terima yang disepakati, dua rencana yang rapi bisa gagal saat digabung.'],
    ],
    tryNext: 'Tulis ulang pesan “siap Jumat” dalam satu kalimat yang bisa diuji oleh kedua tim.',
  },
  'MNU108/15': {
    title: 'Cacat turun atau produksi menyusut?',
    prompt: 'Minggu lalu ada 20 produk cacat dari 1.000 unit. Standar mutu menetapkan maksimal 1,5% unit cacat. Ubah produksi dan jumlah unit cacat minggu ini untuk menentukan apakah proses perlu diperiksa.',
    x: ['Unit cacat', 'unit', 0, 50, 1, 15], y: ['Produksi', 'unit', 250, 2000, 50, 500],
    result: 'Tingkat cacat', unit: '%',
    calc: (defects, total) => 100 * defects / total,
    explain: (d, t, r) => `${d} ÷ ${fmt(t)} × 100% = ${fmt(r)}%. Dibanding tingkat minggu lalu (2%), proporsinya ${r === 2 ? 'sama' : r > 2 ? 'naik' : 'turun'}. ` +
      (r > 1.5 ? 'Standar terlewati. Periksa jenis cacat dan giliran kerja sebelum mengubah proses.' : 'Standar terpenuhi. Periksa apakah metode inspeksi konsisten.'),
    tryNext: 'Pertahankan 15 unit cacat. Pada volume berapa standar tepat tercapai? Mengapa jumlah cacat saja bisa menyesatkan?',
  },
}
