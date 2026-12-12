import type { BankSoal } from '../../types';
import { strategyTopics, type Meeting } from '../manstrat/strategyTopics';

function exercise(tm: Meeting, title: string, data: string[], calculation: string, decision: string, answerGuide: string): BankSoal {
  const [topic, number, pages] = strategyTopics[tm];
  return {
    type: 'case', scope: `TM ${tm}: ${topic}`, difficulty: 'Menengah', estimatedTime: '15-20 menit',
    question: `${topic} — ${title}`,
    context: `Simulasi keputusan untuk latihan. Angka berikut adalah rekaan. Rujukan konsep dalam bacaan MNU307 TM ${tm}, Dess dkk., edisi 11, kasus ${number}, hal. ${pages}.`,
    data,
    instructions: [calculation, decision, 'Sebutkan satu asumsi yang perlu diperiksa dan cara mengujinya sebelum keputusan diterapkan.'],
    outputFormat: ['Tunjukkan perhitungan beserta satuannya.', 'Tulis rekomendasi singkat dengan bukti dan rencana pengujian.'],
    rubric: ['40 poin untuk perhitungan dan dasar pembanding yang tepat.', '40 poin untuk keputusan yang didukung hasil analisis.', '20 poin untuk asumsi serta cara mengujinya.'],
    answerGuide,
  };
}

