import type { Decision, Model } from './lessons'
import { fmt } from './format'

export const strategy: Record<string, Decision | Model> = {
  'MNU307/9': {
    title: 'Dari pendaftar ke pembaca berbayar',
    prompt: 'Setelah membaca TheoryBridge, uji model freemium serupa dengan angka rekaan. Dari 2.000 pendaftar, sebagian aktif membaca tiap minggu. Hanya pembaca aktif yang dapat berlangganan. Pisahkan pelanggan individu dari akun perusahaan.',
    x: ['Pendaftar aktif', '%', 0, 100, 5, 30], y: ['Konversi pembaca aktif', '%', 0, 30, 1, 5],
    result: 'Perkiraan pelanggan individu', unit: 'orang',
    calc: (a, c) => a * c / 5,
    explain: (a, c, r) => `2.000 × ${a}% = ${fmt(20*a)} pembaca aktif. Dari jumlah itu, ${c}% berlangganan, sehingga perkiraannya ${fmt(r)} orang. Konversi keseluruhan ${fmt(r/20)}%. Cocokkan data penggunaan dan pembayaran untuk angkatan pendaftar yang sama.`,
    tryNext: 'Bandingkan 30% aktif dan 10% konversi dengan 60% aktif dan 5% konversi. Intervensi apa yang perlu diuji pada masing-masing kelompok?',
  },
  'MNU307/10': {
    title: 'Pesanan cepat, kapasitas terbatas',
    prompt: 'Dalam simulasi rantai pasok seperti kasus H&M, pemasok terverifikasi hanya sanggup menjahit 8.000 potong per minggu. Promosi pekan depan membutuhkan 10.000. Harga sudah diumumkan.',
    start: 'Putuskan alokasi pesanan',
    options: [
      ['Minta pemasok yang sama memenuhi seluruh pesanan tanpa mengubah syarat', 'Kapasitas kurang 2.000 potong.', 'Tenggat dan harga memberi insentif untuk menyembunyikan lembur atau subkontrak. Cocokkan catatan jam kerja dan lokasi produksi dengan volume kirim.'],
      ['Bagi sisa pesanan ke bengkel yang paling cepat menawarkan harga', 'Jadwal mungkin terpenuhi, bukti kepatuhan tertinggal.', 'Seperlima pesanan berpindah ke fasilitas yang belum diperiksa. Telusuri kondisi kerja di sana sebelum menyetujui produksi.'],
      ['Luncurkan 8.000 potong dan buka pemesanan gelombang kedua', 'Pasokan awal turun 20%.', 'Pengecer menanggung risiko kehilangan sebagian penjualan. Pantau pembatalan, ketepatan kirim, dan jam kerja aktual agar target pembelian selaras dengan pengawasan pemasok.'],
    ],
    tryNext: 'Jika ada pemasok cadangan terverifikasi, informasi biaya dan kapasitas apa yang bisa mengubah keputusanmu?',
  },
  'MNU307/11': {
    title: 'Apa yang layak dipusatkan?',
    prompt: 'Gunakan dilema portofolio LVMH pada grup rekaan dengan tiga rumah mode. Tingkat retur meningkat karena jahitan, sementara pelanggan tiap merek menyukai desain yang berbeda.',
    start: 'Bagi kewenangan',
    options: [
      ['Pusat menentukan satu desain dan satu prosedur jahit', 'Variasi produk menyusut.', 'Prosedur seragam bisa membantu produksi. Penyatuan desain juga mengurangi alasan pelanggan memilih rumah mode tertentu. Pisahkan dua dampak ini saat mengukur retur.'],
      ['Pusat menyepakati standar uji jahitan, tiap merek memilih desain', 'Mutu bisa dibandingkan tanpa menyeragamkan gaya.', 'Gunakan tingkat kegagalan per jenis bahan dan umpan balik pelanggan tiap merek. Uji dahulu pada satu lini agar standar tetap sesuai keahlian perajin.'],
      ['Serahkan seluruh pengujian dan definisi cacat ke tiap merek', 'Eksperimen lokal lebih leluasa.', 'Tanpa definisi cacat yang sebanding, grup sulit mendeteksi masalah pemasok yang sama dan membagikan perbaikan lintas merek.'],
    ],
    tryNext: 'Jika hanya satu merek sering mengalami retur, bukti apa yang diperlukan sebelum memperluas standar ke seluruh grup?',
  },
  'MNU307/12': {
    title: 'Apakah satu penerbangan menutup biayanya?',
    prompt: 'Terinspirasi kasus Emirates, gunakan data rekaan. Pesawat memiliki 300 kursi. Tiap penumpang memberi kontribusi Rp2 juta setelah biaya variabel. Biaya tetap per penerbangan Rp400 juta. Kargo memberi kontribusi tambahan.',
    x: ['Kursi terisi', '%', 0, 100, 1, 50], y: ['Kontribusi kargo', 'juta', 0, 200, 10, 50],
    result: 'Hasil setelah biaya tetap', unit: 'juta rupiah',
    calc: (load, cargo) => 6 * load + cargo - 400,
    explain: (l, c, r) => `${3*l} penumpang × Rp2 juta + Rp${c} juta − Rp400 juta = Rp${r} juta. Perlu sedikitnya ${Math.ceil((400-c)/2)} penumpang untuk menutup biaya. Sebelum membatalkan rute, pisahkan biaya yang bisa dihindari dan dampaknya pada penumpang lanjutan di hub.`,
    tryNext: 'Tetapkan keterisian 50%. Berapa kontribusi kargo yang membuat penerbangan impas? Apakah angka itu cukup untuk menilai seluruh jaringan?',
  },
  'MNU307/13': {
    title: 'Penjualan premium naik, laba ikut naik?',
    prompt: 'Seusai kasus Samsung, bayangkan sebuah produsen yang mengalihkan anggaran dari produk murah ke lini premium. Unit premium terjual naik 20%, tetapi biaya desain dan margin per lini belum tersedia.',
    start: 'Pilih rekomendasi awal',
    options: [
      ['Alihkan seluruh anggaran ke premium karena penjualannya naik', 'Risiko keputusan terkonsentrasi.', 'Kenaikan volume dapat berasal dari diskon atau perpindahan pelanggan lini lama. Hitung kontribusi tambahan setelah penurunan penjualan produk lain dan biaya desain.'],
      ['Kembali ke harga termurah sampai semua biaya diketahui', 'Pembelajaran soal diferensiasi terhenti.', 'Penundaan bisa menghemat biaya pengembangan, tetapi juga menghentikan pengujian kesediaan pelanggan membayar untuk fitur baru.'],
      ['Uji desain baru di pasar terbatas dengan pasar pembanding', 'Keputusan ekspansi punya tolok ukur.', 'Bandingkan harga bersih, unit, retur, serta kontribusi seluruh lini. Masukkan biaya desain tambahan dan periksa perbedaan awal antarpasar sebelum menyimpulkan.'],
    ],
    tryNext: 'Jika unit naik 20% sementara kontribusi per unit turun 25%, apakah kontribusi total naik? Gunakan 100 unit dan Rp100 ribu sebagai titik awal.',
  },
  'MNU307/14': {
    title: 'Platform tumbuh, margin menyusut',
    prompt: 'Latihan setelah kasus Alibaba memakai angka rekaan. Tahun lalu pendapatan platform Rp100 miliar dan beban operasi Rp80 miliar. Uji dampak pertumbuhan pendapatan dan beban terhadap margin operasi tahun ini.',
    x: ['Pertumbuhan pendapatan', '%', 0, 60, 1, 20], y: ['Pertumbuhan beban', '%', 0, 80, 1, 35],
    result: 'Margin operasi', unit: '%',
    calc: (g, b) => (2000 + 100*g - 80*b) / (100+g),
    explain: (g, b, r) => `Pendapatan ${100+g} miliar dikurangi beban ${fmt(80 + b*0.8)} miliar memberi laba operasi ${fmt(20+g-b*0.8)} miliar. Margin = laba operasi ÷ pendapatan = ${fmt(r)}%, ${g === b ? 'sama dengan' : g > b ? 'di atas' : 'di bawah'} margin awal 20%. Telusuri rincian beban sebelum menyalahkan satu investasi.`,
    tryNext: 'Cari kombinasi yang meningkatkan laba di atas Rp20 miliar tetapi menurunkan margin. Mengapa pertumbuhan laba dan margin bisa berbeda arah?',
  },
  'MNU307/15': {
    title: 'Apakah varian baru memperbesar pasar?',
    prompt: 'Gunakan dilema inovasi P&G pada merek rekaan. Varian baru ditargetkan menjual 10.000 unit dengan kontribusi Rp8.000 per unit. Sebagian pembeli meninggalkan varian lama yang menyumbang Rp10.000 per unit. Satu pembelian menggantikan satu unit.',
    x: ['Peralihan dari varian lama', '%', 0, 100, 1, 50], y: ['Biaya peluncuran', 'juta', 0, 80, 5, 20],
    result: 'Tambahan laba portofolio', unit: 'juta rupiah',
    calc: (shift, cost) => 80 - shift - cost,
    explain: (s, c, r) => `Varian baru memberi Rp80 juta. Kontribusi ${fmt(100*s)} unit lama yang hilang senilai Rp${s} juta. Setelah biaya peluncuran Rp${c} juta, laba portofolio berubah sebesar Rp${r} juta. Lacak riwayat pembelian untuk menguji dugaan perpindahan.`,
    tryNext: 'Pada biaya Rp20 juta, tentukan batas peralihan agar portofolio tidak rugi dari peluncuran. Mengapa penjualan varian baru saja belum cukup?',
  },
}
