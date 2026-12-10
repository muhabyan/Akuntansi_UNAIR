import { workedExample as example } from '../courses/workedExample';

const hpp = '[UU 7/2021 (UU HPP)](https://jdih.kemenkeu.go.id/dok/uu-7-tahun-2021)';
const coretax = '[PMK 81/2024](https://jdih.kemenkeu.go.id/dok/pmk-81-tahun-2024) dan [PMK 1/2026](https://jdih.kemenkeu.go.id/dok/pmk-1-tahun-2026/overview)';
const pph21 = '[PMK 168/2023](https://jdih.kemenkeu.go.id/dok/pmk-168-tahun-2023)';
const ppn = '[PMK 131/2024](https://jdih.kemenkeu.go.id/dok/pmk-131-tahun-2024/overview)';

export const pjk2WorkedExamples = {
  1: example('Contoh hitung: penghasilan kena pajak OP', 'WP OP TK/0 memiliki penghasilan usaha Rp240 juta dan biaya usaha yang dapat dikurangkan Rp100 juta. Pengeluaran pribadi Rp10 juta dicatat terpisah. WP menggunakan pembukuan dan tarif umum.', [
    'Neto fiskal = Rp240 juta − Rp100 juta = Rp140 juta. Pengeluaran pribadi tidak menjadi pengurang fiskal.',
    'Kurangi PTKP TK/0 Rp54 juta. PKP = Rp86 juta.',
    'PPh terutang = 5% × Rp60 juta + 15% × Rp26 juta = Rp6,9 juta sebelum kredit pajak.',
  ], `Dasar hukum • UU PPh Pasal 6, 7, 9 dan 17 sebagaimana diubah melalui ${hpp}. PTKP mengacu pada PMK 101/PMK.010/2016.`),
  2: example('Contoh hitung: nilai persediaan akhir', 'Persediaan awal 60 unit @Rp10.000, pembelian 40 unit @Rp13.000, dan penjualan 70 unit. Hitung dengan metode FIFO dan rata-rata tertimbang periodik.', [
    'FIFO mengeluarkan 60 unit awal dan 10 unit pembelian. HPP = Rp730.000 dan persediaan akhir = 30 × Rp13.000 = Rp390.000.',
    'Rata-rata tertimbang = Rp1.120.000 ÷ 100 = Rp11.200 per unit. HPP = Rp784.000 dan persediaan akhir = Rp336.000.',
    'Kedua metode merekonsiliasi total biaya Rp1.120.000. Gunakan metode yang dipilih secara konsisten untuk pembukuan fiskal.',
  ], `Dasar hukum • UU PPh Pasal 10 ayat (6). Untuk NPPN, bedakan penilaian persediaan dengan penghitungan neto menurut Pasal 14 UU PPh dan ketentuan administrasi ${coretax}.`),
  3: example('Contoh hitung: pembanding harga transfer', 'A menjual 1.000 unit ke pihak berelasi @Rp80.000. Transaksi independen yang sebanding dilakukan @Rp85.000 setelah penyesuaian syarat penjualan.', [
    'Uji karakteristik barang, volume, pasar dan syarat kontrak sebelum memakai metode perbandingan harga (CUP).',
    'Jika pembanding layak, penjualan wajar = Rp85 juta. Selisih dari penjualan tercatat Rp80 juta = Rp5 juta.',
    'Dalam ilustrasi, selisih menambah penghasilan fiskal A sebesar Rp5 juta. Simpan alasan pemilihan metode dan dokumentasi penyesuaian pembanding.',
  ], 'Dasar hukum • UU PPh Pasal 18 ayat (3) dan [PMK 172/2023 tentang Prinsip Kewajaran dan Kelaziman Usaha](https://jdih.kemenkeu.go.id/dok/pmk-172-tahun-2023).'),
  4: example('Contoh hitung: beda penyusutan komersial dan fiskal', 'Aset bukan bangunan Kelompok 1 berbiaya Rp48 juta, siap digunakan sejak Januari, tanpa nilai residu. Entitas memakai garis lurus dan umur komersial 6 tahun.', [
    'Komersial = Rp48 juta ÷ 6 = Rp8 juta per tahun. Fiskal Kelompok 1 garis lurus = 25% × Rp48 juta = Rp12 juta untuk satu tahun penuh.',
    'Koreksi fiskal tahun pertama = Rp8 juta − Rp12 juta = minus Rp4 juta. Penghasilan neto fiskal berkurang Rp4 juta dibanding laba komersial.',
    'Jika aset mulai disusutkan bukan Januari, gunakan jumlah bulan sejak awal penyusutan yang ditetapkan untuk kasusnya.',
  ], 'Dasar hukum • UU PPh Pasal 11 serta [PMK 72/2023 tentang Penyusutan dan Amortisasi](https://jdih.kemenkeu.go.id/dok/pmk-72-tahun-2023).'),
  5: example('Contoh hitung: PPh 23 atas jasa', 'Badan dalam negeri menerima Rp40 juta sebelum PPN atas jasa manajemen dari pemotong PPh 23. Seluruh Rp40 juta merupakan imbalan jasa.', [
    'Identifikasi penerima dan objek. Imbalan jasa manajemen dalam kasus ini dipotong PPh Pasal 23 sebesar 2% dari jumlah bruto jasa.',
    'PPh 23 = 2% × Rp40 juta = Rp800.000. Jika PPN ditagihkan terpisah, PPN tersebut di luar dasar perhitungan ini.',
    'Bagi penerima, simpan bukti potong untuk pengkreditan dalam pelunasan PPh tahunan.',
  ], `Dasar hukum • UU PPh Pasal 23 ayat (1) huruf c. Untuk membandingkan rezim, lihat [PMK 51/2025 untuk PPh 22](https://jdih.kemenkeu.go.id/dok/pmk-51-tahun-2025) dan [PP 20/2026 untuk skema UMKM](https://jdih.kemenkeu.go.id/dok/pp-20-tahun-2026).`),
  6: example('Contoh hitung: PPh final atas sewa tanah dan bangunan', 'Badan menyewa ruang kantor. Kontrak menagih sewa Rp90 juta dan biaya pemeliharaan terkait Rp10 juta sebelum PPN.', [
    'Tambahkan biaya pemeliharaan terkait ke nilai bruto persewaan. Dasar = Rp90 juta + Rp10 juta = Rp100 juta.',
    'PPh final = 10% × Rp100 juta = Rp10 juta. Badan penyewa memotong sesuai kedudukannya sebagai pemotong.',
    'Pisahkan pelunasan final ini dari kredit atas penghasilan yang dikenai tarif umum.',
  ], 'Dasar hukum • UU PPh Pasal 4 ayat (2) dan [PP 34/2017 Pasal 3–4](https://jdih.kemenkeu.go.id/dok/pp-34-tahun-2017).'),
  7: example('Contoh hitung: batas kredit pajak per negara', 'Satu jenis penghasilan neto negara A Rp300 juta, PKP keseluruhan Rp1 miliar dan PPh Indonesia Rp220 juta. Pajak di A Rp90 juta, sedangkan pajak yang semestinya terutang di A dengan memperhatikan P3B Rp75 juta.', [
    'Hitung batas bagian PPh Indonesia untuk A. Rp300 juta ÷ Rp1 miliar × Rp220 juta = Rp66 juta.',
    'Ambil nilai terendah antara Rp75 juta, Rp90 juta, dan Rp66 juta. Kredit untuk A = Rp66 juta.',
    'Pisahkan penghitungan per jenis penghasilan untuk tiap negara atau yurisdiksi. Periksa bukti pajak dan kesesuaian dengan P3B.',
  ], 'Dasar hukum • UU PPh Pasal 24 dan [PMK 192/PMK.03/2018 Pasal 6](https://pajak.go.id/id/peraturan/pelaksanaan-pengkreditan-pajak-atas-penghasilan-dari-luar-negeri).'),
  9: example('Contoh hitung: TER bulanan pegawai tetap', 'Pegawai tetap TK/0 menerima gaji Rp8 juta pada satu masa selain masa pajak terakhir. Tiada tambahan bruto lain dalam contoh.', [
    'TK/0 masuk kategori TER A. Bruto Rp8 juta berada pada lapisan di atas Rp7,5 juta sampai Rp8,55 juta dengan tarif 1,5%.',
    'PPh 21 masa tersebut = Rp8 juta × 1,5% = Rp120.000.',
    'Pada masa terakhir, hitung ulang PPh setahun dengan tarif Pasal 17 atas PKP dan kurangi potongan masa sebelumnya untuk memperoleh pemotongan masa terakhir.',
  ], `Dasar hukum • [PP 58/2023 dan lampiran TER](https://jdih.kemenkeu.go.id/dok/pp-58-tahun-2023) serta ${pph21}.`),
  10: example('Contoh hitung: honor bukan pegawai', 'Konsultan orang pribadi dalam negeri menerima Rp20 juta dari pemotong PPh 21 dalam satu masa. Seluruhnya merupakan honor yang menjadi penghasilan bruto.', [
    'Klasifikasikan sebagai bukan pegawai. Dasar pemotongan = 50% × Rp20 juta = Rp10 juta.',
    'Gunakan tarif Pasal 17 pada dasar tersebut. PPh 21 = 5% × Rp10 juta = Rp500.000.',
    'Dokumentasikan bruto, dasar pemotongan, dan bukti potong. TER bulanan dipakai pada skema pegawai tetap di masa selain masa terakhir.',
  ], `Dasar hukum • ${pph21}, ketentuan dasar pengenaan bukan pegawai dan tarif Pasal 17 UU PPh.`),
  11: example('Contoh hitung: rekonsiliasi fiskal badan', 'Badan dalam negeri beromzet Rp60 miliar dan berlaba sebelum pajak Rp1 miliar. Di laba itu terdapat denda pajak Rp20 juta sebagai beban dan Rp100 juta penghasilan neto yang sudah dikenai PPh final. Tiada kompensasi rugi.', [
    'Koreksi positif denda pajak Rp20 juta. Koreksi negatif penghasilan neto final Rp100 juta.',
    'PKP tarif umum = Rp1 miliar + Rp20 juta − Rp100 juta = Rp920 juta.',
    'Dengan tarif umum badan 22%, PPh terutang Rp202,4 juta sebelum kredit. Omzet melewati batas Rp50 miliar untuk Pasal 31E.',
  ], `Dasar hukum • UU PPh Pasal 4 ayat (2), 9 ayat (1) huruf k, 17, dan 31E. Lihat ${hpp} untuk perubahan tarif.`),
  12: example('Contoh hitung: tarif PPN dan nilai lain', 'PKP menyerahkan JKP dalam negeri senilai Rp120 juta sebelum PPN pada 2025, tanpa skema khusus DPP atau besaran tertentu.', [
    'Tentukan penggantian Rp120 juta. DPP nilai lain = 11/12 × Rp120 juta = Rp110 juta.',
    'PPN = tarif 12% × Rp110 juta = Rp13,2 juta. Jumlah tagihan = Rp133,2 juta.',
    'Angka efektif 11% dari penggantian berasal dari hasil perkalian tarif dan DPP. Catat kedua komponen secara terpisah.',
  ], `Dasar hukum • UU PPN Pasal 4 dan 7, ${ppn} Pasal 3, serta ketentuan skema khusus pada [PMK 11/2025](https://jdih.kemenkeu.go.id/dok/pmk-11-tahun-2025/overview) sebagaimana diubah melalui [PMK 53/2025](https://jdih.kemenkeu.go.id/dok/pmk-53-tahun-2025).`),
  13: example('Contoh hitung: PPN dan PPnBM pada penyerahan pertama', 'Pabrikan menyerahkan BKP mewah pada April 2025. Harga jual Rp200 juta sebelum pajak. Asumsikan kategori barang dalam soal memang dikenai PPnBM 20%.', [
    'Gunakan harga jual penuh untuk DPP PPN atas BKP yang tergolong mewah dan dikenai PPnBM dalam skenario ini.',
    'PPN = 12% × Rp200 juta = Rp24 juta. PPnBM = 20% × Rp200 juta = Rp40 juta. Total tagihan Rp264 juta.',
    'Terbitkan faktur sesuai saat yang berlaku. PPnBM dipungut satu kali pada impor atau penyerahan oleh produsen, sesuai peristiwanya.',
  ], `Dasar hukum • UU PPN Pasal 5 dan 13, [PP 44/2022](https://jdih.kemenkeu.go.id/dok/pp-44-tahun-2022) serta ${ppn} Pasal 2 dan ketentuan transisi Pasal 5.`),
  14: example('Contoh hitung: PPN neto dan dua fasilitas', 'PKP punya PPN keluaran Rp35 juta dan Pajak Masukan Rp20 juta, terdiri atas Rp15 juta untuk penyerahan kena pajak biasa, Rp3 juta untuk penyerahan PPN tidak dipungut, dan Rp2 juta untuk penyerahan PPN dibebaskan. Seluruh syarat kredit lainnya terpenuhi.', [
    'Untuk penyerahan biasa dan yang PPN-nya tidak dipungut, kreditkan Rp15 juta + Rp3 juta = Rp18 juta.',
    'Pajak Masukan yang terkait langsung dengan penyerahan dibebaskan Rp2 juta tidak dapat dikreditkan.',
    'PPN kurang bayar = Rp35 juta − Rp18 juta = Rp17 juta. Jika Pajak Masukan melebihi Pajak Keluaran, cek mekanisme kompensasi atau syarat restitusi.',
  ], `Dasar hukum • UU PPN Pasal 9 dan [Pasal 16B ayat (2)–(3) sebagaimana diubah UU HPP](https://jdih.kemenkeu.go.id/dok/uu-7-tahun-2021), serta prosedur administrasi dalam ${coretax}.`, {
    kind: 'table',
    title: 'Pajak Masukan menurut penyerahan terkait',
    headers: ['Jenis penyerahan', 'Pajak Masukan dalam contoh', 'Perlakuan'],
    stackOnMobile: 'always',
    rows: [
      ['Terutang PPN biasa', 'Rp15 juta', 'Dikreditkan jika memenuhi syarat umum.'],
      ['PPN tidak dipungut', 'Rp3 juta', 'Dapat dikreditkan sesuai Pasal 16B ayat (2) jika memenuhi syarat umum.'],
      ['Dibebaskan dari PPN', 'Rp2 juta', 'Tidak dapat dikreditkan sesuai Pasal 16B ayat (3).'],
    ],
  }, {
    kind: 'self-check',
    question: 'Jika kegiatan dengan Pajak Masukan Rp3 juta ternyata memperoleh fasilitas dibebaskan dari PPN, berapa PPN kurang bayar? Asumsikan Pajak Keluaran tetap Rp35 juta.',
    answer: [{ kind: 'p', text: 'Pajak Masukan yang memenuhi syarat kredit tinggal Rp15 juta. PPN kurang bayar menjadi **Rp20 juta**. Telusuri dasar fasilitas terlebih dahulu karena istilah fasilitas menentukan perlakuan Pajak Masukannya.' }],
  }),
  15: example('Simulasi: samakan satuan emisi', 'Soal mengasumsikan emisi 180 ton CO₂e, batas 150 ton CO₂e, tanpa pengurang yang diakui, dan tarif simulasi Rp30/kg CO₂e.', [
    'Kelebihan emisi berdasarkan skenario = 180 − 150 = 30 ton CO₂e.',
    'Konversi: 30 ton × 1.000 = 30.000 kg CO₂e. Pajak simulasi = 30.000 × Rp30 = Rp900.000.',
    'Untuk kasus penerapan, cari aturan pelaksana yang menentukan sektor, basis pengenaan, tarif, dan pengakuan pengurang. Harga kredit karbon dan tarif pajak memainkan peran berbeda.',
  ], `Dasar hukum • ${hpp} Pasal 13 ayat (8)–(15). Rp30/kg merupakan batas tarif minimum saat harga pasar lebih rendah. Rumus di atas mengikuti asumsi latihan.`),
};
