import type { Decision, Model } from './lessons'
import { fmt } from './format'

export const assurance: Record<string, Decision | Model> = {
  'AKA201/9': {
    title: 'Penjualan melonjak menjelang tutup buku',
    prompt: 'Distributor mulai menerima pesanan lewat aplikasi baru pada Desember. Aplikasi mencatat penjualan ketika faktur terbit. Kontrak menyebut kendali barang beralih saat pelanggan menerima barang. Banyak pesanan baru tiba pada Januari.',
    start: 'Tentukan fokus audit',
    options: [
      ['Pusatkan tim pada umur piutang dan riwayat pelunasan', 'Penilaian piutang mendapat perhatian.', 'Pelanggan bisa melunasi pembelian Januari yang sudah dibukukan Desember. Penerimaan kas saja belum menguji apakah penjualan masuk periode yang tepat.'],
      ['Petakan alur aplikasi dan cocokkan transaksi sekitar akhir tahun dengan bukti terima', 'Risiko pisah batas menjadi prosedur konkret.', 'Prioritaskan pesanan dari sistem baru. Uji tanggal penerimaan di kedua sisi akhir tahun terhadap jurnal dan periksa cara sistem menangani barang dalam perjalanan.'],
      ['Pertahankan sampel acak tahun lalu untuk seluruh tahun', 'Perubahan bulan Desember bisa luput.', 'Sampel merata bisa hanya menyentuh sedikit transaksi aplikasi. Perbarui strategi dan alokasi waktu saat memahami perubahan proses bisnis.'],
    ],
    tryNext: 'Jika kontrak lain memindahkan kendali saat barang diserahkan kepada pengangkut, dokumen apa yang harus kamu cari untuk kontrak itu?',
  },
  'AKA201/10': {
    title: 'Pendapatan sewa melampaui perkiraan',
    prompt: 'Ada 100 kamar tersedia sepanjang bulan dengan tarif seragam Rp2 juta. Tingkat hunian berasal dari catatan akses yang telah diperiksa. Tidak ada biaya tambahan. Tim menetapkan selisih absolut di atas Rp5 juta untuk ditelusuri dalam latihan ini.',
    x: ['Kamar terisi sebulan penuh', 'kamar', 50, 100, 1, 85], y: ['Pendapatan tercatat', 'juta', 100, 220, 1, 184],
    result: 'Catatan dikurangi ekspektasi', unit: 'juta rupiah',
    calc: (rooms, booked) => booked - 2*rooms,
    explain: (n, b, r) => `Ekspektasi = ${n} × Rp2 juta = Rp${2*n} juta. Selisih = ${b} − ${2*n} = ${r} juta. ` +
      (Math.abs(r) > 5 ? `Telusuri selisih ${r > 0 ? 'positif' : 'negatif'} ke kontrak, periode faktur, dan bukti hunian. Belum ada dasar untuk menyatakan kecurangan.` : 'Selisih masih dalam batas latihan. Tetap pertimbangkan risiko dua kesalahan yang saling menutup.'),
    tryNext: 'Dengan 85 kamar, bandingkan catatan Rp175 juta dan Rp176 juta. Mengapa ambang penelusuran harus ditetapkan sebelum melihat hasil?',
  },
  'AKA201/11': {
    title: 'Bisakah penelaah mengulang pengujian?',
    prompt: 'Kamu menguji 25 dari 240 faktur. Faktur F17 tidak memiliki tanda persetujuan. Atasan akan menelaah pekerjaan besok ketika kamu berada di lokasi lain.',
    start: 'Lengkapi kertas kerja',
    options: [
      ['Simpan 25 foto faktur dan beri nama folder sesuai bulan', 'Dokumen sumber tersedia.', 'Penelaah tetap perlu menebak tujuan pengujian, dasar pemilihan sampel dan arti ketiadaan tanda pada F17.'],
      ['Catat bahwa 24 dari 25 faktur lolos', 'Ringkasan menunjukkan 4% penyimpangan.', 'Tanpa identitas item, prosedur dan bukti tindak lanjut, penelaah belum dapat memeriksa pengecualian atau menilai dampaknya pada rencana audit.'],
      ['Hubungkan tujuan, populasi, cara memilih, identitas faktur, hasil, dan tindak lanjut F17', 'Jejak pengujian dapat ditelusuri.', 'Catat pelaksana, tanggal, bukti pendukung, simpulan sementara dan status penelaahan. Biarkan F17 terbuka sampai bukti pembanding diperiksa.'],
    ],
    tryNext: 'Jika besok ditemukan persetujuan elektronik F17, bagaimana mencatat bukti tambahan sekaligus mempertahankan riwayat pemeriksaan?',
  },
  'AKA201/12': {
    title: 'Seberapa kecil risiko deteksi yang direncanakan?',
    prompt: 'Dalam latihan model risiko audit, tetapkan risiko audit (AR) 5%. Ubah risiko inheren (IR) dan risiko pengendalian (CR) untuk satu asersi persediaan. Persentase ini ilustrasi hubungan konsep, bukan hasil pengukuran lapangan.',
    x: ['Risiko inheren', '%', 25, 100, 5, 80], y: ['Risiko pengendalian', '%', 25, 100, 5, 50],
    result: 'Risiko deteksi (DR)', unit: '%',
    calc: (ir, cr) => 50000 / (ir*cr),
    explain: (i, c, d) => `Risiko salah saji material = ${i}% × ${c}% = ${fmt(i*c/100)}%. DR = 0,05 ÷ (${fmt(i/100)} × ${fmt(c/100)}) = ${fmt(d)}%. Makin rendah DR yang bisa diterima, makin kuat bukti yang diperlukan. Pertimbangkan sumber independen, waktu pengujian, dan luas prosedur.`,
    tryNext: 'Pertahankan IR 80% dan naikkan CR dari 50% menjadi 100%. Jelaskan mengapa batas DR menjadi separuh dan mengapa ini belum menentukan ukuran sampel.',
  },
  'AKA201/13': {
    title: 'Persetujuan ganda yang bisa dilewati',
    prompt: 'Aplikasi menolak pembayaran tanpa dua persetujuan. Saat menelusuri satu transaksi, auditor melihat bahwa staf pembuat pembayaran juga berwenang mengubah peran pengguna.',
    start: 'Pilih bukti berikutnya',
    options: [
      ['Ulangi satu pembayaran dengan akun biasa', 'Aturan aplikasi terlihat bekerja.', 'Percobaan itu belum menguji kemampuan pemilik akses khusus untuk mengubah peran. Pisahkan pengendalian aplikasi dari pengelolaan akses.'],
      ['Periksa daftar hak akses, riwayat perubahan peran dan persetujuan independen', 'Pemisahan tugas bisa dinilai.', 'Cocokkan perubahan dengan otorisasi dan transaksi terkait. Kelemahan pengendalian umum TI dapat mengurangi keyakinan pada persetujuan otomatis.'],
      ['Minta pimpinan menunjukkan kebijakan dua persetujuan', 'Tujuan kebijakan terkonfirmasi.', 'Dokumen menunjukkan rancangan yang diharapkan. Cocokkan konfigurasi aktual dan bukti pemantauan akses dengan kebijakan tersebut.'],
    ],
    tryNext: 'Jika staf kecil harus merangkap tugas, siapa yang dapat menelaah perubahan hak akses secara independen dan bukti apa yang ditinggalkan?',
  },
  'AKA201/14': {
    title: 'Satu faktur, dua tujuan pengujian',
    prompt: 'Kebijakan klien meminta persetujuan manajer sebelum faktur dibayar. Tim juga ingin memastikan nilai pembelian akurat. Faktur mencantumkan 120 unit seharga Rp50.000 per unit, tetapi jurnal memuat Rp6,6 juta. Abaikan pajak dan ongkir.',
    start: 'Tentukan prosedur',
    options: [
      ['Periksa cap waktu dan kewenangan pemberi persetujuan', 'Pengendalian diuji.', 'Persetujuan sah sebelum pembayaran mendukung pelaksanaan kontrol untuk item ini. Selisih nilai masih perlu diuji terpisah.'],
      ['Hitung ulang faktur dan cocokkan dengan jurnal', 'Akurasi jumlah diuji.', '120 × Rp50.000 = Rp6 juta. Jurnal lebih tinggi Rp600 ribu. Telusuri sebab selisih. Penghitungan ulang belum membuktikan persetujuan berjalan.'],
      ['Lakukan kedua pemeriksaan dan dokumentasikan masing-masing hasil', 'Satu item mendukung dua tujuan.', 'Dalam pengujian bertujuan ganda, nilai transaksi dapat keliru meski persetujuannya sah. Pastikan rancangan sampel mendukung kedua tujuan sebelum memperluas simpulan.'],
    ],
    tryNext: 'Bagaimana simpulan tiap pengujian berubah jika nilai jurnal tepat Rp6 juta, tetapi persetujuan baru diberikan setelah pembayaran?',
  },
  'AKA201/15': {
    title: 'Enam duplikat atau data yang tidak lengkap?',
    prompt: 'Program audit mencari pembayaran ganda. Ekspor memuat 9.800 baris, sementara laporan sumber memuat 10.000 transaksi untuk periode yang sama. Pencocokan awal menemukan enam pasangan dengan pemasok, nomor faktur, dan nilai yang identik.',
    start: 'Susun urutan kerja',
    options: [
      ['Laporkan enam pembayaran ganda sebagai kerugian', 'Kerugian bisa dinilai terlalu tinggi.', 'Pasangan yang cocok juga dapat berasal dari pembalikan atau pencatatan ulang. Telusuri arus bank dan status tiap transaksi sebelum menghitung dampaknya.'],
      ['Perketat filter dengan tanggal pembayaran yang sama', 'Daftar lebih pendek, cakupan menyempit.', 'Duplikat yang dibayar pada tanggal berbeda bisa hilang. Selisih 200 baris juga belum terjelaskan.'],
      ['Rekonsiliasi jumlah dan nilai ekspor, ulangi uji, lalu periksa pengecualian', 'Hasil dapat direproduksi.', 'Periksa periode, cabang dan filter sumber. Setelah populasi cocok, simpan parameter dan telusuri pasangan ke bukti pembayaran serta jurnal pembalik.'],
    ],
    tryNext: 'Jika 200 baris semuanya berasal dari satu cabang, mengapa pemeriksaan 98% baris belum berarti semua cabang terwakili?',
  },
}
