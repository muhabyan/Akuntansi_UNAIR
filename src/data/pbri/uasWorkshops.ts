import type { ContentBlock } from '../../types';

export const UAS_WORKSHOPS: ContentBlock[] = [
  {
    "kind": "section",
    "title": "Workshop 1 — Audit Opinion and Materiality",
    "layer": "main",
    "blocks": [
      {
        "kind": "p",
        "text": "Rekonstruksi dari respons mahasiswa dan brief kasus, bukan naskah/rubrik resmi dosen. Gugatan Rp200–600 juta belum diprovisikan; overall materiality Rp45 juta; aggregate uncorrected misstatements Rp52 juta. Fakta tentang probabilitas, kewajiban kini, disclosure dan apakah Rp52 juta mencakup gugatan belum tersedia."
      },
      {
        "kind": "solution-reveal",
        "title": "Kerjakan terlebih dahulu (20 poin, 20 menit)",
        "prompt": "a. Jelaskan asersi dan perlakuan provisi. b. Hitung materiality comparison, pilih prosedur bukti dan simpulkan kemungkinan opini.",
        "blocks": [
          {
            "kind": "p",
            "text": "a. Risiko liability dan expense understated (completeness dan valuation), disclosure kurang. Provisi hanya jika ada kewajiban kini legal/konstruktif dari peristiwa lalu, outflow probable dan estimasi andal. Jika possible obligation atau outflow tidak probable, disclosure contingent liability kecuali remote; evaluasi fakta. Best estimate tidak otomatis Rp400 juta; titik tengah masuk akal hanya jika rentang kontinu dan setiap nilai sama mungkin."
          },
          {
            "kind": "p",
            "text": "b. Rp52/45=115,56%, selisih Rp7 juta atau 15,56% di atas. Rp200/45=4,44 kali; namun rentang bukan otomatis jumlah salah saji. SA501: inquiry, minutes, correspondence, komunikasi penasihat hukum eksternal jika relevan; SA540: evaluasi estimasi; SA450: minta koreksi, agregasi tanpa double counting, evaluasi sifat. SA705: jika diketahui salah saji material tidak pervasive → qualified, pervasive → adverse. Jika bukti tidak memadai, coba alternatif; dampak potensial material tidak pervasive → qualified, pervasive → disclaimer. SA706 EOM bukan pengganti modifikasi."
          },
          {
            "kind": "table",
            "headers": [
              "Rubrik latihan",
              "Poin"
            ],
            "rows": [
              [
                "Asersi dan arah salah saji",
                "3 "
              ],
              [
                "Tiga kriteria pengakuan dan perlakuan contingent",
                "5"
              ],
              [
                "Perhitungan 52/45 dan selisih",
                "3"
              ],
              [
                "Prosedur bukti dan agregasi",
                "4"
              ],
              [
                "Opini bersyarat dan EOM",
                "5"
              ]
            ],
            "stackOnMobile": "always"
          },
          {
            "kind": "p",
            "text": "Alternatif diterima: unmodified bila koreksi/pengungkapan memadai dan tidak ada sisa material, bukti cukup; tidak menyimpulkan pasti hanya dari informasi kasus. Kesalahan umum: provisi wajib hanya karena ada estimasi; adverse otomatis; menambah Rp200 juta ke Rp52 juta tanpa mengecek cakupan."
          },
          {
            "kind": "p",
            "text": "Variasi buatan: legal counsel menyatakan kewajiban kini, probable, best estimate Rp300 juta, tidak tercakup Rp52 juta. Jika keduanya searah dan tidak ada offset sah, aggregate Rp352 juta (7,82 kali materiality); evaluasi pervasiveness. Jika manajemen mencatat Rp300 juta, evaluasi Rp52 juta tersisa, bukan langsung unmodified."
          }
        ]
      }
    ]
  },
  {
    "kind": "section",
    "title": "Workshop 2 — Preliminary Analytical Review (Sub-CPMK 3)",
    "layer": "main",
    "blocks": [
      {
        "kind": "p",
        "text": "Data dari respons workshop mahasiswa yang ditemukan. Angka industri dianggap sebanding untuk latihan; verifikasi definisi rasio sebelum audit nyata."
      },
      {
        "kind": "table",
        "headers": [
          "Rasio",
          "Tahun lalu",
          "Kini",
          "Industri"
        ],
        "rows": [
          [
            "DSO",
            "39 hari",
            "58 hari",
            "40 hari"
          ],
          [
            "Inventory turnover",
            "6,0x",
            "4,1x",
            "5,8x"
          ],
          [
            "GPM",
            "34%",
            "28%",
            "33%"
          ]
        ],
        "stackOnMobile": "always"
      },
      {
        "kind": "solution-reveal",
        "title": "Kerjakan terlebih dahulu (30 poin, 30 menit)",
        "prompt": "Hitung perubahan absolut dan relatif terhadap tahun lalu dan industri. Buat tabel finding, risiko/asersi, prosedur, bukti, kesimpulan.",
        "blocks": [
          {
            "kind": "table",
            "headers": [
              "Rasio",
              "vs lalu",
              "vs industri"
            ],
            "rows": [
              [
                "DSO",
                "+19 hari; +48,72%",
                "+18 hari; +45,00%"
              ],
              [
                "Inventory turnover",
                "−1,9x; −31,67%",
                "−1,7x; −29,31%"
              ],
              [
                "GPM",
                "−6 pp; −17,65%",
                "−5 pp; −15,15%"
              ]
            ],
            "stackOnMobile": "always"
          },
          {
            "kind": "p",
            "text": "DIO = 365/turnover: 60,83 hari → 89,02 hari; industri 62,93 hari. DSO makin panjang menunjukkan risiko collectability tetapi bisa akibat perubahan terms/mix; turnover lebih rendah bisa karena slow-moving atau seasonality; margin turun dapat dipicu diskon, biaya, mix, cut-off atau salah saji."
          },
          {
            "kind": "table",
            "headers": [
              "Finding / asersi",
              "Prosedur dan bukti"
            ],
            "rows": [
              [
                "DSO naik; piutang valuation (ECL understated), revenue occurrence/cut-off bila ada penjualan prematur",
                "Aging yang direkonsiliasi, subsequent receipts dari bank ke invoice, konfirmasi, uji ECL dan credit terms, delivery/acceptance"
              ],
              [
                "Turnover turun; inventory valuation (NRV), existence bila catatan tidak andal",
                "Aging, physical count, subsequent sales price dikurangi biaya penyelesaian/penjualan, uji cost"
              ],
              [
                "GPM turun; COGS accuracy/completeness, revenue accuracy/cut-off",
                "Analisis margin per SKU, invoice dan diskon, purchase/cost records, cut-off dua arah"
              ]
            ],
            "stackOnMobile": "always"
          },
          {
            "kind": "p",
            "text": "SA315: preliminary analytics menilai risiko; SA500: cukup dan tepat; SA520: substantive analytics memerlukan ekspektasi andal dan investigasi selisih. Rasio bukan bukti langsung fraud. Tindak lanjuti bukti kontradiktif dan revisi RMM."
          },
          {
            "kind": "table",
            "headers": [
              "Rubrik latihan",
              "Poin"
            ],
            "rows": [
              [
                "6 perbandingan absolut",
                "6"
              ],
              [
                "6 perubahan relatif",
                "6"
              ],
              [
                "3 interpretasi dan asersi",
                "6"
              ],
              [
                "Prosedur dan bukti untuk 3 risiko",
                "9"
              ],
              [
                "Kesimpulan terbatas dan standar",
                "3"
              ]
            ],
            "stackOnMobile": "always"
          },
          {
            "kind": "p",
            "text": "Alternatif: kenaikan DSO dapat mengarah risiko occurrence jika ada bukti sales fiktif; jangan memaksakannya tanpa indikasi. Variasi buatan: DSO naik karena kredit baru 60 hari, aging sebagian besar belum overdue. Risiko tetap dievaluasi tetapi tidak otomatis ECL besar; cek kualitas debitur, forward-looking information dan penerimaan."
          }
        ]
      }
    ]
  },
  {
    "kind": "section",
    "title": "Workshop 3 — Audit Program Memorandum (Sub-CPMK 5)",
    "layer": "main",
    "blocks": [
      {
        "kind": "p",
        "text": "Ringkasan setia dari submission kelompok audit program memorandum yang ditemukan, dianonimkan. Perusahaan retail baru menerapkan POS dan inventory management terintegrasi. Risiko sales cut-off dan inventory existence. Rubrik dan variasi berikut dibuat untuk latihan."
      },
      {
        "kind": "solution-reveal",
        "title": "Kerjakan terlebih dahulu (40 poin, 40 menit)",
        "prompt": "Susun risk-control-assertion-procedure matrix untuk kedua risiko; bedakan walkthrough, TOC dan substantive; pilih CAATs dan dokumentasikan judgment.",
        "blocks": [
          {
            "kind": "table",
            "headers": [
              "Risiko/asersi",
              "Kontrol dan TOC",
              "Substantive / bukti"
            ],
            "rows": [
              [
                "Sales cut-off; pendapatan periode salah",
                "Posting berdasarkan transfer kontrol, lock period, review exception. Walkthrough satu transaksi; TOC test data transaksi sebelum/sesudah tutup, offline sync, perubahan tanggal tidak sah; cek konfigurasi dan change log.",
                "Ledger → bukti transfer kontrol untuk early posting; dokumen transfer → ledger untuk unrecorded/late posting; uji periode sekitar akhir tahun dan returns."
              ],
              [
                "Inventory existence; saldo fiktif/duplikasi",
                "Perpetual inventory update, count independen, reconciliation dan approval adjustment; uji sampel review, log movement, role access.",
                "Sheet-to-floor test count, rekonsiliasi hasil count ke final listing dan GL; floor-to-sheet untuk completeness; evaluasi movement sekitar count."
              ]
            ],
            "stackOnMobile": "always"
          },
          {
            "kind": "p",
            "text": "ITGC: uji akses user/admin, perubahan program yang disetujui dan diuji, backup dan interface monitoring. Desain dan implementasi ditelusuri melalui walkthrough, operating effectiveness memerlukan bukti sepanjang periode relevan. Jika ITGC gagal, reliance atas kontrol otomatis perlu ditinjau; evaluasi kontrol kompensasi dan prosedur substantif."
          },
          {
            "kind": "p",
            "text": "CAATs: test data di lingkungan aman, input normal/invalid/boundary; parallel simulation hitung ulang posting dan movement dengan logika independen dari data read-only yang direkonsiliasi; embedded audit module untuk flag backdating/gap sequence jika akses, integritas dan konfigurasi diuji. Jangan memasukkan transaksi uji ke produksi tanpa isolasi/otorisasi."
          },
          {
            "kind": "table",
            "headers": [
              "Judgment log",
              "Isi"
            ],
            "rows": [
              [
                "Finding",
                "Offline sync terlambat melewati tanggal tutup"
              ],
              [
                "Risk",
                "Cut-off; recorded date berbeda dari transfer control"
              ],
              [
                "Evidence",
                "Timestamp asli, receipt, delivery/acceptance, log perubahan dan GL"
              ],
              [
                "Judgment",
                "Tidak mengandalkan tanggal POS saja; perlu prosedur dua arah"
              ],
              [
                "Conclusion",
                "Tunda kesimpulan sampai exceptions diuji dan salah saji dievaluasi"
              ]
            ],
            "stackOnMobile": "always"
          },
          {
            "kind": "table",
            "headers": [
              "Rubrik latihan",
              "Poin"
            ],
            "rows": [
              [
                "Risiko dan asersi tepat",
                "6"
              ],
              [
                "Walkthrough dan ITGC",
                "6"
              ],
              [
                "TOC dua risiko",
                "8"
              ],
              [
                "Substantive dua arah dan count",
                "10"
              ],
              [
                "CAATs dan data reliability",
                "6"
              ],
              [
                "Judgment log dan evaluasi",
                "4"
              ]
            ],
            "stackOnMobile": "always"
          },
          {
            "kind": "p",
            "text": "Alternatif: konfirmasi barang di pihak ketiga untuk inventory jika relevan, atau prosedur alternatif sesuai SA501 jika tidak dapat menghadiri count. Variasi buatan: perubahan konfigurasi POS tengah tahun tanpa approval; uji versi sebelum/sesudah, perluas sampel dan revisi reliance; tidak otomatis disclaimer bila bukti alternatif memadai. Dasar SA230, 315, 330, 500, 501."
          }
        ]
      }
    ]
  }
];