export const MNU307_BANK_UAS = [
  exercise(9, 'Di mana pembaca berhenti?', [
    'Dari 800 pendaftar, 320 membaca satu artikel dan 80 dari 320 itu kembali pada pekan kedua.',
    'Sebanyak 24 pembaca yang kembali membeli paket bulanan.',
  ], 'Hitung persentase yang lolos pada setiap tahap serta konversi dari pendaftaran hingga pembelian.',
  'Tentukan tahap dengan kehilangan relatif terbesar dan usulkan satu eksperimen.',
  'Aktivasi mencapai 320 ÷ 800 = 40%. Hanya 80 ÷ 320 = 25% kembali, lalu 24 ÷ 80 = 30% membeli. Konversi keseluruhan 24 ÷ 800 = 3%. Kehilangan relatif terbesar terjadi setelah artikel pertama, sebesar 75%. Uji dugaan sulitnya memilih artikel kedua dengan mengacak pemberian rekomendasi bacaan. Bandingkan tingkat kembali pada pekan kedua dengan isi dan harga yang sama.'),
  exercise(9, 'Pelanggan individu atau organisasi?', [
    'Tim memiliki 20 jam layanan per bulan. Satu organisasi memberi kontribusi Rp1,2 juta dan memerlukan enam jam.',
    'Satu pelanggan individu memberi kontribusi Rp90 ribu dan memerlukan setengah jam. Permintaan kedua segmen cukup besar.',
  ], 'Hitung kontribusi per jam dan kombinasi pelanggan utuh yang memaksimalkan kontribusi.',
  'Apakah seluruh waktu sebaiknya diberikan ke organisasi?',
  'Organisasi menghasilkan Rp200 ribu per jam, individu Rp180 ribu. Tiga organisasi memakai 18 jam dan memberi Rp3,6 juta. Dua jam tersisa cukup bagi empat individu dengan kontribusi Rp360 ribu. Total Rp3,96 juta melebihi Rp3,6 juta jika hanya melayani satu segmen. Periksa kestabilan kebutuhan layanan lewat catatan jam tiap akun selama satu bulan.'),
  exercise(10, 'Menentukan prioritas pemeriksaan', [
    'Kelompok A memiliki 60 pabrik. Dari 30 yang diperiksa secara acak, 9 memiliki temuan.',
    'Kelompok B memiliki 180 pabrik. Dari 60 yang diperiksa secara acak, 12 memiliki temuan.',
  ], 'Hitung tingkat temuan sampel dan perkirakan jumlah pabrik bermasalah yang belum diperiksa di tiap kelompok.',
  'Bedakan prioritas untuk menemukan masalah per kunjungan dengan prioritas mengurangi jumlah masalah tersisa.',
  'Tingkat temuan A adalah 30% dan B 20%. Estimasi di luar sampel adalah 30 × 30% = 9 pabrik A dan 120 × 20% = 24 pabrik B. A memberi peluang temuan lebih tinggi per kunjungan bila biaya dan tingkat keparahan setara. B memiliki perkiraan beban tersisa lebih besar. Periksa keterwakilan sampel dengan membandingkan ukuran dan jenis produksi pabrik yang masuk dan tidak masuk sampel.'),
  exercise(10, 'Mengubah tenggat pembelian', [
    'Pesanan cepat memerlukan biaya Rp100 juta dengan peluang pengerjaan ulang 30%.',
    'Tenggat lebih longgar memerlukan biaya Rp103 juta dengan peluang pengerjaan ulang 5%. Sekali pengerjaan ulang menambah Rp20 juta.',
  ], 'Hitung biaya harapan setiap opsi dan batas kerugian keterlambatan yang masih dapat ditanggung opsi kedua.',
  'Bagaimana memasukkan kepatuhan pemasok dalam keputusan?',
  'Biaya harapan pesanan cepat Rp100 juta + 30% × Rp20 juta = Rp106 juta. Opsi longgar Rp104 juta. Opsi kedua lebih hemat selama kerugian tambahan akibat waktu tunggu kurang dari Rp2 juta dan setara pada Rp2 juta. Jadikan kepatuhan yang terverifikasi sebagai syarat awal. Uji potensi kehilangan penjualan dengan membandingkan stok kosong pada kategori sejenis.'),
  exercise(11, 'Menggabungkan layanan pendukung', [
    'Empat rumah mode masing-masing membayar €300 ribu per tahun untuk administrasi.',
    'Layanan bersama menelan €850 ribu per tahun ditambah €600 ribu biaya transisi sekali di awal. Abaikan diskonto.',
  ], 'Hitung penghematan bersih tiga tahun dan waktu pengembalian jika manfaat mengalir merata.',
  'Tentukan fungsi yang dapat digabungkan dan batas keputusan pusat.',
  'Biaya awal tahunan €1,2 juta. Selisih tahunan €350 ribu memberi penghematan bersih €450 ribu dalam tiga tahun setelah transisi. Pengembalian membutuhkan 600 ÷ 350 atau sekitar 1,71 tahun. Satukan administrasi rutin sambil mempertahankan keputusan desain di rumah mode. Uji asumsi mutu layanan tetap dengan membandingkan waktu penyelesaian permintaan sebelum dan sesudah uji coba.'),
  exercise(11, 'Menguji butik baru', [
    'Butik baru diperkirakan menjual 1.200 tas per tahun dengan kontribusi €500 per tas. Biaya tetap tahunan €400 ribu.',
    'Setiap transaksi yang pindah dari butik lama menghilangkan kontribusi €500 di butik asal. Perkiraan perpindahan 40%.',
  ], 'Hitung laba tambahan grup dan persentase perpindahan maksimum agar impas.',
  'Apakah pembukaan butik layak dilanjutkan?',
  'Sebanyak 480 pembelian berpindah. Hanya 720 yang menambah volume grup sehingga kontribusi bersih €360 ribu dan laba turun €40 ribu. Untuk menutup €400 ribu diperlukan 800 pembelian tambahan. Maksimum 400 dari 1.200 transaksi atau 33,3% boleh berpindah. Tunda pembukaan dan uji asal pelanggan melalui gerai sementara serta riwayat belanja lintas butik.'),
  exercise(12, 'Mempertahankan penerbangan sepi', [
    'Pendapatan tiket Rp280 juta dan kontribusi kargo Rp70 juta. Biaya variabel penumpang Rp40 juta.',
    'Pembatalan menghemat biaya operasi Rp290 juta di luar biaya variabel penumpang. Sewa Rp85 juta tetap dibayar.',
  ], 'Bandingkan dampak menerbangkan pesawat dan membatalkannya terhadap laba.',
  'Jelaskan mengapa keputusan satu penerbangan dapat berbeda dari keputusan perpanjangan sewa.',
  'Terbang memberi Rp280 juta + Rp70 juta − Rp40 juta − Rp290 juta = Rp20 juta lebih baik daripada membatalkan. Setelah sewa, hasilnya rugi Rp65 juta dibanding rugi Rp85 juta jika batal. Terbang lebih baik sekarang. Saat memperbarui sewa, beban itu dapat dihindari sehingga perlu dihitung kembali. Pastikan kontribusi kargo dengan memeriksa kontrak dan biaya bongkar muat.'),
  exercise(12, 'Mengatur waktu transit', [
    'Jadwal baru menghemat Rp36 juta per hari tetapi memutus 90 sambungan penumpang per hari.',
    'Kontribusi bersih tiap perjalanan yang hilang Rp600 ribu. Sebanyak 40% penumpang terdampak dapat dialihkan tanpa biaya atau kehilangan kontribusi.',
  ], 'Hitung dampak bersih jadwal baru dan persentase minimum penumpang yang harus dialihkan agar impas.',
  'Tentukan syarat penerapan jadwal baru.',
  'Sebanyak 54 perjalanan hilang dengan kontribusi Rp32,4 juta. Penghematan bersih Rp3,6 juta. Batas kehilangan adalah Rp36 juta ÷ Rp600 ribu = 60 perjalanan. Sedikitnya 30 dari 90 penumpang atau sepertiga harus dapat dialihkan. Uji jadwal pada hari sepi dan ramai untuk memastikan kapasitas sambungan lain cukup tanpa menggusur penumpang yang membayar penuh.'),
  exercise(13, 'Mengalokasikan dana pengembangan', [
    'Proyek layar memerlukan Rp12 miliar dan diperkirakan menghasilkan arus kas bersih Rp5 miliar setahun selama tiga tahun.',
    'Proyek perangkat memerlukan Rp9 miliar dan menghasilkan Rp4,2 miliar setahun selama tiga tahun. Hanya satu bisa dipilih. Abaikan diskonto dan nilai sisa.',
  ], 'Hitung surplus tiga tahun dan waktu pengembalian jika kas masuk merata.',
  'Pilih proyek berdasarkan surplus dan jelaskan satu pertimbangan strategis yang bisa mengubah pilihan.',
  'Proyek layar memberi Rp15 miliar dikurangi Rp12 miliar atau Rp3 miliar dengan pengembalian 2,4 tahun. Perangkat menghasilkan Rp12,6 miliar dikurangi Rp9 miliar atau Rp3,6 miliar dengan pengembalian sekitar 2,14 tahun. Pilih perangkat pada asumsi awal. Bila layar mengurangi ketergantungan pasokan, taksir nilai gangguan yang dapat dicegah dari catatan penghentian produksi sebelum memutuskan.'),
  exercise(13, 'Mempercepat peluncuran', [
    'Desain memerlukan empat minggu, persetujuan tiga minggu dan pengujian lima minggu secara berurutan.',
    'Alur baru memangkas persetujuan menjadi satu minggu dengan biaya Rp140 juta. Setiap minggu lebih awal memberi tambahan kontribusi Rp90 juta.',
  ], 'Hitung perubahan durasi dalam persen serta manfaat bersih.',
  'Tentukan apakah proses sebaiknya diperluas ke semua lini.',
  'Durasi turun dari 12 ke 10 minggu atau 16,7%. Tambahan kontribusi dua minggu Rp180 juta menyisakan Rp40 juta setelah biaya perubahan. Uji dahulu pada satu lini karena peluncuran lebih awal hanya bernilai jika permintaan tersedia. Bandingkan pesanan awal dengan proyeksi dan pastikan tingkat retur tidak meningkat sebelum memperluas proses.'),
  exercise(14, 'Menilai kupon pelanggan baru', [
    'Dua kelompok acak masing-masing berisi 1.000 calon pembeli. Kelompok kupon mencatat 360 pembeli dan kelompok kontrol 240 pembeli.',
    'Setiap pembeli memberi kontribusi Rp50 ribu sebelum kupon. Seluruh pembeli kelompok kupon menebus potongan Rp20 ribu.',
  ], 'Hitung jumlah pembeli tambahan, biaya per pembeli tambahan, dan hasil bersih program.',
  'Berapa kontribusi lanjutan per pembeli tambahan yang dibutuhkan untuk mencapai impas?',
  'Tambahan pembeli 120 orang menghasilkan Rp6 juta. Platform membayar kupon untuk 360 orang atau Rp7,2 juta, setara Rp60 ribu per pembeli tambahan. Kekurangan Rp1,2 juta memerlukan Rp10 ribu lagi per pembeli tambahan. Pantau selisih kontribusi kumulatif kedua kelompok selama beberapa bulan untuk memeriksa apakah pembelian ulang menutup selisih.'),
  exercise(14, 'Mengukur mutu verifikasi', [
    'Dari 1.000 penjual yang diperiksa independen, 100 melanggar ketentuan dan 900 sah.',
    'Sistem memblokir 80 pelanggar dan 45 penjual sah.',
  ], 'Hitung proporsi pelanggar yang tertangkap, proporsi penjual sah yang salah diblokir dan ketepatan pemblokiran.',
  'Usulkan satu perbaikan untuk menjaga kepercayaan kedua sisi platform.',
  'Sistem menangkap 80 dari 100 pelanggar atau 80%. Sebanyak 45 dari 900 penjual sah atau 5% salah diblokir. Dari 125 akun yang diblokir hanya 80 atau 64% benar melanggar. Sediakan peninjauan manusia untuk kasus meragukan. Ulangi audit pada sampel acak lain agar akurasi dan risiko kelolosan pelanggar dapat dibandingkan.'),
  exercise(15, 'Mempertahankan merek kecil', [
    'Pelepasan merek memberi kas bersih Rp12 miliar sekarang. Jika dipertahankan, merek memberi kas bersih Rp3 miliar per tahun selama empat tahun tanpa nilai sisa.',
    'Jika dijual, biaya distribusi merek lain naik Rp500 juta per tahun selama empat tahun. Abaikan diskonto.',
  ], 'Bandingkan kedua opsi dan tentukan harga jual bersih minimum agar penjualan setara.',
  'Jelaskan kapan menjual merek tetap masuk akal.',
  'Mempertahankan memberi Rp12 miliar. Menjual menghasilkan Rp12 miliar dikurangi Rp2 miliar biaya distribusi tambahan sehingga tersisa Rp10 miliar. Harga setara Rp14 miliar. Penjualan pada harga semula baru unggul bila pengalihan sumber daya menghasilkan tambahan bersih lebih dari Rp2 miliar. Uji besarnya kenaikan biaya lewat penawaran distributor dengan volume lebih rendah.'),
  exercise(15, 'Mengurangi pengulangan uji inovasi', [
    'Dari 40 proyek mitra, 25 mengulang pengujian dengan biaya Rp80 juta per proyek.',
    'Standar bukti bersama memerlukan Rp600 juta dan menyisakan 10 proyek yang perlu diuji ulang.',
  ], 'Hitung penghematan bersih dan jumlah minimum pengulangan yang perlu dihindari agar biaya standar tertutup.',
  'Bagaimana menjaga mutu ketika jumlah uji ulang berkurang?',
  'Pengujian awal menelan Rp2 miliar. Biaya baru Rp800 juta ditambah Rp600 juta atau Rp1,4 miliar. Penghematan Rp600 juta. Ambang Rp600 juta ÷ Rp80 juta = 7,5 sehingga minimal delapan pengulangan harus dihindari. Tetapkan kriteria bukti dan uji ulang proyek yang belum memenuhinya. Audit sampel proyek yang diloloskan untuk memeriksa kesetaraan mutu.'),
];
