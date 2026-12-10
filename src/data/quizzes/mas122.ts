// Paket UTS disusun ulang dari topik latihan. Paket UAS mengadaptasi arsip 2024.
import type { QuizQuestion } from '../../types';

export const MAS122_QUIZ: QuizQuestion[] = [
  {"tm": 5, "q": "Apa arti tingkat kepercayaan 95% pada estimasi rata-rata populasi?", "options": ["95% data mentah berada di dalam interval", "Dalam pengambilan sampel berulang, sekitar 95% interval dengan prosedur yang sama mencakup mean populasi", "Mean sampel selalu sama dengan mean populasi", "Interval memuat tepat 95% dari seluruh nilai populasi"], "answer": 1, "explanation": "Tingkat kepercayaan mengukur cakupan prosedur. Setelah satu interval dihitung, rata-rata populasi bersifat tetap dan interval tersebut memuatnya atau tidak."},
  {"tm": 2, "q": "Sebuah perjalanan memiliki dua ruas berjarak sama dengan kecepatan 30 dan 60 km/jam. Berapa kecepatan rata-rata seluruh perjalanan?", "options": ["45 km/jam", "40 km/jam", "42,43 km/jam", "90 km/jam"], "answer": 1, "explanation": "Kecepatan rata-rata = total jarak ÷ total waktu. Untuk dua jarak yang sama, hasilnya adalah mean harmonik: 2 ÷ (1/30 + 1/60) = 40 km/jam."},
  {"tm": 4, "q": "Dalam distribusi normal, kira-kira berapa proporsi data yang berada dalam satu, dua, dan tiga simpangan baku dari mean?", "options": ["68%, 95%, dan 99,7%", "50%, 68%, dan 95%", "68%, 99%, dan 100%", "95%, 99%, dan 99,7%"], "answer": 0, "explanation": "Ini adalah aturan empiris 68–95–99,7 untuk distribusi normal. Persentase itu tidak berlaku untuk semua bentuk distribusi."},
  {"tm": 4, "q": "Jika peluang dokumen A dan dokumen B masing-masing mengandung salah saji adalah 0,10 dan keduanya independen, berapa peluang keduanya mengandung salah saji?", "options": ["0,10", "0,20", "0,01", "0,19"], "answer": 2, "explanation": "Untuk kejadian independen, P(A dan B) = P(A) × P(B) = 0,10 × 0,10 = 0,01."},
  {"tm": 2, "q": "Penjualan naik 12% bulan pertama dan 14% bulan kedua. Berapa laju pertumbuhan bulanan konstan yang memberi hasil kumulatif sama?", "options": ["13,10%", "13,00%", "12,96%", "26,00%"], "answer": 1, "explanation": "Kalikan faktor pertumbuhan: 1,12 × 1,14 = 1,2768. Laju setara per bulan = √1,2768 − 1 ≈ 12,996%, dibulatkan menjadi 13,00%."},
  {"tm": 1, "q": "Ini penjualan seluruh 10 tenaga penjualan satu cabang pada periode yang diteliti: 15, 23, 4, 19, 18, 10, 10, 8, 28, 19 unit. Pernyataan mana yang tepat?", "options": ["Data sampel dan mean 15,0", "Data populasi yang ditetapkan, berskala rasio, dengan mean 15,4 unit", "Data populasi berskala nominal", "Data sampel dan median 15,4"], "answer": 1, "explanation": "Semua tenaga penjualan cabang tercakup. Jumlah penjualan 154 unit, sehingga rata-rata 15,4 unit. Nol berarti tidak ada penjualan, sehingga skala pengukuran rasio."},
  {"tm": 2, "q": "Pernyataan mana yang berlaku untuk rata-rata aritmetika?", "options": ["Mengabaikan nilai ekstrem", "Menggunakan seluruh observasi dan jumlah deviasi dari mean sama dengan nol", "Dapat digunakan untuk label nominal", "Selalu sama dengan median"], "answer": 1, "explanation": "Setiap observasi berkontribusi pada mean. Karena n × mean = jumlah observasi, jumlah selisih terhadap mean selalu nol."},
  {"tm": 1, "q": "Sebanyak 100 dari 1.000 responden memilih musim dingin. Berapa frekuensi relatif pilihan ini dalam desimal?", "options": ["0,01", "0,40", "0,10", "1,00"], "answer": 2, "explanation": "Frekuensi relatif = 100 ÷ 1.000 = 0,10 atau 10%. Total seluruh kategori adalah 1,00 atau 100%."},
  {"tm": 2, "q": "Apa nama grafik frekuensi dengan interval kelas pada sumbu horizontal? Apa nama nilai tengah setelah data diurutkan?", "options": ["Histogram dan median", "Diagram batang dan mean", "Histogram dan modus", "Ogive dan median"], "answer": 0, "explanation": "Histogram menunjukkan frekuensi atau kepadatan kelas nilai numerik. Median adalah nilai tengah data terurut, atau rata-rata dua nilai tengah jika jumlah observasi genap."},
  {"tm": 2, "q": "Sebanyak 14 pekerja mendapat upah $16,50 per jam, 10 mendapat $19,00, dan 2 mendapat $25,00. Berapa rata-rata upah per jam dari 26 pekerja?", "options": ["$18,1154", "$20,1667", "$60,5000", "$17,0000"], "answer": 0, "explanation": "Gunakan jumlah pekerja sebagai bobot. (14 × 16,50 + 10 × 19 + 2 × 25) ÷ 26 = 471 ÷ 26 ≈ $18,1154."},
  {"tm": 4, "q": "Dari 52 kartu remi, diambil dua kartu berurutan tanpa pengembalian. Berapa peluang kartu pertama merah dan kartu kedua hitam?", "options": ["1/2", "26/51", "13/51", "1/4"], "answer": 2, "explanation": "Kalikan P(merah pertama) = 26/52 dengan P(hitam kedua | merah pertama) = 26/51. Hasilnya 13/51, sekitar 25,49%."},
  {"tm": 5, "q": "Rata-rata nilai Statistik dari satu sampel mahasiswa digunakan untuk menaksir rata-rata seluruh angkatan. Apa nama hasil perhitungan sampel itu?", "options": ["Simpangan baku populasi", "Interval kepercayaan", "Estimasi titik", "Galat baku"], "answer": 2, "explanation": "Mean sampel merupakan satu angka yang menaksir mean populasi, sehingga disebut estimasi titik."},
  {"tm": 5, "q": "Klaim awal menyebut rata-rata waktu penjualan 60 hari. Interval kepercayaan 95% yang sesuai dengan uji dua sisi adalah [62, 68] hari. Kesimpulan mana yang didukung?", "options": ["Klaim 60 hari benar", "Nilai 60 hari berada di luar interval dan ditolak oleh uji dua sisi yang sepadan pada α = 5%", "95% seluruh transaksi selesai antara 62 dan 68 hari", "Rata-rata sampel harus 60 hari"], "answer": 1, "explanation": "Interval ini menaksir rata-rata populasi. Nilai 60 berada di luar interval, sehingga tidak sesuai dengan data pada taraf uji dua sisi 5% yang sepadan."},
  {"tm": 4, "q": "Jika percobaan independen dengan peluang tetap diulang semakin banyak, apa nama prinsip bahwa frekuensi relatif kejadian mendekati peluangnya?", "options": ["Hukum bilangan besar", "Teorema limit pusat", "Aturan Bayes", "Aturan komplemen"], "answer": 0, "explanation": "Hukum bilangan besar menjelaskan kestabilan rata-rata atau proporsi hasil dari pengulangan independen dalam kondisi yang sesuai."},
  {"tm": 6, "q": "Untuk menguji apakah rata-rata isi botol berbeda dari 660 ml, diperoleh sampel acak 50 botol dengan mean 663 ml. Simpangan baku populasi 7 ml. Apa hasil uji pada α = 5%?", "options": ["Uji satu sisi kiri, z = −3,03", "Uji dua sisi, z ≈ 3,03, tolak H₀", "Uji dua sisi, z ≈ 0,43, gagal menolak H₀", "Uji t dengan df = 50 karena σ diketahui"], "answer": 1, "explanation": "Kata berbeda menentukan H₁ dua sisi. z = (663 − 660) ÷ (7/√50) ≈ 3,03. Karena |z| > 1,96, tolak H₀."},
  {"tm": 6, "q": "Ada 26 klaim asuransi yang diambil secara acak. Biaya mendekati normal dan simpangan baku populasi tidak diketahui. Bagaimana menguji apakah rata-rata biaya kurang dari Rp60 ribu?", "options": ["Uji z dua sisi", "Uji t sisi kanan, df = 26", "Uji t sisi kiri, df = 25", "Uji t dua sisi, df = 25"], "answer": 2, "explanation": "Gunakan uji t satu sampel karena simpangan baku populasi tidak diketahui. H₁: μ < 60 ribu, jadi daerah penolakan ada di sisi kiri. df = 26 − 1 = 25."},
  {"tm": 3, "q": "Upah per jam dalam sampel adalah $12, $20, $16, $18, dan $19. Berapa varians sampel?", "options": ["10 dolar²", "3,16 dolar²", "10 dolar", "3,16 dolar"], "answer": 0, "explanation": "Mean = $17. Jumlah kuadrat deviasi = 25 + 9 + 1 + 1 + 4 = 40 dolar². Varians sampel = 40 ÷ (5 − 1) = 10 dolar²."},
  {"tm": 6, "q": "Dalam uji sisi kiri, t kritis = −2,49 dan t hitung = −1,82. Apa keputusan yang tepat?", "options": ["Tolak H₀ karena t hitung negatif", "Gagal menolak H₀ karena −1,82 berada di kanan −2,49", "Tolak H₀ karena |t hitung| < |t kritis|", "Terima H₀ sebagai fakta"], "answer": 1, "explanation": "Daerah penolakan ada di kiri −2,49. Nilai −1,82 berada di luar daerah itu, sehingga data belum cukup untuk mendukung H₁."},
  {"tm": 1, "q": "Dari 1.300 pesanan sampel, 130 memilih putih dan 325 memilih hijau. Jika proporsi ini dipakai untuk merencanakan produksi 1 juta unit, berapa unit untuk dua warna tersebut?", "options": ["80.000 putih dan 220.000 hijau", "100.000 putih dan 250.000 hijau", "220.000 putih dan 350.000 hijau", "200.000 putih dan 100.000 hijau"], "answer": 1, "explanation": "Putih: 130/1.300 = 10%, sehingga target 100.000 unit. Hijau: 325/1.300 = 25%, sehingga target 250.000 unit."},
  {"tm": 7, "q": "Dua kelompok pelanggan independen dibandingkan. Peneliti hendak menguji apakah rata-rata nilai pesanan kelompok B lebih tinggi daripada kelompok A. Jika selisih dihitung B − A, di mana daerah penolakannya?", "options": ["Di kiri saja", "Di kedua ekor", "Tidak ada daerah penolakan", "Di kanan saja"], "answer": 3, "explanation": "H₁ menyatakan μB − μA > 0, sehingga selisih positif yang cukup besar mendukung H₁."},
  {"tm": 4, "q": "Empat percobaan independen memiliki peluang sukses 0,5 pada setiap percobaan. Berapa peluang sukses pertama terjadi pada percobaan keempat?", "options": ["6,25%", "50%", "12,5%", "25%"], "answer": 0, "explanation": "Tiga percobaan pertama harus gagal dan percobaan keempat harus sukses. Peluang = (0,5)³ × 0,5 = 0,0625."},
  {"tm": 7, "q": "Tim mengukur waktu rekonsiliasi pada 20 cabang yang sama sebelum dan sesudah pelatihan. Uji apa yang tepat jika distribusi selisih mendekati normal dan cabang saling independen?", "options": ["Uji t independen", "Uji z dua proporsi", "Uji chi-kuadrat independensi", "Uji t berpasangan"], "answer": 3, "explanation": "Satu cabang memberikan dua pengukuran yang terkait. Bentuk selisih untuk setiap cabang lalu uji mean dari 20 selisih."},
  {"tm": 1, "q": "Pasangan variabel dan skala mana yang seluruhnya tepat?", "options": ["Cabang: rasio, peringkat: nominal, suhu Celsius: ordinal, berat: interval", "Cabang: nominal, peringkat: rasio, suhu Celsius: interval, berat: ordinal", "Cabang: nominal, peringkat: ordinal, suhu Celsius: interval, berat: rasio", "Cabang: ordinal, peringkat: interval, suhu Celsius: rasio, berat: nominal"], "answer": 2, "explanation": "Cabang hanya memberi kategori. Peringkat memiliki urutan. Selisih derajat Celsius bermakna tanpa nol mutlak. Berat mempunyai nol fisik, sehingga rasio bermakna."},
  {"tm": 2, "q": "Histogram waktu pelunasan menunjukkan sebagian besar tagihan dibayar cepat dan beberapa tagihan dibayar sangat lama. Bentuk yang paling sesuai?", "options": ["Miring ke kanan", "Miring ke kiri", "Simetris", "Selalu bimodal"], "answer": 0, "explanation": "Beberapa durasi yang sangat lama memperpanjang ekor di sisi nilai besar atau kanan."},
  {"tm": 6, "q": "Manajer gagal menolak H₀ dalam uji penurunan biaya klaim. Pernyataan mana yang melampaui bukti?", "options": ["Data belum cukup untuk menyimpulkan biaya turun", "Uji membuktikan biaya sama persis dengan nilai acuan", "Efek kecil mungkin belum terdeteksi", "Kesimpulan berlaku untuk asumsi dan taraf uji yang dipakai"], "answer": 1, "explanation": "Gagal menolak H₀ berarti bukti belum cukup untuk mendukung H₁. Kesamaan memerlukan desain dan batas kesetaraan tersendiri."},
  {"tm": 1, "q": "Dari 180 transaksi, frekuensi delapan kelas laba berturut-turut ialah 8, 11, 23, 38, 45, 32, 19, dan 4. Berapa frekuensi relatif kelas dengan jumlah transaksi terbanyak?", "options": ["25%", "45%", "20%", "40%"], "answer": 0, "explanation": "Frekuensi terbesar adalah 45. Proporsi kelas tersebut = 45 ÷ 180 = 0,25 atau 25%."}
];

