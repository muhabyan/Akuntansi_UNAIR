import type { Decision, Model } from './lessons'
import { fmt } from './format'

export const publicSector: Record<string, Decision | Model> = {
  'AKK203/8': {
    title: 'Dua catatan internal berbeda Rp5 juta',
    prompt: 'Dalam satu pemerintah daerah, SKPD mencatat akun timbal balik dengan PPKD sebesar Rp120 juta. Catatan pasangannya Rp115 juta. Satu dokumen pencairan akhir Desember senilai Rp5 juta belum ditelusuri.',
    start: 'Siapkan konsolidasi',
    options: [
      ['Eliminasi Rp115 juta dan biarkan selisih sebagai tagihan eksternal', 'Tagihan eksternal bisa terlalu besar.', 'Belum ada bukti pihak luar berutang. Selisih antardua unit perlu dijelaskan melalui rekonsiliasi.'],
      ['Cocokkan nomor dokumen, tanggal dan bukti pencairan sebelum koreksi', 'Asal selisih dapat ditentukan.', 'Periksa salah periode, salah akun atau transaksi yang terlewat. Koreksi sisi yang keliru berdasarkan bukti, lalu eliminasi saldo internal yang sudah cocok di tingkat konsolidasi.'],
      ['Tambahkan Rp5 juta pada catatan PPKD agar jumlahnya seimbang', 'Saldo cocok secara aritmetis.', 'Jika SKPD ternyata menduplikasi transaksi, tambahan di PPKD justru menciptakan kesalahan baru. Kecocokan angka belum menjamin ketepatan catatan.'],
    ],
    tryNext: 'Jika bukti menunjukkan SKPD mencatat dokumen yang sama dua kali, berapa saldo tiap sisi setelah koreksi dan sebelum eliminasi?',
  },
  'AKK203/9': {
    title: 'Biaya per peserta turun, sasaran tercapai?',
    prompt: 'Program pelatihan menargetkan 800 lulusan kompeten. Biaya tetap Rp120 juta untuk satu angkatan. Setiap peserta mengikuti satu pelatihan. Bandingkan biaya per peserta dengan jumlah yang lulus uji kompetensi.',
    x: ['Peserta', 'orang', 500, 1500, 50, 1000], y: ['Tingkat kelulusan', '%', 20, 100, 2, 70],
    result: 'Pencapaian target lulusan', unit: '%',
    calc: (n, rate) => n*rate/800,
    explain: (n, k, r) => `Biaya per peserta Rp${fmt(120000/n)} ribu. ${fmt(n)} × ${k}% = ${fmt(n*k/100)} lulusan. Dibanding target 800, capaian ${fmt(r)}%. ${r >= 100 ? 'Sasaran jumlah lulusan tercapai.' : 'Sasaran jumlah lulusan belum tercapai.'} Untuk menilai keekonomisan, bandingkan harga input dengan mutu setara.`,
    tryNext: 'Bandingkan 1.000 peserta dengan kelulusan 80% dan 1.500 peserta dengan kelulusan 50%. Program mana lebih murah per peserta dan mana mencapai target?',
  },
  'AKK203/10': {
    title: 'Opini baik, antrean tetap panjang',
    prompt: 'Laporan keuangan daerah memperoleh opini wajar tanpa pengecualian dari BPK. Warga mengeluhkan antrean layanan izin. Kepala unit ingin mengetahui apakah perbaikan yang direkomendasikan pengawas internal (APIP) sudah efektif.',
    start: 'Uji tindak lanjut',
    options: [
      ['Pakai opini laporan keuangan sebagai bukti pelayanan baik', 'Kesimpulan melampaui ruang pemeriksaan.', 'Opini itu membahas kewajaran penyajian laporan keuangan. Untuk menilai waktu layanan, diperlukan kriteria dan bukti kinerja.'],
      ['Periksa apakah kepala unit sudah menerbitkan prosedur antrean', 'Ada bukti tindakan administratif.', 'Prosedur baru mungkin sudah ditandatangani tetapi belum dijalankan di loket. Verifikasi penerapan dan perubahan waktu tunggu.'],
      ['Bandingkan waktu tunggu sebelum dan sesudah perubahan dengan standar layanan', 'Hasil perbaikan bisa diuji.', 'Telusuri cap waktu ke sampel transaksi loket. Pisahkan jam sibuk dan perubahan volume pemohon sebelum mengaitkan hasil dengan rekomendasi APIP.'],
    ],
    tryNext: 'Jika rata-rata membaik tetapi 20% pemohon tetap melewati standar, angka tambahan apa yang perlu dilaporkan?',
  },
  'AKK203/11': {
    title: 'Berapa dana yang masih dibatasi donor?',
    prompt: 'LSM memiliki aset neto dengan pembatasan Rp100 juta untuk beasiswa, tanpa penerimaan baru. Donor melepas pembatasan saat beasiswa yang memenuhi syarat disalurkan. Seluruh penyaluran dibayar tunai. Bagian yang tidak memenuhi syarat ditanggung dana bebas.',
    x: ['Total penyaluran', 'juta', 0, 100, 5, 80], y: ['Bagian memenuhi syarat', '%', 0, 100, 5, 75],
    result: 'Aset neto dengan pembatasan akhir', unit: 'juta rupiah',
    calc: (spent, eligible) => 100 - spent*eligible/100,
    explain: (s, q, r) => `Pembatasan yang dilepas = ${s} × ${q}% = Rp${fmt(100-r)} juta. Saldo dibatasi Rp${fmt(r)} juta. Dana bebas menanggung Rp${fmt(s*(100-q)/100)} juta. Pelepasan hanya memindahkan kategori aset neto. Beban penyaluran menurunkan total aset neto Rp${s} juta.`,
    tryNext: 'Tetapkan penyaluran Rp80 juta. Jika semua penerima memenuhi syarat, apa yang berubah pada setiap kategori aset neto dan pada kas?',
  },
  'AKK203/12': {
    title: 'Satu kegiatan dibiayai dua sumber',
    prompt: 'Partai menerima bantuan pemerintah Rp100 juta dan iuran anggota Rp50 juta. Satu pelatihan senilai Rp60 juta dibayar dari bantuan Rp40 juta dan iuran Rp20 juta. Dalam latihan ini pelatihan memenuhi syarat bantuan. Tidak ada transaksi lain.',
    start: 'Hubungkan laporan dengan LPJ',
    options: [
      ['Catat Rp60 juta di laporan entitas dan rinci Rp40 juta di LPJ bantuan', 'Kedua laporan dapat direkonsiliasi.', 'Sisa bantuan Rp60 juta dan sisa iuran Rp30 juta membentuk kas akhir Rp90 juta. Hubungkan bukti yang sama dengan alokasi masing-masing sumber dana.'],
      ['Masukkan seluruh Rp60 juta ke LPJ bantuan', 'Pemakaian bantuan terlalu tinggi Rp20 juta.', 'Bagian dari iuran ikut masuk. Sisa bantuan akan tampak Rp40 juta meski seharusnya Rp60 juta. Periksa asal pembayaran di rekening dan bukti kegiatan.'],
      ['Laporkan hanya Rp20 juta sebagai beban entitas karena sisanya sudah di LPJ', 'Beban entitas kurang Rp40 juta.', 'LPJ merinci penggunaan satu sumber. Laporan seluruh entitas tetap mencakup pelatihan utuh dan kedua sumber penerimaan.'],
    ],
    tryNext: 'Jika Rp10 juta tambahan dari biaya pelatihan dibiayai iuran menggantikan bantuan, hitung kembali sisa tiap sumber dan kas total.',
  },
  'AKK203/13': {
    title: 'Ruang anggaran rumah sakit',
    prompt: 'Rencana Bisnis dan Anggaran (RBA) sebuah BLUD mengalokasikan Rp500 juta. Untuk latihan, dokumen internal mengizinkan tambahan sebesar persentase tertentu dari pagu awal jika syarat pendanaan terpenuhi. Seluruh usulan memakai pos yang sama.',
    x: ['Total usulan belanja', 'juta', 400, 700, 5, 580], y: ['Ambang simulasi', '%', 0, 30, 1, 10],
    result: 'Sisa ruang terhadap batas', unit: 'juta rupiah',
    calc: (proposal, limit) => 500 + 5*limit - proposal,
    explain: (p, l, r) => `Batas latihan = 500 + 500 × ${l}% = ${500+5*l} juta. Setelah usulan Rp${p} juta, ` +
      (r < 0 ? `ada kelebihan Rp${-r} juta. Tinjau prioritas layanan dan jalur persetujuan perubahan sebelum membuat komitmen.` : `tersisa Rp${r} juta. Periksa sumber dana, kewenangan, dan dampak layanan. Ruang anggaran sendiri belum memberi izin belanja.`),
    tryNext: 'Dengan ambang 10%, bandingkan usulan Rp550 juta dan Rp555 juta. Mengapa saldo kas yang cukup belum menjawab masalah ini?',
  },
  'AKK203/14': {
    title: 'Turun berapa poin persentase?',
    prompt: 'Dalam eksperimen rekaan, desa diacak ke kelompok pembanding dan kelompok intervensi. Peneliti memakai selisih nilai pengeluaran tercatat dan hasil estimasi fisik sebagai persentase pengeluaran tercatat di tiap desa. Ubah rata-rata kedua kelompok.',
    x: ['Kelompok intervensi', '%', 0, 40, 1, 12], y: ['Kelompok pembanding', '%', 5, 40, 1, 20],
    result: 'Intervensi dikurangi pembanding', unit: 'poin persentase',
    calc: (t, c) => t - c,
    explain: (t, c, r) => `${t}% − ${c}% = ${r} poin persentase. Perubahan relatif = ${r} ÷ ${c} × 100% = ${fmt(r/c*100)}%. Selisih biaya merupakan proksi yang juga dipengaruhi galat estimasi. Untuk menilai ketepatan hasil, periksa jumlah desa dan interval kepercayaan.`,
    tryNext: 'Bandingkan 12% lawan 20% dengan 22% lawan 30%. Mengapa selisih poinnya sama, tetapi persentase relatifnya berbeda?',
  },
}
