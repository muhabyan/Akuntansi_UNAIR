import type { Reading } from '../../types';

export const UAS_CORE: Reading = {
  "tm": 16,
  "title": "UAS PBR I — Crash Course & Last-Minute Revision",
  "intro": "Review komprehensif TM1–15. Pertahankan modul utama untuk pendalaman; latihan ini tambahan, bukan pengganti materi resmi.",
  "objectives": [
    "Menganalisis risiko dan memilih asersi serta prosedur.",
    "Menghitung rasio, audit risk, dan materiality.",
    "Menentukan kesimpulan bersyarat dan menulis jawaban tabel."
  ],
  "layout": "layered",
  "badge": "Review UAS",
  "blocks": [
    {
      "kind": "section",
      "title": "Mulai dari sini",
      "layer": "fondasi",
      "blocks": [
        {
          "kind": "p",
          "text": "UAS 16 Desember 2026: paper-based, closed book, 110 menit, kalkulator fisik. Format dari informasi yang diberikan mahasiswa: Q1 20, Q2 tabel 20, Q3 kasus integratif 60. Ini panduan latihan, bukan bocoran atau pengganti modul TM1–15."
        },
        {
          "kind": "table",
          "headers": [
            "Waktu",
            "Prioritas"
          ],
          "rows": [
            [
              "30 menit",
              "5 menit rumus, 10 menit assertions dan opini, 10 menit workshop analitik/POS, 5 menit recall tanpa catatan."
            ],
            [
              "2 jam",
              "20 menit TM1–7, 30 menit TM9–12, 30 menit TM13–15, 30 menit tiga workshop, 10 menit koreksi."
            ],
            [
              "4 jam",
              "45 menit TM1–8, 45 menit TM9–12, 30 menit TM13–15, 110 menit mock tertutup, 10 menit evaluasi."
            ]
          ],
          "stackOnMobile": "always"
        },
        {
          "kind": "p",
          "text": "Saat ujian: alokasikan 20 menit Q1, 20 menit Q2, 60 menit Q3, 10 menit baca dan cek. Gunakan Finding → Risk → Account → Assertion → Standard → Procedure → Evidence → Conclusion; jangan hanya menyebut standar."
        }
      ]
    },
    {
      "kind": "section",
      "title": "TM1 — Assurance dan tujuan audit (SA 200; Arens Ch.1)",
      "layer": "main",
      "blocks": [
        {
          "kind": "p",
          "text": "Audit laporan keuangan meningkatkan kepercayaan pengguna melalui opini atas laporan keuangan terhadap kerangka yang berlaku. Reasonable assurance adalah keyakinan tinggi, bukan absolut, karena judgment, sampling, estimasi, keterbatasan kontrol dan kemungkinan kolusi. Limited assurance pada review lebih rendah, prosedurnya lebih terbatas; agreed-upon procedures melaporkan temuan faktual, bukan assurance."
        },
        {
          "kind": "self-check",
          "question": "Investor meminta auditor menjamin seluruh fraud ditemukan. Apa responsnya?",
          "answer": [
            {
              "kind": "p",
              "text": "Tolak jaminan absolut; audit menargetkan salah saji material karena fraud atau error. Manajemen bertanggung jawab atas laporan dan kontrol. Auditor memperoleh bukti cukup dan tepat, menilai risiko dan menyatakan opini."
            }
          ],
          "signal": "Jangan menjanjikan deteksi seluruh fraud."
        }
      ]
    },
    {
      "kind": "section",
      "title": "TM2 — Profesi, penerimaan dan mutu (SA 210, 220; SMM 1; Arens Ch.2)",
      "layer": "main",
      "blocks": [
        {
          "kind": "p",
          "text": "Sebelum menerima klien, periksa integritas manajemen, independensi, kompetensi, sumber daya, prasyarat audit, dan kesepakatan tanggung jawab dalam engagement letter. Quality management di tingkat firma tidak sama dengan pengelolaan mutu perikatan; partner tetap bertanggung jawab atas mutu perikatan. Tinjau versi standar sesuai periode audit."
        },
        {
          "kind": "self-check",
          "question": "Klien menolak memberi akses dokumen utama sejak negosiasi. Apakah cukup menaikkan fee?",
          "answer": [
            {
              "kind": "p",
              "text": "Tidak. Evaluasi prasyarat dan pembatasan ruang lingkup, diskusikan penghapusan pembatasan; jika diperkirakan mengarah disclaimer, umumnya tidak menerima kecuali diwajibkan hukum. Dokumentasikan keputusan."
            }
          ],
          "signal": "Fee tidak memulihkan akses bukti."
        }
      ]
    },
    {
      "kind": "section",
      "title": "TM3 — Etika dan independensi (KEPAP; Arens Ch.3)",
      "layer": "main",
      "blocks": [
        {
          "kind": "p",
          "text": "Prinsip: integritas, objektivitas, kompetensi dan kehati-hatian profesional, kerahasiaan, perilaku profesional. Independence of mind dan in appearance keduanya penting. Ancaman: self-interest, self-review, advocacy, familiarity, intimidation. Identifikasi, evaluasi dan tangani ancaman; tindakan pengamanan hanya jika memadai dan diperbolehkan, jika tidak hilangkan penyebab atau tolak/akhiri perikatan."
        },
        {
          "kind": "self-check",
          "question": "Auditor sebelumnya menyusun estimasi penting dan kini mengaudit estimasinya sendiri.",
          "answer": [
            {
              "kind": "p",
              "text": "Self-review; evaluasi aturan larangan jasa dan signifikansi. Jangan mengandalkan review internal bila jasa dilarang. Jika ancaman tidak bisa ditangani ke tingkat dapat diterima, jangan menerima/melanjutkan."
            }
          ],
          "signal": "Jangan menganggap semua ancaman bisa diselesaikan dengan rotasi."
        }
      ]
    },
    {
      "kind": "section",
      "title": "TM4 — Tanggung jawab, skeptisisme dan fraud (SA 200, 240; Arens Ch.4)",
      "layer": "main",
      "blocks": [
        {
          "kind": "p",
          "text": "Manajemen menyusun laporan dan membangun kontrol; pihak tata kelola mengawasi. Auditor mempertahankan questioning mind, menilai bukti secara kritis, termasuk bukti kontradiktif, dan menggunakan judgment. Fraud disengaja, error tidak disengaja; auditor tidak memberi penetapan pidana."
        },
        {
          "kind": "self-check",
          "question": "CFO berkata dokumen tidak perlu dicek karena klien lama.",
          "answer": [
            {
              "kind": "p",
              "text": "Hubungan lama tidak menggantikan bukti. Periksa dokumen dan sumber independen, telusuri kontradiksi, evaluasi risiko fraud serta dokumentasikan."
            }
          ],
          "signal": "Skeptisisme bukan menganggap semua orang berbohong."
        }
      ]
    },
    {
      "kind": "section",
      "title": "TM5 — Assertions dan siklus (SA 315; Arens Ch.4)",
      "layer": "main",
      "blocks": [
        {
          "kind": "table",
          "headers": [
            "Asersi",
            "Makna / contoh risiko",
            "Prosedur"
          ],
          "rows": [
            [
              "Occurrence (transaksi)",
              "Penjualan tercatat fiktif",
              "Jurnal → kontrak, pengiriman, transfer kontrol"
            ],
            [
              "Existence (saldo)",
              "Persediaan tercatat tidak ada",
              "Daftar → fisik saat count"
            ],
            [
              "Completeness",
              "Utang atau pendapatan tidak dicatat",
              "Dokumen sumber → buku; subsequent payments"
            ],
            [
              "Accuracy / valuation",
              "Harga salah, ECL/NRV kurang",
              "Hitung ulang, uji asumsi dan data"
            ],
            [
              "Cut-off",
              "Transaksi di periode salah",
              "Dokumen sebelum/sesudah tutup buku ↔ jurnal"
            ],
            [
              "Rights and obligations",
              "Barang konsinyasi diakui milik sendiri",
              "Kontrak, dokumen hak"
            ],
            [
              "Classification / presentation",
              "Utang lancar diklasifikasikan jangka panjang",
              "Perjanjian dan pengungkapan"
            ]
          ],
          "stackOnMobile": "always"
        },
        {
          "kind": "p",
          "text": "Vouching umumnya buku ke sumber untuk occurrence/existence; tracing sumber ke buku untuk completeness. Arah dipilih sesuai populasi dan tujuan, bukan hafalan tanpa konteks."
        },
        {
          "kind": "self-check",
          "question": "Barang di rak tidak tercatat. Asersi dan arah?",
          "answer": [
            {
              "kind": "p",
              "text": "Completeness: floor-to-sheet, kemudian telusuri ke perpetual inventory/GL; periksa kepemilikan."
            }
          ],
          "signal": "Bukan existence semata."
        }
      ]
    },
    {
      "kind": "section",
      "title": "TM6 — Opini dan going concern (SA 570, 700, 705, 706; Arens Ch.18)",
      "layer": "main",
      "blocks": [
        {
          "kind": "table",
          "headers": [
            "Kondisi",
            "Material, tidak pervasive",
            "Material dan pervasive"
          ],
          "rows": [
            [
              "Salah saji diketahui, bukti memadai",
              "Qualified",
              "Adverse"
            ],
            [
              "Tidak dapat memperoleh bukti cukup dan tepat; dampak potensial",
              "Qualified",
              "Disclaimer"
            ]
          ],
          "stackOnMobile": "always"
        },
        {
          "kind": "p",
          "text": "Jika tidak ada salah saji material dan bukti memadai, unmodified. Pervasive: tidak terbatas pada unsur tertentu, atau jika terbatas mewakili bagian substansial laporan, atau pengungkapan fundamental bagi pemahaman pengguna. Emphasis of Matter (EOM) menunjuk hal yang telah disajikan/diungkapkan tepat dan fundamental; bukan pengganti modifikasi, KAM atau bagian material uncertainty related to going concern. Jika basis going concern tidak tepat, adverse; jika ketidakpastian material diungkap memadai, biasanya unmodified dengan bagian khusus; bila pengungkapan kurang, qualified/adverse sesuai dampak."
        },
        {
          "kind": "self-check",
          "question": "Tidak ada bukti atas persediaan material tetapi tidak pervasive. Opini?",
          "answer": [
            {
              "kind": "p",
              "text": "Qualified karena kemungkinan dampak salah saji akibat limitation, bukan adverse. Coba prosedur alternatif dahulu."
            }
          ],
          "signal": "Bedakan diketahui salah dengan tidak cukup bukti."
        }
      ]
    },
    {
      "kind": "section",
      "title": "TM7 — Materiality (SA 320, 450; Arens Ch.6)",
      "layer": "main",
      "blocks": [
        {
          "kind": "p",
          "text": "Overall materiality ditentukan berdasarkan kebutuhan pengguna dan benchmark relevan; performance materiality lebih rendah untuk mengurangi risiko agregasi. Clearly trivial threshold bukan materiality. Revisi bila informasi berubah. Evaluasi salah saji sendiri dan agregat, sifat dan keadaan, efek periode lalu, minta koreksi dan dokumentasikan."
        },
        {
          "kind": "formula",
          "text": "Overall materiality = benchmark × persentase ilustratif\nSelisih = aggregate misstatements − overall materiality"
        },
        {
          "kind": "self-check",
          "question": "Laba Rp900 juta, benchmark ilustratif 5%, aggregate Rp52 juta.",
          "answer": [
            {
              "kind": "p",
              "text": "Materiality Rp45 juta; aggregate Rp7 juta di atas (115,56% dari materiality). Minta koreksi dan evaluasi sifat, akun, pervasiveness; opini tidak otomatis adverse."
            }
          ],
          "signal": "5% bukan tarif wajib; jangan offset sembarang."
        }
      ]
    },
    {
      "kind": "section",
      "title": "TM8 — Sintesis TM1–7 (review repository)",
      "layer": "main",
      "blocks": [
        {
          "kind": "p",
          "text": "Gabungkan etika, tujuan audit, tanggung jawab, asersi, materiality, dan opini. Contoh: gugatan tidak dicatat menimbulkan risiko completeness/valuation; evaluasi kriteria provisi, peroleh bukti legal, tentukan salah saji dan respons laporan. Lihat Workshop 1."
        },
        {
          "kind": "self-check",
          "question": "Jika salah saji di bawah materiality tetapi menyembunyikan pelanggaran covenant?",
          "answer": [
            {
              "kind": "p",
              "text": "Evaluasi materialitas kualitatif dan pengguna, komunikasi, kemungkinan fraud dan pengungkapan. Tidak otomatis immaterial atau material tanpa fakta."
            }
          ],
          "signal": "Nominal bukan satu-satunya dasar."
        }
      ]
    },
    {
      "kind": "section",
      "title": "TM9 — Planning dan preliminary analytical review (SA 210, 300, 315; Arens Ch.6)",
      "layer": "main",
      "blocks": [
        {
          "kind": "p",
          "text": "Pahami entitas, industri, regulasi, tujuan, sistem informasi, kebijakan akuntansi dan kontrol; identifikasi business risk yang dapat menjadi risk of material misstatement (RMM). Strategi menentukan arah/sumber daya, plan menentukan nature, timing, extent. Risiko financial statement level menyebar, assertion level terkait akun/asersi. Preliminary analytics mencari area risiko, tidak membuktikan fraud."
        },
        {
          "kind": "self-check",
          "question": "Penjualan naik 25%, piutang naik 70%, arus kas operasi turun.",
          "answer": [
            {
              "kind": "p",
              "text": "Pertimbangkan piutang overstated/ECL understated dan revenue occurrence/cut-off, juga perubahan kredit atau seasonality. Uji penerimaan setelah tanggal laporan, konfirmasi dan cut-off; revisi risk assessment jika bukti mendukung."
            }
          ],
          "signal": "Jangan menyatakan fraud hanya dari rasio."
        }
      ]
    },
    {
      "kind": "section",
      "title": "TM10 — Evidence dan rasio (SA 500, 505, 520; Arens Ch.5)",
      "layer": "main",
      "blocks": [
        {
          "kind": "p",
          "text": "Sufficiency = kuantitas, appropriateness = relevansi dan keandalan. Risiko tinggi biasanya memerlukan lebih banyak atau lebih kuat bukti; jumlah tidak memperbaiki kualitas buruk. Inquiry saja umumnya tidak cukup untuk efektivitas kontrol. Konfirmasi di bawah kendali auditor; observasi hanya menunjukkan saat diamati."
        },
        {
          "kind": "table",
          "headers": [
            "Prosedur",
            "Contoh"
          ],
          "rows": [
            [
              "Inspection",
              "Baca kontrak atau cek dokumen"
            ],
            [
              "Observation",
              "Saksikan stock count"
            ],
            [
              "Confirmation",
              "Jawaban bank langsung ke auditor"
            ],
            [
              "Inquiry",
              "Tanya staf kredit, corroborate"
            ],
            [
              "Recalculation",
              "Hitung ulang penyusutan"
            ],
            [
              "Reperformance",
              "Ulangi rekonsiliasi secara independen"
            ],
            [
              "Analytical",
              "Bandingkan ekspektasi independen terhadap aktual"
            ]
          ],
          "stackOnMobile": "always"
        },
        {
          "kind": "formula",
          "text": "Current ratio = CA / CL\nQuick ratio = (cash + short-term investments + net receivables) / CL\nGPM = (sales − COGS) / sales × 100%\nAR turnover = net credit sales / average trade receivables\nDSO = 365 / AR turnover\nInventory turnover = COGS / average inventory\nDIO = 365 / inventory turnover\nDebt-to-equity = total debt / equity (jelaskan definisi debt)\nInterest coverage = EBIT / interest expense"
        },
        {
          "kind": "p",
          "text": "Gunakan saldo rata-rata bila tersedia, 365 hari kecuali soal memberi basis lain; jika hanya sales total tersedia, nyatakan proxy. Perubahan margin dalam percentage points berbeda dari perubahan relatif. Substantive analytics membutuhkan data andal, ekspektasi cukup presisi, toleransi dan investigasi; analytics juga dipakai pada penilaian risiko dan review akhir."
        },
        {
          "kind": "self-check",
          "question": "GPM 34% turun ke 28%. Hitung dan respons.",
          "answer": [
            {
              "kind": "p",
              "text": "Turun 6 percentage points atau 17,65% relatif. Uji pricing/discount, COGS, inventory NRV dan cut-off; bandingkan perubahan mix produk."
            }
          ],
          "signal": "Bukan turun 6% relatif."
        }
      ]
    },
    {
      "kind": "section",
      "title": "TM11 — Audit documentation (SA 230; Arens Ch.5)",
      "layer": "main",
      "blocks": [
        {
          "kind": "p",
          "text": "Working papers memungkinkan auditor berpengalaman tanpa hubungan sebelumnya memahami nature, timing, extent, hasil, bukti, significant matters, judgment dan kesimpulan. Catat siapa melaksanakan/mereview, tanggal dan identitas item. Simpan bukti bertentangan dan bagaimana diselesaikan. Nature = jenis/tujuan; timing = kapan; extent = jumlah/cakupan."
        },
        {
          "kind": "table",
          "headers": [
            "Judgment log",
            "Contoh"
          ],
          "rows": [
            [
              "Finding",
              "DSO naik dari 39 ke 58 hari"
            ],
            [
              "Judgment",
              "Risiko valuation piutang naik; seasonality belum diuji"
            ],
            [
              "Evidence",
              "Aging, konfirmasi, receipt setelah tanggal laporan"
            ],
            [
              "Conclusion",
              "Belum cukup untuk kesimpulan salah saji; tindak lanjut"
            ]
          ],
          "stackOnMobile": "always"
        },
        {
          "kind": "self-check",
          "question": "Auditor punya kesimpulan tetapi tidak mencatat sampel dan alasan.",
          "answer": [
            {
              "kind": "p",
              "text": "Lengkapi dokumentasi siapa/kapan/item, hasil, judgment dan review sesuai kebijakan; jangan memalsukan tanggal atau bukti."
            }
          ],
          "signal": "Dokumentasi bukan pengganti prosedur."
        }
      ]
    },
    {
      "kind": "section",
      "title": "TM12 — Audit risk, fraud dan going concern (SA 315, 240, 330, 570; Arens Ch.7)",
      "layer": "main",
      "blocks": [
        {
          "kind": "formula",
          "text": "AR = IR × CR × DR (model pembelajaran)\nRMM = IR × CR (ilustrasi kuantitatif)\nDR = AR / (IR × CR)"
        },
        {
          "kind": "p",
          "text": "IR: kerentanan sebelum kontrol; CR: risiko kontrol gagal mencegah/mendeteksi dan mengoreksi; DR: risiko prosedur auditor gagal mendeteksi. Risiko penugasan diterima lebih rendah atau RMM naik → DR yang dapat diterima turun → bukti lebih persuasif. Standar tidak mewajibkan persentase mekanis. Fraud triangle: pressure/incentive, opportunity, rationalization. Management override selalu perlu respons; revenue fraud risk dipresumsikan dan jika dibantah dokumentasikan alasan."
        },
        {
          "kind": "p",
          "text": "Bangkrut dan going concern tidak identik. Indikator: rugi, arus kas negatif, covenant breach, utang jatuh tempo, pendanaan tak pasti. Evaluasi proyeksi, asumsi, pendanaan, rencana manajemen dan disclosure. Model Altman/MFM versi kelas belum terverifikasi; jangan menghafal koefisien atau cutoff yang belum dikonfirmasi. Skor prediksi bukan opini audit."
        },
        {
          "kind": "self-check",
          "question": "AR 5%, IR 80%, CR 50%.",
          "answer": [
            {
              "kind": "p",
              "text": "DR = 0,05/(0,8×0,5)=12,5%. Jika CR naik menjadi 80%, DR turun ke 7,8125%. Rencanakan prosedur lebih persuasif, bukan mengubah IR lewat pengujian."
            }
          ],
          "signal": "Jangan memakai 5, 80, 50 tanpa konversi."
        }
      ]
    },
    {
      "kind": "section",
      "title": "TM13 — COSO dan IT controls (SA 315; COSO 2013; Arens Ch.8)",
      "layer": "main",
      "blocks": [
        {
          "kind": "table",
          "headers": [
            "Komponen",
            "Contoh"
          ],
          "rows": [
            [
              "Control environment",
              "Tone at the top, integritas, struktur wewenang"
            ],
            [
              "Risk assessment",
              "Identifikasi risiko sistem baru dan perubahan proses"
            ],
            [
              "Control activities",
              "Otorisasi, pemisahan tugas, rekonsiliasi"
            ],
            [
              "Information & communication",
              "Informasi tepat waktu dan pelaporan exception"
            ],
            [
              "Monitoring activities",
              "Evaluasi berkala dan perbaikan kelemahan"
            ]
          ],
          "stackOnMobile": "always"
        },
        {
          "kind": "p",
          "text": "Preventive mencegah (approval), detective mendeteksi (rekonsiliasi), corrective memperbaiki (koreksi dan tindak lanjut). Pisahkan authorization, custody, recording, reconciliation. ITGC: access, change management, IT operations; application controls: validasi input, sequence, automated cut-off. Walkthrough menelusuri transaksi, menilai desain dan implementasi, bukan bukti efektivitas sepanjang periode."
        },
        {
          "kind": "self-check",
          "question": "Kasir dapat mengubah tanggal dan menghapus transaksi tanpa log.",
          "answer": [
            {
              "kind": "p",
              "text": "Risiko sales cut-off/completeness, akses berlebihan dan override; batasi role, immutable audit trail, independent review; uji akses dan log lalu substantive cut-off."
            }
          ],
          "signal": "Kontrol baru belum tentu efektif."
        }
      ]
    },
    {
      "kind": "section",
      "title": "TM14 — Audit response (SA 330, 265; Arens Ch.9)",
      "layer": "main",
      "blocks": [
        {
          "kind": "p",
          "text": "TOC menguji operating effectiveness kontrol: siapa, bagaimana, sepanjang periode. Substantive procedures mencari salah saji: substantive analytics dan tests of details (transaksi/balance/disclosure). Uji kontrol bila ingin mengandalkannya atau substantive saja tidak cukup. Lakukan substantive untuk tiap kelas transaksi, saldo dan disclosure material terlepas dari assessed risk. Untuk significant risk dengan pendekatan substantif saja, sertakan tests of details."
        },
        {
          "kind": "table",
          "headers": [
            "Temuan",
            "TOC",
            "Substantive"
          ],
          "rows": [
            [
              "Approval kredit lemah",
              "Sampel approval sebelum kirim",
              "Konfirmasi piutang, ECL"
            ],
            [
              "Cut-off otomatis",
              "Uji konfigurasi dan transaksi batas periode",
              "Cocokkan transfer kontrol dengan GL dua arah"
            ],
            [
              "Inventory count tidak direview",
              "Periksa tanda review dan follow-up",
              "Test count, rekonsiliasi final listing"
            ]
          ],
          "stackOnMobile": "always"
        },
        {
          "kind": "self-check",
          "question": "Tiga penyimpangan dari kontrol approval.",
          "answer": [
            {
              "kind": "p",
              "text": "Investigasi sifat, penyebab dan cakupan, pertimbangkan perluasan/alternatif, revisi reliance dan prosedur substantif; komunikasikan defisiensi sesuai signifikansi."
            }
          ],
          "signal": "Jangan menyimpulkan dari jumlah tanpa populasi/toleransi."
        }
      ]
    },
    {
      "kind": "section",
      "title": "TM15 — CAATs dan audit program (SA 300, 330, 500; Arens Ch.10)",
      "layer": "main",
      "blocks": [
        {
          "kind": "table",
          "headers": [
            "Teknik",
            "Tujuan dan batas"
          ],
          "rows": [
            [
              "Test data",
              "Input uji valid/invalid ke lingkungan aman; hasil banding ekspektasi"
            ],
            [
              "Parallel simulation",
              "Hitung ulang output independen dari data aktual yang tervalidasi"
            ],
            [
              "Integrated test facility",
              "Entitas dummy dalam sistem, isolasi dan bersihkan transaksi uji"
            ],
            [
              "Embedded audit module",
              "Log/kriteria pemantauan di sistem; uji integritas dan akses"
            ],
            [
              "Generalized audit software / ADA",
              "Cari duplikasi, gap sequence, outliers; investigasi exceptions"
            ]
          ],
          "stackOnMobile": "always"
        },
        {
          "kind": "p",
          "text": "AI dapat membantu klasifikasi atau pencarian anomali, tetapi auditor memvalidasi data, model dan output, menjaga kerahasiaan, mempertahankan judgment dan tanggung jawab. Analisis 100% record tidak membuktikan semua transaksi terjadi. Audit program: risiko → akun/asersi → kontrol → prosedur → timing/extent → bukti → kesimpulan."
        },
        {
          "kind": "self-check",
          "question": "File POS lengkap menurut manajemen, auditor menemukan 0 exception.",
          "answer": [
            {
              "kind": "p",
              "text": "Validasi completeness dan accuracy ekstrak, rekonsiliasi jumlah/nilai ke GL, uji log dan konfigurasi, evaluasi false negatives dan bukti independen; 0 exception bukan assurance absolut."
            }
          ],
          "signal": "Jangan mengunggah data klien ke AI publik."
        }
      ]
    },
    {
      "kind": "section",
      "title": "Last-minute revision",
      "layer": "main",
      "blocks": [
        {
          "kind": "ul",
          "items": [
            "Hafalkan: SA200 tujuan; 210 engagement; 220 mutu; 230 dokumentasi; 240 fraud; 265 defisiensi; 300 planning; 315 risk; 320 materiality; 330 response; 450 misstatements; 500 evidence; 501 inventory/litigation; 505 confirmation; 520 analytics; 530 sampling; 540 estimates; 570 going concern; 700 opinion; 705 modification; 706 EOM.",
            "Jawab tabel dengan kolom finding, risk/account, assertion, control, procedure, evidence. Untuk opini sebut bukti cukup/tidak, materialitas, pervasiveness dan jenis opini.",
            "Cek arah tracing/vouching, persentase vs pp, basis 365, risiko vs bukti, TOC vs substantive. Jangan mengarang kesimpulan ketika fakta kurang.",
            "Sumber: Arens et al., Auditing: The Art and Science of Assurance Engagements, 15th Canadian ed. (2021), chapter mapping pada handoff; IAPI Standar Audit 2025 (https://iapi.or.id/standar-audit-2025/), COSO Internal Control 2013. Mapping TM mengikuti repository, bukan RPP autentik; nomor SA digunakan sebagai topik, bukan sertifikasi versi berlaku per tanggal laporan."
          ]
        }
      ]
    }
  ]
};