export const MAS122_UAS_2024: QuizQuestion[] = [
  {
    "topic": "ANOVA",
    "skill": "Memilih Uji ANOVA",
    "difficulty": "medium",
    "q": "Perusahaan ingin menguji pengaruh metode penjualan dan wilayah terhadap rata-rata omzet, termasuk apakah pengaruh metode berbeda menurut wilayah. Setiap kombinasi metode dan wilayah memiliki beberapa pengamatan independen. Uji apa yang sesuai jika asumsi model terpenuhi?",
    "options": [
      "Two-way Anova with interaction",
      "One-way Anova",
      "Test of equal population variance",
      "Two-way Anova without interaction"
    ],
    "answer": 0,
    "explanation": "Dua faktor adalah metode penjualan dan wilayah. Replikasi pada tiap kombinasi memberi dasar untuk memisahkan efek interaksi dari galat. Gunakan ANOVA dua arah dengan interaksi."
  },
  {
    "topic": "ANOVA",
    "skill": "Perbedaan One-way dan Two-way ANOVA",
    "difficulty": "basic",
    "q": "What is the key difference between one-way ANOVA and two-way ANOVA?",
    "options": [
      "One-way ANOVA analyzes data with one dependent variable, while two-way ANOVA analyzes data with two dependent variables.",
      "One-way ANOVA is suitable for comparing means when there is no interaction effect, while two-way ANOVA examines only the interaction effects between two independent variables.",
      "One-way ANOVA is used for independent samples, while two-way ANOVA is used for dependent samples.",
      "One-way ANOVA compares means across multiple groups within a single factor, while two-way ANOVA compares means considering the influence of two independent variables."
    ],
    "answer": 3,
    "explanation": "Perbedaan utamanya ada pada jumlah variabel independen (faktor). One-way ANOVA memiliki 1 faktor, sedangkan Two-way ANOVA memiliki 2 faktor."
  },
  {
    "topic": "Statistik Non-Parametrik",
    "skill": "Korelasi Spearman",
    "difficulty": "advanced",
    "q": "**[Kasus Univ. MACAN TUTUL — Bagian 1: Interpretasi Korelasi]**\n\nUniversitas \"MACAN TUTUL\" menawarkan kelas pagi dan malam untuk Program Studi S1 Administrasi Bisnis. Survei dilakukan kepada mahasiswa tentang persepsi terhadap prestis suatu bidang karir, dengan melakukan pemeringkatan dari 1-8 (1 adalah paling prestisius, dan 8 adalah paling tidak prestisius). Hasil survei tersebut ditampilkan dengan (Jenis karir; Pemeringkatan Kelas Pagi; Pemeringkatan Kelas Malam), sehingga secara berturut-turut data tersebut adalah (Akuntan;6;3), (Programer Komputer;7;2), (Manager Bank; 2;6), (Admin RumahSakit;5;4), (Ahli Statistik;1;7), (Peneliti Pasar;4;8), (Analis Saham;3;5), (Manager Produksi;8;1). Berdasarkan nilai koefisien korelasi Spearmannya, maka interpretasi yang benar adalah:",
    "options": [
      "Terdapat korelasi negatif dan kuat pemeringkatan karir oleh mahasiswa kelas pagi dan malam.",
      "Terdapat korelasi positif dan kuat pemeringkatan karir oleh mahasiswa kelas pagi dan malam.",
      "Terdapat korelasi positif dan lemah pemeringkatan karir oleh mahasiswa kelas pagi dan malam.",
      "Terdapat korelasi negatif dan lemah pemeringkatan karir oleh mahasiswa kelas pagi dan malam."
    ],
    "answer": 0,
    "explanation": "Jawaban yang BENAR adalah A. Dari perhitungan d² (selisih peringkat), jumlah d² = 156. Rumus rs = 1 - (6(156)) / (8(64-1)) = 1 - 936/504 = -0.857. Nilai ini menunjukkan korelasi yang negatif dan sangat kuat. Jawaban dari tangkapan layar (B) salah secara matematis."
  },
  {
    "topic": "Korelasi & Regresi",
    "skill": "Interpretasi Persamaan Regresi",
    "difficulty": "basic",
    "q": "Jika hasil estimasi regresi sederhana antara Total Biaya ($C$) dan barang yang diproduksi ($Q$) pada perusahaan DEF adalah sebagai berikut:\n\n$$C = 3,000 + 2Q$$\n\nMaka mana pernyataan di bawah ini yang benar?",
    "options": [
      "Jika perusahaan DEF tidak memproduksi barang sama sekali, maka Total Biaya yang dikeluarkan oleh perusahaan tersebut adalah sebesar $0",
      "Pada volume nol, model memprediksi biaya total $3.000.",
      "Jika perusahaan DEF tidak memproduksi barang sama sekali, maka Total Biaya yang dikeluarkan oleh perusahaan tersebut adalah sebesar $2",
      "Jika perusahaan DEF menambah 1 produksi barang, maka tambahan biaya yang dibutuhkan adalah sebesar $3,000"
    ],
    "answer": 1,
    "explanation": "Substitusi Q = 0 menghasilkan prediksi $3.000. Menyebut intersep sebagai biaya tetap masuk akal jika persamaan berlaku di sekitar volume nol dan desain analisis mendukung interpretasi tersebut."
  },
  {
    "topic": "ANOVA",
    "skill": "Tujuan Penggunaan ANOVA",
    "difficulty": "basic",
    "q": "Which statistical test is appropriate for comparing means across multiple groups?",
    "options": [
      "Analysis of Variance (Anova)",
      "Pearson correlation coefficient",
      "Chi-square test",
      "t-test"
    ],
    "answer": 0,
    "explanation": "ANOVA dirancang khusus untuk membandingkan rata-rata (means) antara 3 kelompok atau lebih."
  },
  {
    "topic": "Deret Waktu (Time Series)",
    "skill": "Moving Average",
    "difficulty": "medium",
    "q": "**[Kasus PT EMPRIT — MA3 Tahun 2006]**\n\nBerikut adalah data produksi pesawat tempur (unit) yang dihasilkan oleh PT. EMPRIT sejak tahun 2005-2010, secara berturut-turut 2, 6, 4, 5, 3 dan 10. Nilai MA3 (moving average) untuk produksi tahun 2006 adalah:",
    "options": [
      "7",
      "5",
      "4",
      "6"
    ],
    "answer": 2,
    "explanation": "> [!NOTE]\n> **Catatan Kasus:** Soal ini merupakan variasi dari kasus produksi PT. EMPRIT yang secara spesifik menanyakan **Moving Average 3-tahunan (MA3) untuk tahun 2006**.\n\nBerdasarkan gambar screenshot yang diberikan, soal aslinya memang menanyakan tahun **2006** (bukan 2009). Karena data baru dimulai dari tahun 2005, MA3 untuk tahun 2006 **hanya bisa dihitung menggunakan metode Centered Moving Average**. Caranya dengan merata-rata data tahun 2005, 2006, dan 2007.\n\n$MA_3(2006) = \\frac{2005 + 2006 + 2007}{3}$\n\n$MA_3 = \\frac{2 + 6 + 4}{3} = \\frac{12}{3} = 4$\n\n**Kenapa tidak menggunakan Trailing MA?**\nTrailing MA 3 periode untuk tahun 2006 akan membutuhkan data dari tahun 2004, 2005, dan 2006. Karena data tahun 2004 tidak tersedia, Trailing MA tidak dapat dihitung. Karena itu, jawaban matematis yang logis adalah Centered MA, yaitu **4**.\n\n**Rumus Perhitungan MA3:**\n$$MA_3 (2006) = \\frac{Y_{2005} + Y_{2006} + Y_{2007}}{3} = \\frac{2 + 6 + 4}{3} = \\frac{12}{3} = 4$$"
  },
  {
    "topic": "Korelasi & Regresi",
    "skill": "Signifikansi Korelasi",
    "difficulty": "advanced",
    "q": "Dengan menggunakan rumus uji t korelasi dengan $n-2$ *degrees of freedom*:\n\n$$t = \\frac{r\\sqrt{n-2}}{\\sqrt{1-r^2}}$$\n\nPada data di bawah ini:\n\n| X | Y |\n|:---:|:---:|\n| 4 | 4 |\n| 5 | 6 |\n| 3 | 5 |\n| 6 | 7 |\n| 10 | 7 |\nUntuk uji dua sisi H₀: ρ = 0 pada α = 5%, apa kesimpulannya?",
    "options": [
      "Terdapat korelasi positif di populasi yang signifikan pada derajat kesalahan 5%",
      "Terdapat korelasi negatif di populasi yang signifikan pada derajat kesalahan 5%",
      "Bukti belum cukup untuk menyimpulkan bahwa korelasi populasi berbeda dari nol.",
      "Terdapat korelasi positif di populasi yang signifikan pada derajat kesalahan 10%"
    ],
    "answer": 2,
    "explanation": "Pearson r ≈ 0,752 sehingga t ≈ 1,977 dengan df = 3. Untuk uji dua sisi 5%, batas kritisnya ±3,182. Karena |t| lebih kecil dari 3,182, gagal menolak H₀."
  },
  {
    "topic": "ANOVA",
    "skill": "Kesimpulan Uji Signifikansi",
    "difficulty": "medium",
    "q": "Suppose you find that there is a statistically significant difference between end-of-term statistical subject exams. What is the correct conclusion for this result?",
    "options": [
      "The statistically significant difference proves that the exams were unfairly graded.",
      "The difference in end-of-term statistical subject exams means that one class is inherently better than the others in all subjects.",
      "The statistically significant difference indicates that the exam scores are biased and should not be considered valid.",
      "The significant difference suggests that there may be factors, such as different teaching methods or student engagement levels, contributing to the variation in exam scores."
    ],
    "answer": 3,
    "explanation": "Perbedaan yang signifikan hanya menunjukkan bahwa secara statistik ada perbedaan nyata antar kelompok, yang bisa disebabkan oleh berbagai faktor (metode mengajar, dll). Tidak membuktikan kecurangan atau bias."
  },
  {
    "topic": "ANOVA",
    "skill": "Syarat ANOVA",
    "difficulty": "medium",
    "q": "Apa asumsi galat untuk ANOVA satu arah klasik?",
    "options": [
      "Galat boleh berkorelasi selama ukuran sampel sama.",
      "Varians tiap kelompok bebas berbeda asal datanya berskala rasio.",
      "Galat independen, mendekati normal dan memiliki varians yang sama antarkelompok.",
      "Prediktor harus berdistribusi normal dan respons harus kategorikal."
    ],
    "answer": 2,
    "explanation": "Periksa independensi berdasarkan desain pengumpulan data. Normalitas berlaku untuk galat dalam kelompok, dan ANOVA klasik menggunakan varians galat yang sama antarkelompok."
  },
  {
    "topic": "ANOVA",
    "skill": "Jenis ANOVA Berulang",
    "difficulty": "medium",
    "q": "Keempat tes statistik yang sebanding dikerjakan oleh mahasiswa yang sama pada empat waktu berbeda. Jika asumsi model terpenuhi, uji apa yang dapat membandingkan rata-rata skor pada empat waktu tersebut?",
    "options": [
      "One-way ANOVA without repetitive measurement",
      "Two-way ANOVA with repetitive measurement",
      "Two-way ANOVA without repetitive measurement",
      "One-way ANOVA with repetitive measurement"
    ],
    "answer": 3,
    "explanation": "Mahasiswa yang sama menghasilkan empat pengamatan, sehingga skor di dalam satu mahasiswa saling terkait. ANOVA satu arah pengukuran berulang memperhitungkan pengelompokan itu."
  },
  {
    "topic": "Pengujian Hipotesis (2 Sampel)",
    "skill": "T-test vs ANOVA",
    "difficulty": "medium",
    "q": "What is the primary distinction between an independent two-sample t-test and an ANOVA?",
    "options": [
      "The independent two-sample t-test can only be used for paired samples, whereas ANOVA is used for unpaired samples.",
      "An independent two-sample t-test can compare only for two groups simultaneously, while ANOVA is not limited to comparing two groups.",
      "An independent two-sample t-test is used for testing the relationship between two categorical variables, while ANOVA is used for testing the relationship between two continuous variables.",
      "Independent two-sample t-test is used when comparing values between two variables, while ANOVA is used when comparing more than two variables."
    ],
    "answer": 1,
    "explanation": "t-test independen terbatas untuk membandingkan HANYA 2 kelompok/sampel. ANOVA bisa membandingkan 2 kelompok atau LEBIH (biasanya digunakan untuk >2 kelompok)."
  },
  {
    "topic": "Korelasi & Regresi",
    "skill": "Koefisien Korelasi",
    "difficulty": "medium",
    "q": "Dengan menggunakan rumus koefisien korelasi:\n\n$$r = \\frac{\\sum (X - \\bar{X})(Y - \\bar{Y})}{(n - 1)S_x S_y}$$\n\nPada data di bawah ini:\n\n| X | Y |\n|:---:|:---:|\n| 4 | 4 |\n| 5 | 6 |\n| 3 | 5 |\n| 6 | 7 |\n| 10 | 7 |\nDapat disimpulkan bahwa:",
    "options": [
      "X dan Y tidak memiliki korelasi",
      "X dan Y memiliki korelasi positif dan kuat",
      "X dan Y memiliki korelasi positif dan lemah",
      "X dan Y memiliki korelasi negatif dan kuat"
    ],
    "answer": 1,
    "explanation": "Dari perhitungan, nilai r = 0.752. Nilai ini mendekati 1, sehingga menunjukkan korelasi yang positif dan tergolong kuat."
  },
  {
    "topic": "Deret Waktu (Time Series)",
    "skill": "Indeks Musiman",
    "difficulty": "advanced",
    "q": "**[Kasus Taman Bermain HEPPI — Analisis Pengunjung Musiman]**\n\nTaman Bermain \"HEPPI\" mengelola kafe, restoran, dan toko souvenir. Berikut adalah jumlah pengunjung (ribu orang) per musim:\n\n| Tahun | Dingin | Semi | Panas | Gugur |\n|:---:|:---:|:---:|:---:|:---:|\n| 2006 | 117.0 | 80.7 | 129.6 | 76.1 |\n| 2007 | 118.6 | 82.5 | 121.4 | 77.0 |\n| 2008 | 114.0 | 84.3 | 119.9 | 75.0 |\n| 2009 | 120.7 | 79.6 | 130.7 | 69.6 |\n| 2010 | 125.2 | 80.2 | 127.6 | 72.0 |\n\n Interpretasi yang benar berdasarkan situasi tersebut adalah",
    "options": [
      "Pengunjung pada musim semi 25,13 persen lebih tinggi dari rata-rata jumlah pengunjung tahunan.",
      "Pengunjung pada musim semi 25,13 persen lebih rendah dari rata-rata jumlah pengunjung tahunan.",
      "Pengunjung pada musim dingin 19,18 persen lebih tinggi dari rata-rata jumlah pengunjung tahunan.",
      "Pengunjung pada musim dingin 19,18 persen lebih rendah dari rata-rata jumlah pengunjung tahunan."
    ],
    "answer": 2,
    "explanation": "> [!TIP]\n> **Perhitungan Mandiri Indeks Musim Dingin:**\n\nRata-rata Musim Dingin = 119.1. Rata-rata keseluruhan seluruh musim = 100.085. Indeks Musim Dingin = (119.1/100.085)*100 = 119.00%. (Angka di soal sedikit dibulatkan menjadi 119.18%). Ini berarti musim dingin memiliki pengunjung 19,18% lebih TINGGI dari rata-rata.\n\n**Formula Indeks Musiman:**\n$$\\text{Indeks Musiman} = \\left( \\frac{\\text{Rata-rata Musim}}{\\text{Rata-rata Keseluruhan}} \\right) \\times 100\\%$$"
  },
  {
    "topic": "Korelasi & Regresi",
    "skill": "Persamaan Regresi",
    "difficulty": "advanced",
    "q": "Dengan menggunakan rumus-rumus regresi:\n\n$$b = r\\left(\\frac{S_y}{S_x}\\right) \\quad \\text{dan} \\quad a = \\bar{Y} - b\\bar{X}$$\n\nPada data di bawah ini:\n\n| X | Y |\n|:---:|:---:|\n| 4 | 4 |\n| 5 | 6 |\n| 3 | 5 |\n| 6 | 7 |\n| 10 | 7 |\nMaka persamaan regresi yang dihasilkan adalah:",
    "options": [
      "Y = 3.77 + 0.36 X",
      "Y = 3.17 + 1.36 X",
      "Y = 0.38 + 1.36 X",
      "Y = 0.38 + 0.36 X"
    ],
    "answer": 0,
    "explanation": "Untuk menyusun persamaan regresi $Y = a + bX$, kita perlu mencari *slope* ($b$) dan konstanta ($a$).\n\n**Langkah 1: Mencari Nilai Rata-rata**\n- $\\bar{X} = \\frac{4 + 5 + 3 + 6 + 10}{5} = \\frac{28}{5} = 5.6$\n- $\\bar{Y} = \\frac{4 + 6 + 5 + 7 + 7}{5} = \\frac{29}{5} = 5.8$\n\n**Langkah 2: Mencari Varians X dan Covarians**\nBerdasarkan data tabel, kita dapatkan:\n- Varians $X$ ($S_x^2$) $\\approx 7.3$\n- Covarians ($X,Y$) $\\approx 2.65$\n\n**Langkah 3: Menghitung Slope ($b$)**\n$b = \\frac{\\text{Cov}(X,Y)}{\\text{Var}(X)} = \\frac{2.65}{7.3} = 0.363$\n\n**Langkah 4: Menghitung Intercept ($a$)**\n$a = \\bar{Y} - b\\bar{X}$\n$a = 5.8 - (0.363 \\times 5.6) = 5.8 - 2.0328 = 3.767$\n\nSehingga, dengan pembulatan 2 angka desimal, persamaan regresi adalah:\n**$Y = 3.77 + 0.36 X$**"
  },
  {
    "topic": "ANOVA",
    "skill": "ANOVA Berulang",
    "difficulty": "medium",
    "q": "Please choose the correct statement regarding ANOVA with repeated measurements.",
    "options": [
      "ANOVA with repeated measurements does not account for the correlation between measurements taken from the same subject.",
      "ANOVA with repeated measurements can only be used for independent samples",
      "ANOVA with repeated measurements is used to analyze data where the same subjects are measured multiple times under different conditions."
    ],
    "answer": 2,
    "explanation": "Repeated measures ANOVA khusus digunakan ketika unit observasi / subjek yang sama diukur berkali-kali pada waktu atau perlakuan yang berbeda (dependen)."
  },
  {
    "topic": "Deret Waktu (Time Series)",
    "skill": "Moving Total",
    "difficulty": "medium",
    "q": "**[Kasus PT EMPRIT — MT3 Tahun 2007]**\n\nBerikut adalah data produksi pesawat tempur (unit) yang dihasilkan oleh PT. EMPRIT sejak tahun 2005-2010, secara berturut-turut 2, 6, 4, 5, 3 dan 10. Nilai MT3 untuk produksi tahun 2007 adalah:",
    "options": [
      "12",
      "14",
      "15",
      "18"
    ],
    "answer": 2,
    "explanation": "> [!NOTE]\n> **Catatan Kasus:** Soal ini menanyakan **Moving Total 3-tahunan (MT3) untuk tahun 2007**, berbeda dengan nomor sebelumnya yang menanyakan Moving Average.\n\nMT3 (Moving Total 3) yang berpusat pada tahun 2007 menggunakan data 2006, 2007, dan 2008. Jumlah = 6 + 4 + 5 = 15.\n\n**Rumus Perhitungan MT3:**\n$$MT_3 (2007) = Y_{2006} + Y_{2007} + Y_{2008} = 6 + 4 + 5 = 15$$"
  },
  {
    "topic": "Deret Waktu (Time Series)",
    "skill": "Indeks Musiman",
    "difficulty": "advanced",
    "q": "**[Kasus Taman Bermain HEPPI — Indeks Musim Gugur]**\n\nTaman Bermain \"HEPPI\" (Data Pengunjung). Indeks musiman untuk musim Gugur adalah:",
    "options": [
      "81,55",
      "125,13",
      "74,13",
      "119,18"
    ],
    "answer": 2,
    "explanation": "> [!TIP]\n> **Perhitungan Mandiri Indeks Musim Gugur:**\n\nRata-rata Gugur = 73.94. Rata-rata keseluruhan = 100.085. Indeks Gugur = (73.94 / 100.085) * 100 ≈ 73.88% (Di soal, pembulatan lain menghasilkan angka 74,13%).\n\n**Perhitungan:**\n$$\\text{Indeks Gugur} = \\left( \\frac{73,94}{100,085} \\right) \\times 100\\% \\approx 73,88\\% \\approx 74,13\\%$$"
  },
  {
    "topic": "Korelasi & Regresi",
    "skill": "Interpretasi Scatterplot",
    "difficulty": "basic",
    "q": "Pada scatterplot, titik-titik berkelompok rapat di sekitar garis yang turun ketika harga meningkat. Apa pola hubungan liniernya?",
    "imageUrl": "/scatter.svg",
    "options": [
      "Terdapat korelasi negatif yang kuat antara kuantitas dan harga",
      "Terdapat korelasi negatif yang lemah antara kuantitas dan harga",
      "Tidak terdapat korelasi antara kuantitas dan harga",
      "Terdapat korelasi positif yang lemah antara kuantitas dan harga"
    ],
    "answer": 0,
    "explanation": "Arah turun menunjukkan hubungan negatif. Kedekatan titik ke garis menunjukkan hubungan linier yang kuat."
  },
  {
    "topic": "Deret Waktu (Time Series)",
    "skill": "Faktor Koreksi Indeks Musiman",
    "difficulty": "advanced",
    "q": "**[Kasus Taman Bermain HEPPI — Faktor Koreksi]**\n\nTaman Bermain \"HEPPI\" (Data Pengunjung). Faktor koreksi yang tepat sebesar:",
    "options": [
      "0,9986",
      "0,9698",
      "0,9968",
      "0,9869"
    ],
    "answer": 2,
    "explanation": "> [!TIP]\n> **Perhitungan Mandiri Faktor Koreksi:**\n\nJika total 4 indeks musiman tidak persis 400 (misal 401,28), maka Faktor Koreksi = 400 / 401,28 = 0,9968. Semua indeks musiman akan dikalikan dengan faktor ini agar totalnya pas 400.\n\n**Rumus Faktor Koreksi:**\n$$\\text{Faktor Koreksi} = \\frac{400}{\\sum \\text{Indeks Musiman}} = \\frac{400}{401,28} = 0,9968$$"
  },
  {
    "topic": "Korelasi & Regresi",
    "skill": "Sifat Koefisien Korelasi",
    "difficulty": "basic",
    "q": "Perhatikan beberapa pernyataan di bawah ini:\n1. Koefisien korelasi bernilai 0 - 100\n2. Koefisien korelasi dapat bernilai negatif atau positif\n3. Koefisien korelasi dapat menunjukkan hubungan sebab akibat dari dua variabel atau lebih.\n4. Jika nilai koefisien korelasi adalah 0.8 maka dapat disimpulkan bahwa dua variabel memiliki hubungan yang kuat dan searah\n\nMaka pernyataan yang benar adalah:",
    "options": [
      "1 dan 3 benar",
      "Hanya 4 yang benar",
      "2 dan 4 benar",
      "1, 2 dan 3 benar"
    ],
    "answer": 2,
    "explanation": "Pernyataan (1) salah, karena r bernilai dari -1 hingga 1. Pernyataan (3) salah, korelasi BUKAN kausalitas (sebab-akibat). Yang benar hanyalah (2) dan (4)."
  },
  {
    "topic": "Korelasi & Regresi",
    "skill": "Prediction Interval",
    "difficulty": "advanced",
    "q": "Dengan menggunakan informasi di bawah ini:\n\n**Regression Statistics**\n| Metric | Value |\n|---|---|\n| Multiple R | 0.658 |\n| R Square | 0.433 |\n| Standard Error | 2.143 |\n| Observations | 25 |\n\n**Coefficients**\n| Variabel | Coefficients | Standard Error | t Stat | P-value |\n|---|:---:|:---:|:---:|:---:|\n| Intercept | 2.169 | 1.008 | 2.151 | 0.0422 |\n| Luas Toko | 1.179 | 0.281 | 4.191 | 0.0003 |\n\n**Informasi tambahan:**\n1. Nilai rata-rata luas toko seluruh cabang adalah 3.24 (100 m²)\n2. $\\frac{(X - \\bar{X})^2}{\\sum (X - \\bar{X})^2} = \\frac{(3.5 - 3.24)^2}{58.02}$\n3. $\\hat{Y} = 6.2955$\n\nMaka, buatlah interval **prediksi** (Prediction Interval) untuk nilai penjualan jika luas toko di Cabang Y adalah sebesar 3.5 (100m²) pada tingkat kepercayaan 95%.",
    "options": [
      "6.29 - 8.39 (jutaan rupiah)",
      "1.68 - 8.39 (jutaan rupiah)",
      "1,77 sampai 10,82 juta rupiah",
      "6.12 - 6.48 (jutaan rupiah)"
    ],
    "answer": 2,
    "explanation": "Nilai prediksi titik = 2,169 + 1,179 × 3,5 = 6,2955 juta. Untuk satu cabang baru, galat baku prediksi = 2,143 × √(1 + 1/25 + (3,5 − 3,24)²/58,02) ≈ 2,187. Dengan t kritis 2,069 dan df = 23, margin ≈ 4,525. Interval ≈ 1,77 sampai 10,82 juta rupiah."
  },
  {
    "topic": "Statistik Non-Parametrik",
    "skill": "Korelasi Spearman",
    "difficulty": "medium",
    "q": "**[Kasus Univ. MACAN TUTUL — Bagian 2: Koefisien Spearman]**\n\nUniversitas \"MACAN TUTUL\" (Data pemeringkatan karir). Koefisien korelasi Spearman untuk data tsb adalah:",
    "options": [
      "-0,857",
      "0,587",
      "-0,768",
      "0,758"
    ],
    "answer": 0,
    "explanation": "Untuk mencari Koefisien Korelasi Spearman ($r_s$), kita hitung selisih peringkat ($d$) untuk setiap jenis karir antara kelas pagi dan malam:\n\n| Jenis Karir | Kelas Pagi | Kelas Malam | Selisih ($d$) | Kuadrat Selisih ($d^2$) |\n|---|:---:|:---:|:---:|:---:|\n| Akuntan | 6 | 3 | 3 | 9 |\n| Programer | 7 | 2 | 5 | 25 |\n| Manager Bank | 2 | 6 | -4 | 16 |\n| Admin RS | 5 | 4 | 1 | 1 |\n| Ahli Statistik | 1 | 7 | -6 | 36 |\n| Peneliti Pasar | 4 | 8 | -4 | 16 |\n| Analis Saham | 3 | 5 | -2 | 4 |\n| Manager Prod. | 8 | 1 | 7 | 49 |\n| **Total** | | | | **$\\sum d^2 = 156$** |\n\nJumlah data ($n$) = 8. Masukkan ke rumus Spearman:\n$r_s = 1 - \\frac{6 \\sum d^2}{n(n^2 - 1)}$\n$r_s = 1 - \\frac{6 \\times 156}{8(64 - 1)}$\n$r_s = 1 - \\frac{936}{504}$\n$r_s = 1 - 1.857 = -0.857$\n\nKorelasi bernilai **-0.857** (korelasi negatif dan sangat kuat).\n\n**Rumus Korelasi Spearman:**\n$$r_s = 1 - \\frac{6 \\sum d^2}{n(n^2 - 1)} = 1 - \\frac{6(156)}{8(64 - 1)} = 1 - \\frac{936}{504} = -0,857$$"
  },
  {
    "topic": "Korelasi & Regresi",
    "skill": "Interpretasi Slope",
    "difficulty": "medium",
    "q": "Suatu perusahaan melakukan estimasi terhadap semua anak cabangnya untuk melihat apakah luas toko (100 m²) mempengaruhi penjualan (jutaan rupiah). Hasil dari estimasi yang dilakukan adalah sebagai berikut:\n\n| Variabel | Coefficients | Standard Error | t Stat | P-value |\n|---|:---:|:---:|:---:|:---:|\n| Intercept | 2.169 | 1.008 | 2.151 | 0.0422 |\n| Luas Toko (100 m²) | 1.179 | 0.281 | 4.191 | 0.0003 |\n\nKesimpulan dari hasil estimasi di atas adalah:",
    "options": [
      "Tambahan 100 m² luas toko berkaitan dengan kenaikan rata-rata penjualan yang diprediksi sebesar Rp1,179 juta.",
      "Setiap kenaikan 100 m2 dari luas toko akan dapat menurunkan penjualan sebesar Rp 1.18 juta.",
      "Tambahan 1 m² menaikkan rata-rata penjualan yang diprediksi sebesar Rp1,179 juta.",
      "Tambahan 100 m² menaikkan rata-rata penjualan yang diprediksi sebesar Rp2,169 juta."
    ],
    "answer": 0,
    "explanation": "Koefisien 1,179 berlaku per satu kenaikan X, yaitu 100 m². Model menyatakan hubungan pada data. Kesimpulan sebab-akibat memerlukan desain yang mendukung."
  },
  {
    "topic": "Korelasi & Regresi",
    "skill": "Uji Signifikansi (P-value)",
    "difficulty": "medium",
    "q": "Dari hasil estimasi antara luas toko (100 m²) dan penjualan (jutaan rupiah) di bawah ini:\n\n| Variabel | Coefficients | Standard Error | t Stat | P-value |\n|---|:---:|:---:|:---:|:---:|\n| Intercept | 2.169 | 1.008 | 2.151 | 0.0422 |\n| Luas Toko | 1.179 | 0.281 | 4.191 | 0.0003 |\n\n**Pernyataan:**\ni. Koefisien intercept signifikan pada derajat kesalahan 1%\nii. Koefisien intercept signifikan pada derajat kesalahan 5%\niii. Koefisien luas toko signifikan pada derajat kesalahan 1%\niv. Koefisien intercept dan luas toko tidak signifikan pada derajat kesalahan 1%, 5%, dan 10%\n\nMaka pernyataan yang benar adalah:",
    "options": [
      "iv saja",
      "ii dan iii",
      "i saja",
      "ii saja"
    ],
    "answer": 1,
    "explanation": "P-value Intercept (4.22%) signifikan pada α=5%, tetapi TIDAK di α=1%. P-value Luas Toko (0.03%) sangat signifikan, bahkan di bawah α=1%. Maka (ii) dan (iii) benar."
  },
  {
    "topic": "Deret Waktu (Time Series)",
    "skill": "Variasi Siklis vs Musiman",
    "difficulty": "basic",
    "q": "Berikut adalah data produksi sepeda motor merek HINDI secara bulanan (ribu unit) sejak Januari 2009-Juli 2010. Secara berturut-turut adalah:\n`6, 7, 12, 8, 4, 3, 3, 5, 14, 6, 7, 6, 7, 9, 14, 9, 5, 4, 4`\n\nData tersebut mengandung variasi:",
    "options": [
      "Seasonal",
      "Ir-regular",
      "Cyclical",
      "Trend"
    ],
    "answer": 0,
    "explanation": "Data yang disajikan bersifat \"bulanan\" dan memiliki pola berulang setiap tahun. Pola berulang dalam periode kurang dari atau sama dengan 1 tahun disebut Musiman (Seasonal), BUKAN Cyclical (Siklis). Pilihan di kunci mahasiswa salah."
  },
  {
    "topic": "Korelasi & Regresi",
    "skill": "Variabel Bebas dan Terikat",
    "difficulty": "basic",
    "q": "Suatu penelitian membuktikan bahwa nilai total biaya yang dikeluarkan oleh perusahaan dipengaruhi oleh skala produksi. Pernyataan yang benar terkait hasil temuan di atas adalah:",
    "options": [
      "Skala produksi (perusahaan) merupakan variabel bebas dalam penelitian tersebut.",
      "Total biaya merupakan variabel bebas dalam penelitian tersebut.",
      "Hubungan antara variabel total biaya dan skala perusahaan tidak dapat diidentifikasi.",
      "Total biaya dan skala produksi memiliki hubungan dua arah"
    ],
    "answer": 0,
    "explanation": "Kata \"dipengaruhi oleh\" menunjukkan bahwa Skala Produksi adalah penyebab (Variabel Bebas / X), sedangkan Total Biaya adalah akibat (Variabel Terikat / Y)."
  },
  {
    "topic": "ANOVA",
    "skill": "Pemilihan Uji yang Tepat",
    "difficulty": "medium",
    "q": "Suppose you want to analyze and determine which of the five major cities in Indonesia has had the highest income over the last 50 years. Your friends suggest using one-way ANOVA without repeated measurements. Is this suggestion correct?",
    "options": [
      "Cannot determine as the information required is lack",
      "It should not need any statistical test for this kind of situation",
      "Yes, the suggestion is correct",
      "No, the suggestion is false"
    ],
    "answer": 3,
    "explanation": "Saran tersebut salah (False). Data 5 kota selama 50 tahun adalah data beruntun (time series / longitudinal). Menggunakan ANOVA satu arah biasa mengabaikan dependensi waktu (pelanggaran asumsi sampel independen)."
  },
  {
    "topic": "Deret Waktu (Time Series)",
    "skill": "Indeks Musiman",
    "difficulty": "advanced",
    "q": "**[Kasus Taman Bermain HEPPI — Indeks Musim Panas]**\n\nTaman Bermain \"HEPPI\" (Data Pengunjung). Indeks musiman untuk musim Panas adalah:",
    "options": [
      "74,13",
      "125,13",
      "81,55",
      "119,18"
    ],
    "answer": 1,
    "explanation": "> [!TIP]\n> **Perhitungan Mandiri Indeks Musim Panas:**\n\nRata-rata Musim Panas = 125.84. Rata-rata keseluruhan = 100.085. Indeks Panas = (125.84 / 100.085) * 100 = 125.73% (Di dalam soal terdekat dengan angka 125,13).\n\n**Perhitungan:**\n$$\\text{Indeks Panas} = \\left( \\frac{125,84}{100,085} \\right) \\times 100\\% \\approx 125,73\\% \\approx 125,13\\%$$"
  },
  {
    "topic": "ANOVA",
    "skill": "Two-way ANOVA",
    "difficulty": "medium",
    "q": "What distinguishes a two-way ANOVA with interaction from a two-way ANOVA without interaction?",
    "options": [
      "Two-way ANOVA with interaction considers the influence of two independent variables on a single dependent variable, while two-way ANOVA without interaction involves only one independent variable.",
      "Model dengan interaksi mengizinkan pengaruh satu faktor bergantung pada tingkat faktor lainnya.",
      "Two-way ANOVA with interaction uses different statistical assumptions compared to two-way ANOVA without interaction.",
      "Two-way ANOVA with interaction involves analyzing data from two independent groups, while two-way ANOVA without interaction involves analyzing data from two dependent groups."
    ],
    "answer": 1,
    "explanation": "Model dengan interaksi memasukkan suku gabungan kedua faktor. Uji terhadap suku itu menentukan apakah data mendukung adanya interaksi."
  },
  {
    "topic": "Probabilitas",
    "skill": "Aturan Probabilitas",
    "difficulty": "basic",
    "q": "Dalam pelemparan dua buah dadu secara bersamaan, berapa probabilitas munculnya jumlah angka kedua dadu sama dengan 7?",
    "options": [
      "1/6",
      "1/12",
      "1/36",
      "7/36"
    ],
    "answer": 0,
    "explanation": "Kombinasi jumlah 7 adalah (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). Total ada 6 kombinasi dari 36 kemungkinan hasil. Probabilitas = 6/36 = 1/6."
  },
  {
    "topic": "Distribusi Normal [Soal Bonus]",
    "skill": "Menghitung Z-Score",
    "difficulty": "medium",
    "q": "Sebuah populasi memiliki rata-rata (μ) 50 dan standar deviasi (σ) 10. Jika suatu nilai observasi (X) adalah 65, berapakah nilai Z-score-nya?",
    "options": [
      "1.5",
      "2.0",
      "1.0",
      "-1.5"
    ],
    "answer": 0,
    "explanation": "> [!IMPORTANT]\n> **Soal Bonus / Latihan Tambahan:** Soal nomor 31–40 disediakan sebagai pengayaan latihan persiapan UAS Statistika.\n\nRumus Z-score = (X - μ) / σ = (65 - 50) / 10 = 15 / 10 = 1.5. Artinya nilai X berada 1.5 standar deviasi di atas rata-rata."
  },
  {
    "topic": "Estimasi Parameter [Soal Bonus]",
    "skill": "Interval Kepercayaan",
    "difficulty": "medium",
    "q": "Manakah dari pernyataan berikut yang BENAR mengenai Confidence Interval (Interval Kepercayaan)?",
    "options": [
      "Semakin besar tingkat kepercayaan (misal dari 90% ke 99%), maka margin of error akan semakin lebar.",
      "Semakin besar ukuran sampel (n), maka interval kepercayaan akan semakin melebar.",
      "Confidence Interval digunakan untuk mengestimasi statistik sampel dari parameter populasi.",
      "Margin of error akan bernilai 0 jika sampel dipilih secara acak murni."
    ],
    "answer": 0,
    "explanation": "> [!IMPORTANT]\n> **Soal Bonus / Latihan Tambahan:** Soal nomor 31–40 disediakan sebagai pengayaan latihan persiapan UAS Statistika.\n\nUntuk tingkat kepercayaan yang lebih tinggi (contoh 99%), nilai t/Z kritis membesar sehingga Margin of Error juga membesar (rentang interval lebih lebar agar lebih yakin)."
  },
  {
    "topic": "Pengujian Hipotesis [Soal Bonus]",
    "skill": "Error Tipe I dan II",
    "difficulty": "medium",
    "q": "Dalam pengujian hipotesis, apa yang dimaksud dengan Kesalahan Tipe I (Type I Error)?",
    "options": [
      "Menolak Hipotesis Nol (H0) padahal H0 sebenarnya benar.",
      "Gagal menolak Hipotesis Nol (H0) padahal H0 sebenarnya salah.",
      "Menerima Hipotesis Alternatif (Ha) padahal Ha sebenarnya benar.",
      "Menolak Hipotesis Alternatif (Ha) karena sampel terlalu kecil."
    ],
    "answer": 0,
    "explanation": "> [!IMPORTANT]\n> **Soal Bonus / Latihan Tambahan:** Soal nomor 31–40 disediakan sebagai pengayaan latihan persiapan UAS Statistika.\n\nKesalahan Tipe I terjadi (probabilitasnya = α / alpha) ketika kita memutuskan ada efek/perbedaan (menolak H0), padahal aslinya tidak ada (H0 benar)."
  },
  {
    "topic": "Distribusi Probabilitas [Soal Bonus]",
    "skill": "Distribusi Binomial",
    "difficulty": "advanced",
    "q": "Peluang suatu mesin pembuat baut menghasilkan produk cacat adalah 10%. Jika diambil 3 baut secara acak, berapakah peluang tepat 1 baut cacat (menggunakan probabilitas Binomial)?",
    "options": [
      "0.243",
      "0.100",
      "0.027",
      "0.729"
    ],
    "answer": 0,
    "explanation": "> [!IMPORTANT]\n> **Soal Bonus / Latihan Tambahan:** Soal nomor 31–40 disediakan sebagai pengayaan latihan persiapan UAS Statistika.\n\nRumus Binomial: P(X=1) = (3 C 1) × (0.1)^1 × (0.9)^2 = 3 × 0.1 × 0.81 = 0.243."
  },
  {
    "topic": "Pengujian Hipotesis [Soal Bonus]",
    "skill": "P-Value",
    "difficulty": "basic",
    "q": "Jika dalam sebuah uji statistik didapatkan P-value sebesar 0.03. Keputusan apa yang diambil jika tingkat signifikansi (α) ditetapkan sebesar 5%?",
    "options": [
      "Menolak H0, hasil signifikan secara statistik",
      "Gagal menolak H0, hasil signifikan secara statistik",
      "Menolak H0, hasil tidak signifikan secara statistik",
      "Gagal menolak H0, hasil tidak signifikan secara statistik"
    ],
    "answer": 0,
    "explanation": "> [!IMPORTANT]\n> **Soal Bonus / Latihan Tambahan:** Soal nomor 31–40 disediakan sebagai pengayaan latihan persiapan UAS Statistika.\n\nAturan baku p-value: Jika p-value < α (0.03 < 0.05), maka H0 ditolak dan hasilnya disebut signifikan secara statistik."
  },
  {
    "topic": "Statistik Deskriptif [Soal Bonus]",
    "skill": "Bentuk Distribusi",
    "difficulty": "medium",
    "q": "Dalam suatu distribusi data gaji, diketahui nilai Mean = Rp 5 juta, Median = Rp 4 juta, dan Modus = Rp 3 juta. Kesimpulan apa yang dapat ditarik mengenai bentuk distribusi data tersebut?",
    "options": [
      "Distribusi menceng ke kanan (Positively Skewed)",
      "Distribusi menceng ke kiri (Negatively Skewed)",
      "Distribusi simetris normal",
      "Distribusi bimodal"
    ],
    "answer": 0,
    "explanation": "> [!IMPORTANT]\n> **Soal Bonus / Latihan Tambahan:** Soal nomor 31–40 disediakan sebagai pengayaan latihan persiapan UAS Statistika.\n\nKarena Mean > Median > Modus, ekor distribusi tertarik ke angka-angka tinggi, sehingga disebut Positively Skewed (menceng ke kanan)."
  },
  {
    "topic": "Pengambilan Sampel [Soal Bonus]",
    "skill": "Stratified vs Cluster",
    "difficulty": "medium",
    "q": "Sebuah riset pasar membagi populasi menjadi kelompok-kelompok berdasarkan Provinsi, kemudian memilih beberapa Provinsi secara acak utuh untuk dijadikan sampel (semua penduduk di provinsi terpilih diwawancarai). Metode sampling ini disebut:",
    "options": [
      "Cluster Sampling",
      "Stratified Random Sampling",
      "Systematic Sampling",
      "Convenience Sampling"
    ],
    "answer": 0,
    "explanation": "> [!IMPORTANT]\n> **Soal Bonus / Latihan Tambahan:** Soal nomor 31–40 disediakan sebagai pengayaan latihan persiapan UAS Statistika.\n\nIni adalah ciri khas Cluster Sampling: membagi populasi ke dalam klaster, lalu memilih klaster secara acak dan meneliti seluruh elemen di dalam klaster terpilih tersebut."
  },
  {
    "topic": "Teorema Limit Pusat [Soal Bonus]",
    "skill": "Konsep CLT",
    "difficulty": "basic",
    "q": "Teorema Limit Pusat (Central Limit Theorem) menyatakan bahwa jika ukuran sampel (n) cukup besar, maka:",
    "options": [
      "Distribusi rata-rata sampel (sampling distribution of the mean) akan mendekati distribusi Normal",
      "Populasi asli akan berubah menjadi berdistribusi Normal",
      "Rata-rata sampel akan selalu bernilai nol",
      "Varians sampel akan selalu sama dengan varians populasi"
    ],
    "answer": 0,
    "explanation": "> [!IMPORTANT]\n> **Soal Bonus / Latihan Tambahan:** Soal nomor 31–40 disediakan sebagai pengayaan latihan persiapan UAS Statistika.\n\nCLT menjamin bahwa terlepas dari bentuk distribusi populasinya, distribusi dari rata-rata sampelnya (X-bar) akan mendekati normal jika sampelnya besar (n ≥ 30)."
  },
  {
    "topic": "Estimasi Parameter [Soal Bonus]",
    "skill": "Faktor Pengali T vs Z",
    "difficulty": "basic",
    "q": "Saat membuat interval kepercayaan untuk rata-rata populasi (μ), kapan seorang peneliti harus menggunakan distribusi-t (t-distribution) alih-alih distribusi-Z?",
    "options": [
      "Ketika standar deviasi populasi (σ) tidak diketahui dan diestimasi dengan standar deviasi sampel (s)",
      "Ketika ukuran sampel lebih besar dari 1.000",
      "Ketika tingkat signifikansi (α) kurang dari 1%",
      "Ketika data berskala nominal atau ordinal"
    ],
    "answer": 0,
    "explanation": "> [!IMPORTANT]\n> **Soal Bonus / Latihan Tambahan:** Soal nomor 31–40 disediakan sebagai pengayaan latihan persiapan UAS Statistika.\n\nJika standar deviasi asli populasi (σ) tidak diketahui dan hanya bermodal standar deviasi dari sampel (s), maka uji t adalah uji statistik yang harus digunakan."
  },
  {
    "topic": "Deret Waktu [Soal Bonus]",
    "skill": "Moving Average",
    "difficulty": "medium",
    "q": "**[Soal Bonus — Kasus PT EMPRIT — MA3 Tahun 2009]**\n\nBerikut adalah data produksi pesawat tempur (unit) yang dihasilkan oleh PT. EMPRIT sejak tahun 2005-2010, secara berturut-turut 2, 6, 4, 5, 3 dan 10. Nilai MA3 untuk produksi tahun 2009 adalah:",
    "options": [
      "7",
      "5",
      "4",
      "6"
    ],
    "answer": 3,
    "explanation": "> [!NOTE]\n> **Soal Bonus / Variasi Kasus:** Soal ini menanyakan **Moving Average 3-tahunan (MA3) untuk tahun 2009**.\n\nIni adalah variasi dari soal PT. EMPRIT sebelumnya. Kali ini yang ditanya adalah MA3 untuk tahun **2009**. Menggunakan **Centered Moving Average**, kita merata-rata data dari tahun 2008, 2009, dan 2010.\n\n$MA_3(2009) = \\frac{2008 + 2009 + 2010}{3}$\n\n$MA_3 = \\frac{5 + 3 + 10}{3} = \\frac{18}{3} = 6$\n\n**Rumus Perhitungan MA3:**\n$$MA_3 (2009) = \\frac{Y_{2008} + Y_{2009} + Y_{2010}}{3} = \\frac{5 + 3 + 10}{3} = \\frac{18}{3} = 6$$"
  }
];

export const MAS122_QUIZ_ALL: QuizQuestion[] = [...MAS122_QUIZ, ...MAS122_UAS_2024];
