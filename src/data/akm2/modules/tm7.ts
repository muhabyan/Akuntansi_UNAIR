import type { Reading } from '../../../types';

export const TM7_READING: Reading = {
  tm: 7,
  title: 'Liabilitas Jangka Pendek: Penggajian, Uang Muka, dan Refinancing',
  ref: 'RPP AKM II, halaman PDF 2 (pertemuan 6–7) | Kieso IFRS 5e, Bab 12 | IAS 1, IAS 19, IFRS 15',
  intro: 'Lanjutkan TM 6 dengan menelusuri bagaimana kewajiban operasi timbul, diukur, diselesaikan, dan diklasifikasikan pada tanggal pelaporan.',
  objectives: [
    'Membedakan utang gaji bersih, potongan penggajian, dan kewajiban pemberi kerja.',
    'Mencatat uang muka pelanggan dan pajak yang dipungut untuk pihak ketiga.',
    'Menetapkan klasifikasi utang berdasarkan hak yang ada pada tanggal pelaporan.',
  ],
  blocks: [
    { kind: 'h2', text: 'Penggajian dan pemotongan' },
    { kind: 'p', text: 'Pisahkan gaji bruto, jumlah bersih yang menjadi hak pegawai, dan potongan yang harus disetorkan. Iuran yang menjadi beban pemberi kerja menambah beban dan kewajiban perusahaan secara terpisah. Saat kas dibayarkan, hapus kewajiban kepada penerima yang sesuai.' },
    { kind: 'h2', text: 'Uang muka pelanggan dan pajak yang dipungut' },
    { kind: 'p', text: 'Uang muka yang diterima sebelum barang atau jasa dialihkan menimbulkan liabilitas kontrak. Akui pendapatan seiring pemenuhan kewajiban pelaksanaan. Pisahkan pajak yang dipungut untuk pemerintah dari pendapatan, lalu hapus utangnya saat disetor.' },
    { kind: 'h2', text: 'Refinancing dan klasifikasi akhir periode' },
    { kind: 'p', text: 'Utang jatuh tempo dalam 12 bulan biasanya lancar. Untuk menyajikannya sebagai tidak lancar berdasarkan hak refinancing, perusahaan harus sudah memiliki hak untuk menunda penyelesaian sekurang-kurangnya 12 bulan pada tanggal pelaporan. Perjanjian yang baru ditandatangani setelah tanggal itu tidak mengubah klasifikasi, meskipun dapat perlu diungkapkan.' },
    { kind: 'p', text: 'Uji kovenan yang wajib dipenuhi pada atau sebelum tanggal pelaporan, termasuk bila kepatuhan baru diperiksa kemudian. Kovenan yang hanya wajib dipenuhi sesudah tanggal itu tidak mengubah klasifikasi saat ini, tetapi dapat memerlukan pengungkapan risiko percepatan pembayaran.' },
    { kind: 'p', text: 'Lanjutkan ke [TM 9](/course/AKK202?tm=9) untuk penilaian obligasi dan metode bunga efektif, serta [TM 10](/course/AKK202?tm=10) untuk wesel, pelunasan dan opsi nilai wajar.' },
  ],
};
