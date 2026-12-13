import type { Reading, ContentBlock } from '../../types';
import type { LoadedCourseContent } from './courseRegistry';

// Source keys follow the existing course contracts, including the midterm gap.
const practice: Record<string, Record<number, [question: string, solution: string]>> = {
  AKK106: {
    3: [
      "Sewa Rp36 juta dibayar 1 Januari untuk setahun dan dicatat sebagai aset. Apa jurnal 31 Maret jika belum ada penyesuaian?",
      "Beban tiga bulan = 3/12 × Rp36 juta = Rp9 juta. Debit Beban Sewa dan kredit Sewa Dibayar di Muka masing-masing Rp9 juta. Sisa aset Rp27 juta mewakili sembilan bulan berikutnya. Kas sudah dicatat pada Januari.",
    ],
  },
  AKK201: {
    7: [
      "Pilih Rp100 juta sekarang atau Rp121 juta dua tahun lagi. Apakah pilihan berubah jika tingkat efektif naik dari 10% ke 12% per tahun?",
      "Pada risiko yang sama, nilai kini Rp121 juta ÷ 1,10² = Rp100 juta sehingga keduanya setara. Pada 12%, nilai kini turun menjadi Rp96,46 juta. Pembayaran hari ini lebih bernilai.",
    ],
  },
  AKM201: {
    2: [
      "Sewa pabrik tetap Rp6 juta per bulan dan bahan Rp20.000 per unit. Output naik dari 300 ke 600 unit dalam rentang relevan. Mengapa biaya rata-rata turun?",
      "Total biaya naik dari Rp12 juta menjadi Rp18 juta. Biaya rata-rata turun dari Rp40.000 ke Rp30.000 karena sewa per unit turun dari Rp20.000 ke Rp10.000. Bahan per unit tetap.",
    ],
  },
  PJK201: {
    5: [
      "Arsip berisi bukti pembayaran dan draf SPT. Apakah keduanya cukup untuk menandai pembayaran serta pelaporan elektronik sebagai selesai?",
      "Cocokkan identitas, masa, jenis setoran, dan nominal pada bukti pembayaran. Untuk pelaporan, telusuri Bukti Penerimaan Elektronik yang sesuai. Draf hanya menunjukkan SPT pernah disiapkan. Periksa riwayat sebelum menyarankan pengiriman ulang.",
    ],
    11: [
      "Surat Teguran dibuat tanggal 3 dan disampaikan tanggal 6. Dalam penagihan biasa, peristiwa mana yang memulai hitungan 21 hari dan 2 × 24 jam?",
      "Hitungan 21 hari berawal dari penyampaian Surat Teguran, tanggal 6. Jika utang masih belum lunas setelah tenggat itu lewat, Surat Paksa diterbitkan dan diberitahukan. Pemberitahuan Surat Paksa memulai hitungan 2 × 24 jam. Jika waktu itu terlewati dan utang belum lunas, pejabat menerbitkan surat perintah melaksanakan penyitaan. Lihat PMK 61 Tahun 2023 Pasal 6 ayat (2) dan (3).",
    ],
  },
  AKA103: {
    1: [
      "Atasan meminta grafik penjualan bruto saja. Penjualan naik dari Rp100 juta ke Rp110 juta, sedangkan retur naik dari Rp2 juta ke Rp15 juta. Apa yang kamu sajikan?",
      "Setelah retur, penjualan turun dari Rp98 juta ke Rp95 juta. Tampilkan bruto, retur, dan neto untuk kedua periode. Jelaskan kepada atasan bahwa penghilangan retur dapat membalik kesimpulan pengguna laporan. Simpan perhitungan pendukung.",
    ],
  },
  MNU101: {
    2: [
      "Dari 10.000 kemasan dengan berat sama, 6.000 mengandung 50% bahan daur ulang. Sisanya tidak mengandung bahan daur ulang. Tepatkah klaim bahwa 60% bahan merupakan hasil daur ulang?",
      "Angka 60% mengukur jumlah kemasan yang memakai bahan daur ulang. Berdasarkan berat, proporsi bahannya hanya 60% × 50% = 30%. Nyatakan penyebut klaim dengan jelas.",
    ],
  },
  EKT109: {
    3: [
      "Permintaan harian Qd = 100 − 2P dan penawaran Qs = 20 + 2P. P dalam ribuan rupiah. Apa yang terjadi pada harga Rp15.000?",
      "Pada P = 15, pembeli meminta 70 unit dan penjual menyediakan 50. Kelebihan permintaan 20 unit. Samakan kedua persamaan untuk memperoleh harga keseimbangan Rp20.000 dan jumlah 60 unit.",
    ],
  },
  MAS122: {
    2: [
      "Lima tagihan dalam ribuan rupiah bernilai 10, 12, 14, 16, dan 18. Nilai terakhir dikoreksi menjadi 118. Ukuran mana yang lebih mewakili tagihan tipikal?",
      "Rata-rata naik dari 70 ÷ 5 = 14 menjadi 170 ÷ 5 = 34. Median tetap 14 dan lebih mewakili tagihan tipikal di sini. Jika yang dicari total tagihan, transaksi besar yang sah tetap harus ikut dihitung.",
    ],
  },
  AKK202: {
    3: [
      "Mesin seharga Rp120 juta siap dipakai 1 April. Umur manfaat lima tahun, nilai residu Rp20 juta, metode garis lurus. Berapa beban sampai 31 Desember dengan dasar bulanan?",
      "Dasar depresiasi Rp100 juta. Beban setahun Rp20 juta dan beban sembilan bulan Rp15 juta. Debit Beban Depresiasi dan kredit Akumulasi Depresiasi masing-masing Rp15 juta. Nilai tercatat akhir tahun Rp105 juta.",
    ],
  },
  SII306: {
    5: [
      "Faktur F1 sebesar Rp300 ribu punya dua baris barang. F2 sebesar Rp200 ribu punya satu. Setelah tabel faktur dan detail digabung, mengapa totalnya Rp800 ribu?",
      "Nilai F1 muncul dua kali. Jumlah yang benar Rp500 ribu. Hitung total dari tabel faktur atau ringkas detail per ID faktur sebelum menggabungkan. Menghapus nominal yang sama bisa menghilangkan dua faktur berbeda dengan nilai identik.",
    ],
  },
  PJK301: {
    2: [
      "Toko membeli 100 unit seharga Rp10.000 lalu 100 unit seharga Rp14.000. Setelah itu 120 unit terjual. Bandingkan beban pokok FIFO dan rata-rata tertimbang periodik.",
      "FIFO menghasilkan Rp1.000.000 + Rp280.000 = Rp1.280.000. Biaya rata-rata Rp12.000 per unit menghasilkan beban pokok Rp1.440.000. Persediaan akhir masing-masing Rp1.120.000 dan Rp960.000. Pada kedua metode, beban pokok ditambah persediaan akhir sama dengan Rp2.400.000.",
    ],
  },
  MNK102: {
    9: [
      "EBIT Rp100 juta dan bunga tetap Rp40 juta. Jika EBIT turun 10%, apakah laba sebelum pajak ikut turun 10%?",
      "Laba sebelum pajak turun dari Rp60 juta ke Rp50 juta, atau 16,67%. Derajat leverage keuangan awal = 100 ÷ 60 = 1,67. Bunga tetap memperbesar perubahan persentase laba bagi pemegang saham.",
    ],
    10: [
      "Laba tersedia Rp600 juta. Anggaran investasi Rp800 juta dengan target ekuitas 60%. Berapa dividen menurut model residual?",
      "Kebutuhan ekuitas = 60% × Rp800 juta = Rp480 juta. Sisa untuk dividen Rp120 juta. Rasio pembayaran dividen = 120 ÷ 600 = 20%.",
    ],
    11: [
      "Barang disimpan 25 hari, piutang tertagih dalam 40 hari, dan pemasok dibayar setelah 30 hari. Apa dampak penagihan lima hari lebih cepat?",
      "Siklus operasi semula 25 + 40 = 65 hari. Siklus konversi kas 65 − 30 = 35 hari, lalu turun ke 30 hari. Pembiayaan yang dibutuhkan berkurang sekitar lima hari pengeluaran operasi jika arusnya merata.",
    ],
    12: [
      "Pemasok memberi syarat 2/10, net 40. Berapa biaya tahunan sederhana jika diskon dilepas, dengan asumsi 360 hari?",
      "Menunda pembayaran dari hari ke-10 sampai ke-40 memberi tambahan 30 hari. Biaya per periode = 2 ÷ 98. Biaya tahunan sederhana = (2 ÷ 98) × (360 ÷ 30) = 24,49%. Angka ini belum memasukkan bunga majemuk.",
    ],
    13: [
      "Importir harus membayar USD10.000. Sebanyak 60% dikunci pada Rp15.800 per dolar. Kurs saat jatuh tempo Rp16.300. Berapa rupiah yang dibutuhkan?",
      "Bagian terkunci Rp94,8 juta dan sisanya Rp65,2 juta. Total Rp160 juta. Seluruhnya pada kurs saat jatuh tempo memerlukan Rp163 juta. Selisih Rp3 juta berlaku pada skenario kurs ini sebelum biaya.",
    ],
    14: [
      "Target bernilai Rp400 miliar secara mandiri. Harga beli Rp455 miliar, nilai kini sinergi Rp80 miliar dan biaya integrasi Rp15 miliar. Siapa menikmati manfaatnya?",
      "Premi untuk pemilik target Rp55 miliar. Sinergi neto Rp65 miliar. Pembeli memperoleh Rp10 miliar setelah membayar premi. Mengurangkan seluruh harga beli dari sinergi saja mengabaikan nilai mandiri target.",
    ],
    15: [
      "Dalam model Z Altman asli, koefisien EBIT terhadap total aset adalah 3,3. Jika rasio itu turun dari 10% menjadi 6%, berapa perubahan skor dengan faktor lain tetap?",
      "Perubahan Z = 3,3 × (0,06 − 0,10) = −0,132. Skor keseluruhan turun 0,132 poin. Satu komponen belum cukup untuk menentukan kategori perusahaan atau memastikan kebangkrutan.",
    ],
  },
  AKK203: {
    8: [
      "Dalam satu pemerintah daerah, SKPD mencatat akun timbal balik Rp95 juta dan PPKD Rp100 juta. Bolehkah selisih langsung ditutup sebagai beban?",
      "Cocokkan nomor bukti, tanggal, dan unit untuk menemukan Rp5 juta yang berbeda. Jika satu pihak belum mencatat transaksi sah, koreksi catatannya dahulu. Eliminasi saldo timbal balik setelah rekonsiliasi. Pembebanan tanpa bukti akan mengubah hasil operasi.",
    ],
    9: [
      "Program menargetkan 800 peserta kompeten. Biaya turun dari Rp120 juta menjadi Rp108 juta untuk 1.000 peserta, tetapi hanya 600 peserta lulus. Apakah target tercapai?",
      "Biaya per peserta turun dari Rp120.000 ke Rp108.000. Capaian target lulusan hanya 600 ÷ 800 = 75%. Biaya per peserta lulus Rp180.000. Gunakan keluaran yang setara saat menilai efisiensi.",
    ],
    10: [
      "Pemda mendapat opini wajar tanpa pengecualian. Apakah itu cukup untuk menyimpulkan program air bersih berhasil?",
      "Opini laporan keuangan menjawab kewajaran penyajian. Untuk menilai keberhasilan, periksa rumah tangga yang benar-benar menerima air, kontinuitas layanan, mutu, dan perbandingan biaya dengan target. Bedakan objek pemeriksaan dari hasil program.",
    ],
    11: [
      "Donor membatasi Rp100 juta untuk beasiswa. Rp70 juta sudah memenuhi syarat dan Rp10 juta baru berupa rencana. Berapa yang masih dibatasi jika syarat donor baru terpenuhi saat dana disalurkan?",
      "Sisa dengan pembatasan Rp30 juta. Rencana Rp10 juta belum memenuhi syarat pelepasan. Cocokkan ketentuan perjanjian dengan bukti penyaluran. Saldo kas sendiri belum menunjukkan klasifikasi aset neto.",
    ],
    12: [
      "Kegiatan partai menelan biaya Rp30 juta. Bantuan membiayai Rp18 juta dan iuran menutup sisanya. Di dua laporan sumber dana tercantum Rp30 juta penuh. Apa masalahnya?",
      "Rekap gabungan akan menunjukkan Rp60 juta untuk satu biaya Rp30 juta. Rinci pembiayaan Rp18 juta dan Rp12 juta, hubungkan ke bukti yang sama, lalu uji kelayakan beban pada setiap sumber.",
    ],
    13: [
      "Dalam ilustrasi RBA rumah sakit, alokasi Rp500 juta, realisasi Rp420 juta, dan pesanan mengikat yang belum dibayar Rp55 juta. Berapa ruang yang belum terikat?",
      "Ruang yang belum terikat = Rp500 juta − Rp420 juta − Rp55 juta = Rp25 juta. Sisa Rp80 juta dibanding realisasi masih harus menutup pesanan. Periksa otorisasi dan ketersediaan kas secara terpisah.",
    ],
    14: [
      "Desa diacak ke dua kelompok. Tingkat kesalahan laporan 20% di kelompok pembanding dan 15% di kelompok intervensi. Berapa selisih absolut dan relatif?",
      "Selisihnya lima poin persentase. Relatif terhadap pembanding, penurunannya 5 ÷ 20 = 25%. Sebelum menyimpulkan dampak, periksa jumlah desa, kepatuhan penugasan, kehilangan sampel, dan ketidakpastian estimasi.",
    ],
  },
  AKA201: {
    9: [
      "Penjualan melonjak pada dua hari terakhir Desember. Bagaimana risiko ini mengubah rencana pengujian?",
      "Prioritaskan keterjadian dan pisah batas. Pilih transaksi sebelum dan sesudah tutup buku. Cocokkan kontrak, bukti penyerahan, tanggal pencatatan, dan retur Januari. Lonjakan menjadi alasan untuk menguji lebih lanjut.",
    ],
    10: [
      "Gedung memiliki 100 unit, sewa Rp2 juta per bulan, dan okupansi rata-rata 90% selama setahun. Pendapatan tercatat Rp2,4 miliar. Apa tindak lanjutnya?",
      "Ekspektasi = 100 × Rp2 juta × 90% × 12 = Rp2,16 miliar. Selisih Rp240 juta. Uji keandalan data okupansi, perubahan tarif, dan komponen pendapatan lain. Bandingkan selisih dengan ambang investigasi sebelum menyimpulkan salah saji.",
    ],
    11: [
      "Kertas kerja hanya menyatakan “20 faktur diperiksa, sesuai”. Apa yang dibutuhkan agar penelaah dapat memahami pekerjaan itu?",
      "Catat tujuan dan asersi, populasi, cara memilih 20 faktur, identitas tiap faktur, prosedur, bukti, pengecualian, dan simpulan. Sertakan pelaksana, penelaah, serta tanggal. Jumlah sampel sendiri belum menjelaskan cara pengujian.",
    ],
    12: [
      "Dalam ilustrasi model risiko audit, risiko audit yang dapat diterima 5%, risiko inheren 80%, dan risiko pengendalian 50%. Berapa risiko deteksi yang direncanakan?",
      "Risiko deteksi = 0,05 ÷ (0,80 × 0,50) = 12,5%. Jika risiko pengendalian naik ke 100%, hasilnya 6,25%. Auditor perlu merancang bukti yang lebih meyakinkan. Persentase ini adalah ilustrasi hubungan model.",
    ],
    13: [
      "Aplikasi mensyaratkan dua persetujuan, tetapi satu orang dapat menjalankan kedua peran. Apa yang perlu diuji?",
      "Pisahkan desain aturan dari pelaksanaannya. Bandingkan hak akses dengan tugas pegawai dan periksa identitas pemberi persetujuan pada transaksi aktual. Dua tanda persetujuan belum membuktikan dua penelaahan independen.",
    ],
    14: [
      "Satu faktur dipakai untuk menguji otorisasi dan jumlah beban. Mengapa kesimpulannya harus dipisahkan?",
      "Uji pengendalian menilai apakah pejabat berwenang menyetujui sesuai prosedur. Uji substantif mencocokkan kuantitas, harga, perhitungan, dan pencatatan. Persetujuan sah masih dapat menyertai nominal yang salah.",
    ],
    15: [
      "Analisis data menemukan enam kemungkinan duplikat. Langkah apa yang mendahului pelaporan temuan?",
      "Rekonsiliasi jumlah baris dan total nominal dengan sumber. Periksa definisi duplikat memakai pemasok, nomor faktur, dan nilai. Telusuri enam pasangan ke bukti pembayaran dan pembalikan. Hasil pencocokan baru menunjukkan kandidat.",
    ],
  },
  MNU108: {
    9: [
      "Pemindai gudang berfungsi pada 99% percobaan, tetapi pekerja kembali ke buku tulis. Apa yang perlu diuji sebelum membeli perangkat baru?",
      "Amati proses satu giliran kerja. Bandingkan waktu pencatatan, kebutuhan input ganda, keterampilan pengguna, dan tanggapan atas kesalahan. Uji satu perbaikan alur lalu ukur pemakaian harian serta tingkat salah catat.",
    ],
    10: [
      "Hanya seorang pegawai yang dapat menutup buku bulanan. Pelatihan apa yang benar-benar mengurangi risiko kekosongan peran?",
      "Tetapkan kompetensi kritis, latih pegawai cadangan lewat pendampingan, lalu minta ia menyelesaikan penutupan simulasi secara mandiri. Ukur ketepatan waktu dan kesalahan. Jaga pemisahan fungsi persetujuan.",
    ],
    11: [
      "Dua pegawai terlambat menyerahkan laporan. Manajer langsung menilai keduanya malas. Informasi apa yang belum dipertimbangkan?",
      "Bandingkan riwayat keterlambatan, tugas lain, dan kinerja rekan dengan akses data yang sama. Jika semua pengguna sistem baru terlambat, periksa hambatan situasional sebelum mengaitkannya dengan sifat pribadi.",
    ],
    12: [
      "Tim baru dan tim berpengalaman menghadapi tenggat sama. Apakah tingkat arahan manajer perlu sama?",
      "Tim baru mungkin perlu contoh, pembagian tugas, dan pemeriksaan antara. Tim berpengalaman dapat menerima sasaran dan batas wewenang lalu memilih caranya. Nilai kesiapan untuk tugas tertentu dan sesuaikan arahan setelah melihat hasil.",
    ],
    13: [
      "Karyawan yakin mampu mencapai target dan menghargai bonus. Namun, bonus tahun lalu dibagikan tanpa melihat hasil. Menurut Vroom, hubungan mana yang lemah?",
      "Instrumentality, yaitu keyakinan bahwa kinerja menghasilkan imbalan. Jelaskan kriteria pembayaran dan terapkan secara konsisten. Menaikkan nominal bonus tidak memperbaiki hubungan itu bila penyaluran tetap acak.",
    ],
    14: [
      "Tim penjualan memahami “selesai Jumat” sebagai barang sudah dikirim, sedangkan pelanggan mengartikannya sudah tiba. Bagaimana mencegah salah tafsir?",
      "Tetapkan peristiwa yang dimaksud, tanggal, jam, penanggung jawab, dan bukti penyelesaian. Minta penerima menyampaikan kembali komitmennya lalu catat kesepakatan di tempat yang sama.",
    ],
    15: [
      "Produk cacat turun dari 50 menjadi 40 unit, tetapi output turun dari 1.000 ke 600. Apakah mutu membaik?",
      "Tingkat cacat naik dari 5% menjadi 6,67%, sekitar 1,67 poin persentase. Bandingkan dengan standar mutu dan telusuri perubahan bahan, proses, atau komposisi produk sebelum memilih tindakan korektif.",
    ],
  },
};

export function withPractice(code: string, content: LoadedCourseContent): LoadedCourseContent {
  const examples = practice[code];
  if (!examples) return content;
  const readings: Record<number, Reading> = { ...content.readings };
  for (const [key, [question, solution]] of Object.entries(examples)) {
    const tm = Number(key);
    const reading = readings[tm];
    if (!reading) continue;
    const check: ContentBlock = { kind: 'self-check', question, answer: [{ kind: 'p', text: solution }] };
    const blocks = reading.blocks.slice();
    if (reading.layout === 'layered') {
      blocks.push({ kind: 'section', layer: 'latihan', title: 'Coba satu kasus', blocks: [check] });
    } else {
      blocks.push({ kind: 'h2', text: 'Coba satu kasus' }, check);
    }
    readings[tm] = { ...reading, blocks };
  }
  return { ...content, readings };
}
