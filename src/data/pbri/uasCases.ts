import type { UasEssay } from './uasEssayTypes';
export const CASE_ESSAYS: UasEssay[] = [
  {
    "id": "K01",
    "category": "case",
    "topic": "Retail POS",
    "difficulty": "Komprehensif",
    "standard": "SA315/330/500/501/705",
    "minutes": 60,
    "points": 60,
    "question": "Retail baru migrasi POS; sales 12.000 juta, COGS 9.000, GPM lalu 32%; POS posting saat sync; inventory list mengandung duplicate SKU; materiality 80 juta.",
    "answer": "a. 25%; turun 7 pp. Uji mix, diskon, COGS dan cut-off; bukan bukti fraud.\nb. Revenue cut-off: posting sesuai transfer control, lock period/log; inventory existence: unique movement ID, independent count/reconciliation. ITGC akses/change relevan.\nc. Test data boundary/offline/invalid, cek ITGC/change; test review count; ledger↔transfer evidence dua arah; sheet-to-floor dan reconcile final list; parallel simulation dari ekstrak tervalidasi.\nd. 100>80; minta koreksi dan evaluasi agregat/kualitatif; jika bukti cukup dan material non-pervasive qualified. Catat data, judgment, exception, keputusan dan komunikasi.",
    "keywords": "risk; assertion; procedure; evidence; conclusion",
    "alternative": "Terima prosedur ekuivalen yang relevan dengan asersi dan sumber bukti; simpulan alternatif hanya bila asumsi dinyatakan dan konsisten.",
    "mistake": "Menetapkan fraud/opini tanpa bukti, salah arah prosedur, tidak menghubungkan asersi dengan bukti, atau double-count.",
    "rubric": "a 10 (basis 3, langkah 4, hasil/interpretasi 3); b 15 (risiko 5, asersi 5, kontrol 5); c 20 (TOC/alternatif relevan 5, substantive 10, kualitas bukti 5); d 15 (evaluasi 5, keputusan bersyarat 5, dokumentasi/komunikasi 5). Sesuaikan subkriteria dengan pertanyaan; kredit parsial untuk alasan yang tepat.",
    "parts": [
      {
        "question": "Hitung GPM dan perubahan pp, interpretasikan.",
        "answer": "25%; turun 7 pp. Uji mix, diskon, COGS dan cut-off; bukan bukti fraud.",
        "points": 10
      },
      {
        "question": "Petakan dua risiko ke akun, asersi dan kontrol.",
        "answer": "Revenue cut-off: posting sesuai transfer control, lock period/log; inventory existence: unique movement ID, independent count/reconciliation. ITGC akses/change relevan.",
        "points": 15
      },
      {
        "question": "Susun TOC dan substantive masing-masing termasuk CAATs.",
        "answer": "Test data boundary/offline/invalid, cek ITGC/change; test review count; ledger↔transfer evidence dua arah; sheet-to-floor dan reconcile final list; parallel simulation dari ekstrak tervalidasi.",
        "points": 20
      },
      {
        "question": "Jika overstatement inventory diketahui 100 juta dan tidak pervasive, tidak dikoreksi, apa laporan dan log?",
        "answer": "100>80; minta koreksi dan evaluasi agregat/kualitatif; jika bukti cukup dan material non-pervasive qualified. Catat data, judgment, exception, keputusan dan komunikasi.",
        "points": 15
      }
    ]
  },
  {
    "id": "K02",
    "category": "case",
    "topic": "Manufacturing slow-moving stock",
    "difficulty": "Komprehensif",
    "standard": "SA315/500/501/540/450",
    "minutes": 60,
    "points": 60,
    "question": "Produsen: COGS 6.000 juta, inventory awal 1.000 akhir 2.000; industri turnover 6x; 500 unit rusak cost 0,4 juta, NRV 0,25 juta; materiality 100 juta; count oleh staf gudang.",
    "answer": "a. Rata-rata 1.500, turnover 4x, DIO 91,25 vs 60,83 hari, lebih 30,42 hari; risiko slow-moving.\nb. 500×(0,4−0,25)=75 juta; inventory valuation, COGS/expense understated. Count oleh custody menimbulkan existence/completeness risk.\nc. Uji independent count/review jika ada, damage tagging dan NRV review; hadir count, dua arah test count, reconcile GL; subsequent sales net selling costs, test cost/aging.\nd. Total 115 juta >100, evaluasi sifat/pervasiveness, minta koreksi; jika diketahui material non-pervasive qualified, pervasive adverse. Catat evidence dan komunikasi.",
    "keywords": "risk; assertion; procedure; evidence; conclusion",
    "alternative": "Terima prosedur ekuivalen yang relevan dengan asersi dan sumber bukti; simpulan alternatif hanya bila asumsi dinyatakan dan konsisten.",
    "mistake": "Menetapkan fraud/opini tanpa bukti, salah arah prosedur, tidak menghubungkan asersi dengan bukti, atau double-count.",
    "rubric": "a 10 (basis 3, langkah 4, hasil/interpretasi 3); b 15 (risiko 5, asersi 5, kontrol 5); c 20 (TOC/alternatif relevan 5, substantive 10, kualitas bukti 5); d 15 (evaluasi 5, keputusan bersyarat 5, dokumentasi/komunikasi 5). Sesuaikan subkriteria dengan pertanyaan; kredit parsial untuk alasan yang tepat.",
    "parts": [
      {
        "question": "Hitung turnover dan DIO vs industri.",
        "answer": "Rata-rata 1.500, turnover 4x, DIO 91,25 vs 60,83 hari, lebih 30,42 hari; risiko slow-moving.",
        "points": 10
      },
      {
        "question": "Hitung write-down dan petakan risiko.",
        "answer": "500×(0,4−0,25)=75 juta; inventory valuation, COGS/expense understated. Count oleh custody menimbulkan existence/completeness risk.",
        "points": 15
      },
      {
        "question": "Rancang TOC dan substantive.",
        "answer": "Uji independent count/review jika ada, damage tagging dan NRV review; hadir count, dua arah test count, reconcile GL; subsequent sales net selling costs, test cost/aging.",
        "points": 20
      },
      {
        "question": "Ada salah saji lain searah 40 juta; manajemen menolak koreksi. Kesimpulan?",
        "answer": "Total 115 juta >100, evaluasi sifat/pervasiveness, minta koreksi; jika diketahui material non-pervasive qualified, pervasive adverse. Catat evidence dan komunikasi.",
        "points": 15
      }
    ]
  },
  {
    "id": "K03",
    "category": "case",
    "topic": "Bank credit portfolio",
    "difficulty": "Komprehensif",
    "standard": "SA315/540/505/330",
    "minutes": 60,
    "points": 60,
    "question": "Bank: kredit current 1.000 juta loss 1%, overdue 400 juta loss 8%, default 100 juta loss 60%; ECL tercatat 75 juta. Credit officer menginisiasi dan approve; model macroeconomic stale.",
    "answer": "a. 10+32+60=102 juta; allowance kurang 27 juta dan kredit net over. Model hanya asumsi kasus.\nb. Loan valuation dan occurrence/rights, konflik wewenang; independent credit approval dan model governance/validation; macro forecast stale meningkatkan estimation uncertainty.\nc. TOC approval, model change governance; sample loan files, subsequent collections, collateral dan confirmation bila relevan; uji staging, macro scenario, data completeness, recalculation; ahli jika perlu.\nd. Di bawah overall bukan otomatis immaterial; dampak covenant/capital regulation dan bias, agregasi, koreksi, governance; opini tergantung material/pervasive dan bukti.",
    "keywords": "risk; assertion; procedure; evidence; conclusion",
    "alternative": "Terima prosedur ekuivalen yang relevan dengan asersi dan sumber bukti; simpulan alternatif hanya bila asumsi dinyatakan dan konsisten.",
    "mistake": "Menetapkan fraud/opini tanpa bukti, salah arah prosedur, tidak menghubungkan asersi dengan bukti, atau double-count.",
    "rubric": "a 10 (basis 3, langkah 4, hasil/interpretasi 3); b 15 (risiko 5, asersi 5, kontrol 5); c 20 (TOC/alternatif relevan 5, substantive 10, kualitas bukti 5); d 15 (evaluasi 5, keputusan bersyarat 5, dokumentasi/komunikasi 5). Sesuaikan subkriteria dengan pertanyaan; kredit parsial untuk alasan yang tepat.",
    "parts": [
      {
        "question": "Hitung ECL model dan gap.",
        "answer": "10+32+60=102 juta; allowance kurang 27 juta dan kredit net over. Model hanya asumsi kasus.",
        "points": 10
      },
      {
        "question": "Analisis RMM dan kontrol.",
        "answer": "Loan valuation dan occurrence/rights, konflik wewenang; independent credit approval dan model governance/validation; macro forecast stale meningkatkan estimation uncertainty.",
        "points": 15
      },
      {
        "question": "Rancang bukti dan respons.",
        "answer": "TOC approval, model change governance; sample loan files, subsequent collections, collateral dan confirmation bila relevan; uji staging, macro scenario, data completeness, recalculation; ahli jika perlu.",
        "points": 20
      },
      {
        "question": "Materiality 40 juta; gap 27 juta, direksi sengaja mempertahankan target modal. Kesimpulan?",
        "answer": "Di bawah overall bukan otomatis immaterial; dampak covenant/capital regulation dan bias, agregasi, koreksi, governance; opini tergantung material/pervasive dan bukti.",
        "points": 15
      }
    ]
  },
  {
    "id": "K04",
    "category": "case",
    "topic": "Construction revenue",
    "difficulty": "Komprehensif",
    "standard": "SA315/240/330/540/705",
    "minutes": 60,
    "points": 60,
    "question": "Kontrak memenuhi pengakuan over time; harga tetap 1.500 juta, cost incurred 600 juta, estimated total cost 1.200 juta (cost-to-cost faithful), revenue tercatat 950 juta; bonus berdasarkan profit; engineer certificate belum ada.",
    "answer": "a. 600/1.200=50%; revenue 750 juta; overstatement 200 juta, sebelum faktor lain.\nb. Pressure bonus, opportunity estimasi tanpa review; revenue accuracy/occurrence, contract asset valuation; independent project review dan certified progress, budget governance.\nc. Uji approval budget/certification; inspeksi site/engineer evidence, kontrak, actual costs dan cost-to-complete, recalculation, subsequent cost dan estimate bias; uji jurnal override.\nd. Known 200>150; minta koreksi, jika ditolak dan pervasive adverse; EOM tidak mengganti modifikasi. Jika evidence tidak cukup, evaluasi potential effects terpisah.",
    "keywords": "risk; assertion; procedure; evidence; conclusion",
    "alternative": "Terima prosedur ekuivalen yang relevan dengan asersi dan sumber bukti; simpulan alternatif hanya bila asumsi dinyatakan dan konsisten.",
    "mistake": "Menetapkan fraud/opini tanpa bukti, salah arah prosedur, tidak menghubungkan asersi dengan bukti, atau double-count.",
    "rubric": "a 10 (basis 3, langkah 4, hasil/interpretasi 3); b 15 (risiko 5, asersi 5, kontrol 5); c 20 (TOC/alternatif relevan 5, substantive 10, kualitas bukti 5); d 15 (evaluasi 5, keputusan bersyarat 5, dokumentasi/komunikasi 5). Sesuaikan subkriteria dengan pertanyaan; kredit parsial untuk alasan yang tepat.",
    "parts": [
      {
        "question": "Hitung progress dan revenue sesuai asumsi.",
        "answer": "600/1.200=50%; revenue 750 juta; overstatement 200 juta, sebelum faktor lain.",
        "points": 10
      },
      {
        "question": "Tentukan fraud risk, asersi, kontrol.",
        "answer": "Pressure bonus, opportunity estimasi tanpa review; revenue accuracy/occurrence, contract asset valuation; independent project review dan certified progress, budget governance.",
        "points": 15
      },
      {
        "question": "Susun prosedur audit atas estimasi dan kontrol.",
        "answer": "Uji approval budget/certification; inspeksi site/engineer evidence, kontrak, actual costs dan cost-to-complete, recalculation, subsequent cost dan estimate bias; uji jurnal override.",
        "points": 20
      },
      {
        "question": "Jika materiality 150 juta dan salah saji pervasive menurut fakta tambahan, laporan?",
        "answer": "Known 200>150; minta koreksi, jika ditolak dan pervasive adverse; EOM tidak mengganti modifikasi. Jika evidence tidak cukup, evaluasi potential effects terpisah.",
        "points": 15
      }
    ]
  },
  {
    "id": "K05",
    "category": "case",
    "topic": "E-commerce settlement",
    "difficulty": "Komprehensif",
    "standard": "SA315/330/500/505",
    "minutes": 60,
    "points": 60,
    "question": "Platform: gross customer collections 5.000 juta, merchant share 4.500 juta, refunds 100 juta dari bagian platform, settlement belum direkonsiliasi. Asumsi platform agent, fee net refund. Ledger revenue 5.000 juta.",
    "answer": "a. 5.000−4.500−100=400 juta; revenue overstated 4.600 juta. Validasi kontrak/principal-agent dan refund basis.\nb. Revenue classification/accuracy dan payable completeness; settlement reconciliation, contract review; refund approval dan order ID link.\nc. Uji review reconciliation/refund approvals; konfirmasi processor/merchant, reconcile gross fee net, contracts, sample refunds; analytics duplicate/refund without order pada data validated.\nd. Evaluasi pervasiveness berdasarkan laporan dan disclosure, bukan nominal saja; known material pervasive adverse, non-pervasive qualified. Dokumentasikan komunikasi.",
    "keywords": "risk; assertion; procedure; evidence; conclusion",
    "alternative": "Terima prosedur ekuivalen yang relevan dengan asersi dan sumber bukti; simpulan alternatif hanya bila asumsi dinyatakan dan konsisten.",
    "mistake": "Menetapkan fraud/opini tanpa bukti, salah arah prosedur, tidak menghubungkan asersi dengan bukti, atau double-count.",
    "rubric": "a 10 (basis 3, langkah 4, hasil/interpretasi 3); b 15 (risiko 5, asersi 5, kontrol 5); c 20 (TOC/alternatif relevan 5, substantive 10, kualitas bukti 5); d 15 (evaluasi 5, keputusan bersyarat 5, dokumentasi/komunikasi 5). Sesuaikan subkriteria dengan pertanyaan; kredit parsial untuk alasan yang tepat.",
    "parts": [
      {
        "question": "Hitung revenue berdasarkan asumsi dan gap.",
        "answer": "5.000−4.500−100=400 juta; revenue overstated 4.600 juta. Validasi kontrak/principal-agent dan refund basis.",
        "points": 10
      },
      {
        "question": "Petakan risiko dan kontrol.",
        "answer": "Revenue classification/accuracy dan payable completeness; settlement reconciliation, contract review; refund approval dan order ID link.",
        "points": 15
      },
      {
        "question": "TOC, substantive dan ADA.",
        "answer": "Uji review reconciliation/refund approvals; konfirmasi processor/merchant, reconcile gross fee net, contracts, sample refunds; analytics duplicate/refund without order pada data validated.",
        "points": 20
      },
      {
        "question": "Jika manajemen menolak koreksi dan akun revenue substansial, apa keputusan?",
        "answer": "Evaluasi pervasiveness berdasarkan laporan dan disclosure, bukan nominal saja; known material pervasive adverse, non-pervasive qualified. Dokumentasikan komunikasi.",
        "points": 15
      }
    ]
  },
  {
    "id": "K06",
    "category": "case",
    "topic": "Logistics liquidity",
    "difficulty": "Komprehensif",
    "standard": "SA315/520/570/705",
    "minutes": 60,
    "points": 60,
    "question": "Logistik: CA 900, CL 600 (juta); utang 300 jatuh tempo 2 bulan ternyata diklasifikasi non-current; arus kas proyeksi negatif, refinancing belum disepakati.",
    "answer": "a. 1,50x → 1,00x (900/900); likuiditas lebih lemah.\nb. Debt classification dan completeness disclosure, going concern; review maturity/covenant, cash forecast dan board oversight; nilai FS-level risk.\nc. Periksa kontrak/maturity, konfirmasi lender, subsequent payments, forecast input, sensitivity, correspondence refinancing dan management plans; uji review controls.\nd. Basis tidak tepat adverse; basis tepat dengan material uncertainty disclosed adequate unmodified dengan bagian khusus; disclosure inadequate qualified/adverse berdasarkan pervasiveness.",
    "keywords": "risk; assertion; procedure; evidence; conclusion",
    "alternative": "Terima prosedur ekuivalen yang relevan dengan asersi dan sumber bukti; simpulan alternatif hanya bila asumsi dinyatakan dan konsisten.",
    "mistake": "Menetapkan fraud/opini tanpa bukti, salah arah prosedur, tidak menghubungkan asersi dengan bukti, atau double-count.",
    "rubric": "a 10 (basis 3, langkah 4, hasil/interpretasi 3); b 15 (risiko 5, asersi 5, kontrol 5); c 20 (TOC/alternatif relevan 5, substantive 10, kualitas bukti 5); d 15 (evaluasi 5, keputusan bersyarat 5, dokumentasi/komunikasi 5). Sesuaikan subkriteria dengan pertanyaan; kredit parsial untuk alasan yang tepat.",
    "parts": [
      {
        "question": "Hitung current ratio sebelum dan sesudah koreksi.",
        "answer": "1,50x → 1,00x (900/900); likuiditas lebih lemah.",
        "points": 10
      },
      {
        "question": "Risiko dan kontrol.",
        "answer": "Debt classification dan completeness disclosure, going concern; review maturity/covenant, cash forecast dan board oversight; nilai FS-level risk.",
        "points": 15
      },
      {
        "question": "Rancang bukti.",
        "answer": "Periksa kontrak/maturity, konfirmasi lender, subsequent payments, forecast input, sensitivity, correspondence refinancing dan management plans; uji review controls.",
        "points": 20
      },
      {
        "question": "Jelaskan laporan dalam tiga kondisi basis/disclosure.",
        "answer": "Basis tidak tepat adverse; basis tepat dengan material uncertainty disclosed adequate unmodified dengan bagian khusus; disclosure inadequate qualified/adverse berdasarkan pervasiveness.",
        "points": 15
      }
    ]
  },
  {
    "id": "K07",
    "category": "case",
    "topic": "SaaS subscriptions",
    "difficulty": "Komprehensif",
    "standard": "SA315/330/500/450",
    "minutes": 60,
    "points": 60,
    "question": "SaaS menerima 240 juta pada 1 Oktober untuk jasa 12 bulan hingga September berikut; seluruh dicatat revenue, service merata. Sistem billing terpisah dari GL, manual override.",
    "answer": "a. 3/12×240=60 juta revenue; liability 180 juta; revenue over 180 dan liability under 180 adalah efek satu salah saji, bukan 360.\nb. Revenue cut-off/accuracy dan contract liability completeness; automated schedule, reconciliation, authorized override, ITGC.\nc. Test schedule boundary dan access/change; reconcile billing to GL; contracts, service dates, independently recalc earned/unearned; validate extraction, investigate exceptions.\nd. Koreksi 180, evaluasi seluruh residual/disclosure dan bukti; jika cukup dan tidak ada material misstatement unmodified. Dokumentasikan koreksi dan deficiency bila signifikan.",
    "keywords": "risk; assertion; procedure; evidence; conclusion",
    "alternative": "Terima prosedur ekuivalen yang relevan dengan asersi dan sumber bukti; simpulan alternatif hanya bila asumsi dinyatakan dan konsisten.",
    "mistake": "Menetapkan fraud/opini tanpa bukti, salah arah prosedur, tidak menghubungkan asersi dengan bukti, atau double-count.",
    "rubric": "a 10 (basis 3, langkah 4, hasil/interpretasi 3); b 15 (risiko 5, asersi 5, kontrol 5); c 20 (TOC/alternatif relevan 5, substantive 10, kualitas bukti 5); d 15 (evaluasi 5, keputusan bersyarat 5, dokumentasi/komunikasi 5). Sesuaikan subkriteria dengan pertanyaan; kredit parsial untuk alasan yang tepat.",
    "parts": [
      {
        "question": "Hitung revenue dan contract liability 31 Des.",
        "answer": "3/12×240=60 juta revenue; liability 180 juta; revenue over 180 dan liability under 180 adalah efek satu salah saji, bukan 360.",
        "points": 10
      },
      {
        "question": "Petakan risiko dan kontrol.",
        "answer": "Revenue cut-off/accuracy dan contract liability completeness; automated schedule, reconciliation, authorized override, ITGC.",
        "points": 15
      },
      {
        "question": "Rancang TOC, substantive dan parallel simulation.",
        "answer": "Test schedule boundary dan access/change; reconcile billing to GL; contracts, service dates, independently recalc earned/unearned; validate extraction, investigate exceptions.",
        "points": 20
      },
      {
        "question": "Materiality 120; setelah koreksi tidak ada residual material. Opini?",
        "answer": "Koreksi 180, evaluasi seluruh residual/disclosure dan bukti; jika cukup dan tidak ada material misstatement unmodified. Dokumentasikan koreksi dan deficiency bila signifikan.",
        "points": 15
      }
    ]
  },
  {
    "id": "K08",
    "category": "case",
    "topic": "Payroll fraud indicators",
    "difficulty": "Komprehensif",
    "standard": "SA240/315/330/500",
    "minutes": 60,
    "points": 60,
    "question": "Payroll: 80 pegawai × 5 juta × 12; actual 5.100 juta. Toleransi analytical 150 juta. HR tidak menghapus leavers; supervisor menyetujui lembur sendiri.",
    "answer": "a. 4.800 juta; 300 juta di atas, 6,25%; melebihi toleransi. Investigasi hiring/bonus/overtime/ghosts.\nb. Opportunity akses HR dan self-approval; payroll occurrence/accuracy, cash; deactivate leavers, independent overtime approval, reconciliation bank.\nc. Uji leaver processing dan approvals; match employee master dengan HR, bank accounts, timesheets; duplicate bank ID/late leavers, validate population, konfirmasi/inspect exceptions.\nd. Minta koreksi/recovery, evaluasi kualitatif fraud, kemungkinan meluas, override, komunikasi pihak tepat dan governance; revisi RMM, opini tergantung semua bukti.",
    "keywords": "risk; assertion; procedure; evidence; conclusion",
    "alternative": "Terima prosedur ekuivalen yang relevan dengan asersi dan sumber bukti; simpulan alternatif hanya bila asumsi dinyatakan dan konsisten.",
    "mistake": "Menetapkan fraud/opini tanpa bukti, salah arah prosedur, tidak menghubungkan asersi dengan bukti, atau double-count.",
    "rubric": "a 10 (basis 3, langkah 4, hasil/interpretasi 3); b 15 (risiko 5, asersi 5, kontrol 5); c 20 (TOC/alternatif relevan 5, substantive 10, kualitas bukti 5); d 15 (evaluasi 5, keputusan bersyarat 5, dokumentasi/komunikasi 5). Sesuaikan subkriteria dengan pertanyaan; kredit parsial untuk alasan yang tepat.",
    "parts": [
      {
        "question": "Hitung expected dan gap, interpretasi.",
        "answer": "4.800 juta; 300 juta di atas, 6,25%; melebihi toleransi. Investigasi hiring/bonus/overtime/ghosts.",
        "points": 10
      },
      {
        "question": "Petakan fraud risk dan kontrol.",
        "answer": "Opportunity akses HR dan self-approval; payroll occurrence/accuracy, cash; deactivate leavers, independent overtime approval, reconciliation bank.",
        "points": 15
      },
      {
        "question": "Prosedur dan ADA.",
        "answer": "Uji leaver processing dan approvals; match employee master dengan HR, bank accounts, timesheets; duplicate bank ID/late leavers, validate population, konfirmasi/inspect exceptions.",
        "points": 20
      },
      {
        "question": "Apa langkah jika ditemukan pembayaran ghost 90 juta dan materiality 100?",
        "answer": "Minta koreksi/recovery, evaluasi kualitatif fraud, kemungkinan meluas, override, komunikasi pihak tepat dan governance; revisi RMM, opini tergantung semua bukti.",
        "points": 15
      }
    ]
  },
  {
    "id": "K09",
    "category": "case",
    "topic": "Procurement kickback risk",
    "difficulty": "Komprehensif",
    "standard": "SA240/315/330/550",
    "minutes": 60,
    "points": 60,
    "question": "Pembelian: 60 transaksi approval sampel, 9 tidak ada; tolerable rate 5%; vendor bank account sama dengan pegawai, invoice tanpa receiving report.",
    "answer": "a. 9/60=15% >5%; investigasi penyebab, sampling risk; tidak otomatis 15% salah saji uang.\nb. Purchase occurrence/accuracy dan cash misappropriation; conflict/related party disclosure, dual vendor approval/callback, three-way match, independent review.\nc. Uji vendor changes, approvals, matching; verify vendor ownership/bank, contract, receipt, price, payments; ADA duplicate bank accounts validated, investigate legit shared accounts.\nd. Skeptisisme, perluas override/unusual transactions, komunikasi tingkat governance yang tidak terlibat, legal/professional obligations, dokumentasi; jangan tuduh pidana tanpa bukti.",
    "keywords": "risk; assertion; procedure; evidence; conclusion",
    "alternative": "Terima prosedur ekuivalen yang relevan dengan asersi dan sumber bukti; simpulan alternatif hanya bila asumsi dinyatakan dan konsisten.",
    "mistake": "Menetapkan fraud/opini tanpa bukti, salah arah prosedur, tidak menghubungkan asersi dengan bukti, atau double-count.",
    "rubric": "a 10 (basis 3, langkah 4, hasil/interpretasi 3); b 15 (risiko 5, asersi 5, kontrol 5); c 20 (TOC/alternatif relevan 5, substantive 10, kualitas bukti 5); d 15 (evaluasi 5, keputusan bersyarat 5, dokumentasi/komunikasi 5). Sesuaikan subkriteria dengan pertanyaan; kredit parsial untuk alasan yang tepat.",
    "parts": [
      {
        "question": "Hitung observed deviation dan evaluasi.",
        "answer": "9/60=15% >5%; investigasi penyebab, sampling risk; tidak otomatis 15% salah saji uang.",
        "points": 10
      },
      {
        "question": "Risiko dan kontrol.",
        "answer": "Purchase occurrence/accuracy dan cash misappropriation; conflict/related party disclosure, dual vendor approval/callback, three-way match, independent review.",
        "points": 15
      },
      {
        "question": "Rancang TOC dan substantive.",
        "answer": "Uji vendor changes, approvals, matching; verify vendor ownership/bank, contract, receipt, price, payments; ADA duplicate bank accounts validated, investigate legit shared accounts.",
        "points": 20
      },
      {
        "question": "Evaluasi jika manajemen terlibat, tetapi bukti belum final.",
        "answer": "Skeptisisme, perluas override/unusual transactions, komunikasi tingkat governance yang tidak terlibat, legal/professional obligations, dokumentasi; jangan tuduh pidana tanpa bukti.",
        "points": 15
      }
    ]
  },
  {
    "id": "K10",
    "category": "case",
    "topic": "Legal provisions",
    "difficulty": "Komprehensif",
    "standard": "SA501/540/450/705",
    "minutes": 60,
    "points": 60,
    "question": "Gugatan legal counsel: kewajiban kini probable, estimasi terbaik 250 juta; belum tercatat. Salah saji lain 35 juta independen, searah laba; overall 50 juta.",
    "answer": "a. 250+35=285 juta, 5,7x threshold; asumsi tidak overlap.\nb. Liability completeness/valuation dan disclosure; present obligation dari past event, probable outflow, reliable estimate terpenuhi sesuai fakta; legal register dan periodic review.\nc. Legal correspondence, minutes, legal expenses, direct lawyer communication sesuai SA501, evaluate estimate assumptions and subsequent events; uji legal register review, minta koreksi.\nd. Known qualified; limitation setelah alternatif qualified jika potential material non-pervasive, disclaimer jika pervasive; EOM bukan pengganti.",
    "keywords": "risk; assertion; procedure; evidence; conclusion",
    "alternative": "Terima prosedur ekuivalen yang relevan dengan asersi dan sumber bukti; simpulan alternatif hanya bila asumsi dinyatakan dan konsisten.",
    "mistake": "Menetapkan fraud/opini tanpa bukti, salah arah prosedur, tidak menghubungkan asersi dengan bukti, atau double-count.",
    "rubric": "a 10 (basis 3, langkah 4, hasil/interpretasi 3); b 15 (risiko 5, asersi 5, kontrol 5); c 20 (TOC/alternatif relevan 5, substantive 10, kualitas bukti 5); d 15 (evaluasi 5, keputusan bersyarat 5, dokumentasi/komunikasi 5). Sesuaikan subkriteria dengan pertanyaan; kredit parsial untuk alasan yang tepat.",
    "parts": [
      {
        "question": "Hitung aggregate dan perbandingan.",
        "answer": "250+35=285 juta, 5,7x threshold; asumsi tidak overlap.",
        "points": 10
      },
      {
        "question": "Asersi, kriteria provisi, kontrol.",
        "answer": "Liability completeness/valuation dan disclosure; present obligation dari past event, probable outflow, reliable estimate terpenuhi sesuai fakta; legal register dan periodic review.",
        "points": 15
      },
      {
        "question": "Rancang evidence dan response.",
        "answer": "Legal correspondence, minutes, legal expenses, direct lawyer communication sesuai SA501, evaluate estimate assumptions and subsequent events; uji legal register review, minta koreksi.",
        "points": 20
      },
      {
        "question": "Manajemen menolak, bukti cukup, misstatement material non-pervasive; bila bukti legal tidak cukup bagaimana?",
        "answer": "Known qualified; limitation setelah alternatif qualified jika potential material non-pervasive, disclaimer jika pervasive; EOM bukan pengganti.",
        "points": 15
      }
    ]
  },
  {
    "id": "K11",
    "category": "case",
    "topic": "Fixed assets capitalization",
    "difficulty": "Komprehensif",
    "standard": "SA315/500/450",
    "minutes": 60,
    "points": 60,
    "question": "PPE: Rp120 juta repairs rutin dikapitalisasi awal tahun, disusutkan 10% garis lurus satu tahun; tidak ada residual. Aset lama dijual tapi masih di register.",
    "answer": "a. Depreciation 12; net PPE over 108; expense net understated 108, profit over 108.\nb. Valuation/classification dan existence disposal; capex policy approval, register reconciliation dan disposal authorization.\nc. Uji capitalization approvals dan disposal update; invoices/description, inspect assets, recalc depreciation, sale contracts/receipts, trace disposal ke GL.\nd. 108>90; aggregate tanpa double-count, minta koreksi, qualified bila material non-pervasive dan bukti cukup; dokumentasikan.",
    "keywords": "risk; assertion; procedure; evidence; conclusion",
    "alternative": "Terima prosedur ekuivalen yang relevan dengan asersi dan sumber bukti; simpulan alternatif hanya bila asumsi dinyatakan dan konsisten.",
    "mistake": "Menetapkan fraud/opini tanpa bukti, salah arah prosedur, tidak menghubungkan asersi dengan bukti, atau double-count.",
    "rubric": "a 10 (basis 3, langkah 4, hasil/interpretasi 3); b 15 (risiko 5, asersi 5, kontrol 5); c 20 (TOC/alternatif relevan 5, substantive 10, kualitas bukti 5); d 15 (evaluasi 5, keputusan bersyarat 5, dokumentasi/komunikasi 5). Sesuaikan subkriteria dengan pertanyaan; kredit parsial untuk alasan yang tepat.",
    "parts": [
      {
        "question": "Hitung net PPE dan profit misstatement dari repairs, abaikan pajak.",
        "answer": "Depreciation 12; net PPE over 108; expense net understated 108, profit over 108.",
        "points": 10
      },
      {
        "question": "Risiko dan kontrol.",
        "answer": "Valuation/classification dan existence disposal; capex policy approval, register reconciliation dan disposal authorization.",
        "points": 15
      },
      {
        "question": "TOC/substantive.",
        "answer": "Uji capitalization approvals dan disposal update; invoices/description, inspect assets, recalc depreciation, sale contracts/receipts, trace disposal ke GL.",
        "points": 20
      },
      {
        "question": "Jika materiality 90 dan diketahui non-pervasive, koreksi ditolak?",
        "answer": "108>90; aggregate tanpa double-count, minta koreksi, qualified bila material non-pervasive dan bukti cukup; dokumentasikan.",
        "points": 15
      }
    ]
  },
  {
    "id": "K12",
    "category": "case",
    "topic": "IT migration risk",
    "difficulty": "Komprehensif",
    "standard": "SA315/330/500",
    "minutes": 60,
    "points": 60,
    "question": "ERP migrasi: legacy receivables 2.500 juta, new ledger 2.420 juta; 80 juta unmapped. Admin vendor masih aktif, no signed migration reconciliation; AR target 5%, IR 80%, CR semula 50% lalu 90%.",
    "answer": "a. Gap 80 juta; DR 12,5% → 0,05/(0,8×0,9)=6,94%.\nb. Completeness/accuracy receivables, access/change risk; signed migration tie-out, exception handling, role removal, monitored privileged access.\nc. Read-only old/new exports, count/value/field reconciliation, mapping check, trace unmapped records, confirmations/subsequent receipts; test approved change, access logs, independent review.\nd. Tidak. Evaluasi known/potential misstatement setelah alternatif, residual dan pervasiveness. Revisi reliance dan dokumentasi; opini tergantung hasil.",
    "keywords": "risk; assertion; procedure; evidence; conclusion",
    "alternative": "Terima prosedur ekuivalen yang relevan dengan asersi dan sumber bukti; simpulan alternatif hanya bila asumsi dinyatakan dan konsisten.",
    "mistake": "Menetapkan fraud/opini tanpa bukti, salah arah prosedur, tidak menghubungkan asersi dengan bukti, atau double-count.",
    "rubric": "a 10 (basis 3, langkah 4, hasil/interpretasi 3); b 15 (risiko 5, asersi 5, kontrol 5); c 20 (TOC/alternatif relevan 5, substantive 10, kualitas bukti 5); d 15 (evaluasi 5, keputusan bersyarat 5, dokumentasi/komunikasi 5). Sesuaikan subkriteria dengan pertanyaan; kredit parsial untuk alasan yang tepat.",
    "parts": [
      {
        "question": "Hitung gap dan DR sebelum/sesudah.",
        "answer": "Gap 80 juta; DR 12,5% → 0,05/(0,8×0,9)=6,94%.",
        "points": 10
      },
      {
        "question": "Petakan risiko dan ITGC.",
        "answer": "Completeness/accuracy receivables, access/change risk; signed migration tie-out, exception handling, role removal, monitored privileged access.",
        "points": 15
      },
      {
        "question": "Rancang CAAT dan substantive.",
        "answer": "Read-only old/new exports, count/value/field reconciliation, mapping check, trace unmapped records, confirmations/subsequent receipts; test approved change, access logs, independent review.",
        "points": 20
      },
      {
        "question": "Jika data hilang tetapi bukti alternatif cukup, apakah disclaimer otomatis?",
        "answer": "Tidak. Evaluasi known/potential misstatement setelah alternatif, residual dan pervasiveness. Revisi reliance dan dokumentasi; opini tergantung hasil.",
        "points": 15
      }
    ]
  },
  {
    "id": "K13",
    "category": "case",
    "topic": "Cash and bank reconciliation",
    "difficulty": "Komprehensif",
    "standard": "SA500/505/330/450",
    "minutes": 60,
    "points": 60,
    "question": "Bank statement 1.000 juta, deposit in transit 90, outstanding cheque 140; GL 990; bank charge 40 belum dibukukan. Cashier melakukan rekonsiliasi sendiri.",
    "answer": "a. Bank 1.000+90−140=950; GL 990−40=950; catat bank charge 40.\nb. Cash existence/completeness/accuracy dan segregation weakness; independent reconciliation and review, bank access controls.\nc. Uji signed review/exception resolution; auditor-controlled bank confirmation, independently reperform reconciliation, subsequent clearance, trace unusual transfers, bank charge invoice.\nd. Investigasi asal rekonsiliasi dan ledger effects, jangan otomatis menambah 140 tanpa bukti; perluas kiting/override testing, koreksi sesuai fakta, komunikasi dan materiality evaluation.",
    "keywords": "risk; assertion; procedure; evidence; conclusion",
    "alternative": "Terima prosedur ekuivalen yang relevan dengan asersi dan sumber bukti; simpulan alternatif hanya bila asumsi dinyatakan dan konsisten.",
    "mistake": "Menetapkan fraud/opini tanpa bukti, salah arah prosedur, tidak menghubungkan asersi dengan bukti, atau double-count.",
    "rubric": "a 10 (basis 3, langkah 4, hasil/interpretasi 3); b 15 (risiko 5, asersi 5, kontrol 5); c 20 (TOC/alternatif relevan 5, substantive 10, kualitas bukti 5); d 15 (evaluasi 5, keputusan bersyarat 5, dokumentasi/komunikasi 5). Sesuaikan subkriteria dengan pertanyaan; kredit parsial untuk alasan yang tepat.",
    "parts": [
      {
        "question": "Hitung adjusted balances.",
        "answer": "Bank 1.000+90−140=950; GL 990−40=950; catat bank charge 40.",
        "points": 10
      },
      {
        "question": "Risiko dan kontrol.",
        "answer": "Cash existence/completeness/accuracy dan segregation weakness; independent reconciliation and review, bank access controls.",
        "points": 15
      },
      {
        "question": "TOC dan substantive.",
        "answer": "Uji signed review/exception resolution; auditor-controlled bank confirmation, independently reperform reconciliation, subsequent clearance, trace unusual transfers, bank charge invoice.",
        "points": 20
      },
      {
        "question": "Jika cek outstanding 140 ternyata fiktif dan tidak pernah diterbitkan, apa tindakan?",
        "answer": "Investigasi asal rekonsiliasi dan ledger effects, jangan otomatis menambah 140 tanpa bukti; perluas kiting/override testing, koreksi sesuai fakta, komunikasi dan materiality evaluation.",
        "points": 15
      }
    ]
  },
  {
    "id": "K14",
    "category": "case",
    "topic": "Inventory consignment",
    "difficulty": "Komprehensif",
    "standard": "SA315/501/500",
    "minutes": 60,
    "points": 60,
    "question": "Retail inventory Rp1.200 juta termasuk barang konsinyasi milik supplier Rp200 juta, dan barang milik sendiri di pihak ketiga Rp150 juta belum tercatat; kedua item independen, cost basis diberikan.",
    "answer": "a. Over 200, under 150; gross 350, net over 50 juta. Jangan hanya net dalam evaluasi.\nb. Rights and obligations untuk consignment, completeness untuk offsite stock; ownership tags, third-party reconciliation, contract review.\nc. Uji reconciliation/contract review; inspect agreement, physically count/tag consigned goods, confirm offsite stock, alternative procedures if needed, reconcile final listing and GL.\nd. Tidak; evaluasi individual 200 dan 150, akun/presentation, nature dan agregat, tidak offset otomatis; minta koreksi, opini tergantung residual/pervasiveness.",
    "keywords": "risk; assertion; procedure; evidence; conclusion",
    "alternative": "Terima prosedur ekuivalen yang relevan dengan asersi dan sumber bukti; simpulan alternatif hanya bila asumsi dinyatakan dan konsisten.",
    "mistake": "Menetapkan fraud/opini tanpa bukti, salah arah prosedur, tidak menghubungkan asersi dengan bukti, atau double-count.",
    "rubric": "a 10 (basis 3, langkah 4, hasil/interpretasi 3); b 15 (risiko 5, asersi 5, kontrol 5); c 20 (TOC/alternatif relevan 5, substantive 10, kualitas bukti 5); d 15 (evaluasi 5, keputusan bersyarat 5, dokumentasi/komunikasi 5). Sesuaikan subkriteria dengan pertanyaan; kredit parsial untuk alasan yang tepat.",
    "parts": [
      {
        "question": "Hitung gross dan net inventory misstatement.",
        "answer": "Over 200, under 150; gross 350, net over 50 juta. Jangan hanya net dalam evaluasi.",
        "points": 10
      },
      {
        "question": "Asersi dan kontrol.",
        "answer": "Rights and obligations untuk consignment, completeness untuk offsite stock; ownership tags, third-party reconciliation, contract review.",
        "points": 15
      },
      {
        "question": "TOC dan substantive.",
        "answer": "Uji reconciliation/contract review; inspect agreement, physically count/tag consigned goods, confirm offsite stock, alternative procedures if needed, reconcile final listing and GL.",
        "points": 20
      },
      {
        "question": "Overall 100; net 50. Apakah pasti immaterial?",
        "answer": "Tidak; evaluasi individual 200 dan 150, akun/presentation, nature dan agregat, tidak offset otomatis; minta koreksi, opini tergantung residual/pervasiveness.",
        "points": 15
      }
    ]
  },
  {
    "id": "K15",
    "category": "case",
    "topic": "Audit evidence limitation",
    "difficulty": "Komprehensif",
    "standard": "SA500/501/705/230",
    "minutes": 60,
    "points": 60,
    "question": "Distributor: kebakaran sebelum audit menghancurkan dokumen inventory. Saldo 45% total assets, materiality 70 juta; tidak bisa hadir count. Manajemen punya spreadsheet tak tervalidasi, supplier record dan subsequent sales sebagian.",
    "answer": "a. 900 juta; 900/70=12,86x. Angka sendiri tidak menetapkan pervasiveness.\nb. Existence, completeness, valuation/rights; FS-level potential jika pervasive. Spreadsheet reliability lemah; backup/control deficiency.\nc. Supplier confirmation/invoices, subsequent sales dan movement roll-back, insurance/physical remaining records, third-party storage records, validate completeness/accuracy spreadsheet. Dokumentasikan gaps dan contradictory evidence.\nd. Disclaimer, bukan adverse karena tidak ada bukti cukup untuk known misstatement; bila material non-pervasive qualified. EOM bukan pengganti. Catat alasan dan komunikasi.",
    "keywords": "risk; assertion; procedure; evidence; conclusion",
    "alternative": "Terima prosedur ekuivalen yang relevan dengan asersi dan sumber bukti; simpulan alternatif hanya bila asumsi dinyatakan dan konsisten.",
    "mistake": "Menetapkan fraud/opini tanpa bukti, salah arah prosedur, tidak menghubungkan asersi dengan bukti, atau double-count.",
    "rubric": "a 10 (basis 3, langkah 4, hasil/interpretasi 3); b 15 (risiko 5, asersi 5, kontrol 5); c 20 (TOC/alternatif relevan 5, substantive 10, kualitas bukti 5); d 15 (evaluasi 5, keputusan bersyarat 5, dokumentasi/komunikasi 5). Sesuaikan subkriteria dengan pertanyaan; kredit parsial untuk alasan yang tepat.",
    "parts": [
      {
        "question": "Jika assets 2.000 juta, hitung nilai saldo dan rasio terhadap materiality.",
        "answer": "900 juta; 900/70=12,86x. Angka sendiri tidak menetapkan pervasiveness.",
        "points": 10
      },
      {
        "question": "Identifikasi risiko dan asersi.",
        "answer": "Existence, completeness, valuation/rights; FS-level potential jika pervasive. Spreadsheet reliability lemah; backup/control deficiency.",
        "points": 15
      },
      {
        "question": "Rancang alternatif dan evaluasi bukti.",
        "answer": "Supplier confirmation/invoices, subsequent sales dan movement roll-back, insurance/physical remaining records, third-party storage records, validate completeness/accuracy spreadsheet. Dokumentasikan gaps dan contradictory evidence.",
        "points": 20
      },
      {
        "question": "Jika alternatif tidak cukup, potential effects material dan pervasive, opini?",
        "answer": "Disclaimer, bukan adverse karena tidak ada bukti cukup untuk known misstatement; bila material non-pervasive qualified. EOM bukan pengganti. Catat alasan dan komunikasi.",
        "points": 15
      }
    ]
  }
];
