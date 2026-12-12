// =============================================================
// src/data/courseData.ts
// Sumber data utama (tanpa database). Materi TM & referensi
// diambil dari RPS/Silabus resmi Departemen Akuntansi FEB UNAIR
// dan Buku Panduan Sarjana 2025/2026 (Prodi S1 Akuntansi).
//
// =============================================================
import type { Semester, Material } from '../types';

/** Bangun array Material dari daftar [judul, ref]. */
function materi(items: Array<[string, string?]>, startTm = 1): Material[] {
  return items.map(([title, ref], i) => ({
    tm: startTm + i,
    title,
    ref,
  }));
}

// =====================================================================
// MATERI RESMI PER MATA KULIAH
// =====================================================================

// --- AKK106 Akuntansi Keuangan Dasar (Weygandt/Kimmel/Kieso = WKK) ----
// Silabus Akuntansi Dasar, Departemen Akuntansi FEB UNAIR.
const AKK106_TM1_7 = materi([
  ['Accounting in Action', 'WKK Ch. 1'],
  ['The Recording Process', 'WKK Ch. 2'],
  ['Adjusting the Accounts', 'WKK Ch. 3'],
  ['Completing the Accounting Cycle', 'WKK Ch. 4'],
  ['Accounting for Merchandising Operations', 'WKK Ch. 5'],
  ['Inventories', 'WKK Ch. 6'],
  ['Fraud, Internal Control, and Cash', 'WKK Ch. 7'],
], 1);
const AKK106_TM8_14 = materi([
  ['Accounting for Receivables', 'WKK Ch. 8'],
  ['Plant Assets, Natural Resources, and Intangible Assets', 'WKK Ch. 9'],
  ['Liabilities', 'WKK Ch. 10'],
  ['Corporations: Organization, Share Transactions, Dividends & Retained Earnings', 'WKK Ch. 11'],
  ['Investments', 'WKK Ch. 12'],
  ['Statement of Cash Flows', 'WKK Ch. 13'],
  ['Financial Statement Analysis', 'WKK Ch. 14'],
], 8);
const AKK106_REF = [
  'Weygandt, J. J., Kimmel, P. D., & Kieso, D. E. (2019). Financial Accounting: IFRS Edition (3rd ed.). John Wiley & Sons. (WKK)',
];

// --- AKK201 Akuntansi Keuangan Menengah I (Kieso Intermediate IFRS) ---
// Pembagian Mengajar AKM 1 Genap 2024-2025.
const AKK201_TM1_7 = materi([
  ['The Environment and Conceptual Framework of Financial Reporting', 'Kieso IFRS 5e · Ch. 1'],
  ['The Accounting Information System', 'Kieso IFRS 5e · Ch. 2'],
  ['The Accounting Information System (lanjutan)', 'Kieso IFRS 5e · Ch. 2'],
  ['Income Statement, Related Information, and Revenue Recognition', 'Kieso IFRS 5e · Ch. 3'],
  ['Statement of Financial Position and Statement of Cash Flows', 'Kieso IFRS 5e · Ch. 4'],
  ['Statement of Financial Position and Statement of Cash Flows (lanjutan)', 'Kieso IFRS 5e · Ch. 4'],
  ['Accounting and The Time Value of Money', 'Kieso IFRS 5e · Ch. 5'],
], 1);
const AKK201_TM8_14 = materi([
  ['Cash and Receivables', 'Kieso IFRS 5e · Ch. 6'],
  ['Cash and Receivables (lanjutan)', 'Kieso IFRS 5e · Ch. 6'],
  ['Valuation of Inventories: A Cost-Basis Approach', 'Kieso IFRS 5e · Ch. 7'],
  ['Valuation of Inventories: A Cost-Basis Approach (lanjutan)', 'Kieso IFRS 5e · Ch. 7'],
  ['Inventories: Additional Valuation Issues', 'Kieso IFRS 5e · Ch. 8'],
  ['Inventories: Additional Valuation Issues (lanjutan)', 'Kieso IFRS 5e · Ch. 8'],
  ['Review / Pemantapan UAS', 'Kieso IFRS 5e · Review Ch. 6–8'],
], 8);
const AKK201_REF = [
  'Kieso, D. E., Weygandt, J. J., & Warfield, T. D. Intermediate Accounting: IFRS Edition (5th ed.). John Wiley & Sons.',
];

// --- MNU108 Pengantar Manajemen (Richard L. Daft & Dorothy Marcic, Understanding Management 12e) ---
// Sumber: RPP Resmi Pengantar Manajemen, Departemen Manajemen / Akuntansi FEB UNAIR.
// Kode buku panduan: MNU108 (FEB25603011). Kode lama MNM101 dan MNM201 dialiaskan di src/lib/legacyCourseCodes.ts.
const MNU108_TM1_7 = materi([
  ['Pengantar Manajemen: Manajer & Organisasi Inovatif', 'Daft Ch. 1'],
  ['Lingkungan Organisasi & Budaya Korporat', 'Daft Ch. 2'],
  ['Manajemen dalam Lingkungan Global', 'Daft Ch. 3'],
  ['Etika Manajerial & Tanggung Jawab Sosial Perusahaan (CSR)', 'Daft Ch. 4'],
  ['Perencanaan, Penetapan Tujuan & Strategi', 'Daft Ch. 5'],
  ['Pengambilan Keputusan Manajerial', 'Daft Ch. 6'],
  ['Desain Struktur Organisasi', 'Daft Ch. 7'],
], 1);
const MNU108_TM8_14 = materi([
  ['Mengelola Inovasi & Perubahan Organisasi (Lewin)', 'Daft & Marcic 12e Ch. 8'],
  ['Manajemen Sumber Daya Manusia & Keragaman Inklusif (DEI)', 'Daft & Marcic 12e Ch. 9'],
  ['Memahami Perilaku Individu, Kepribadian & Sikap Kerja', 'Daft & Marcic 12e Ch. 10'],
  ['Kepemimpinan Manajerial', 'Daft & Marcic 12e Ch. 11'],
  ['Memotivasi Karyawan (Maslow, Herzberg, Vroom)', 'Daft & Marcic 12e Ch. 12'],
  ['Komunikasi dan Tim Kerja yang Berkinerja Tinggi', 'Daft & Marcic 12e Ch. 13–14'],
  ['Mengelola Mutu & Kinerja: Sistem Pengendalian dan TQM', 'Daft Ch. 15'],
], 9);
const MNU108_REF = [
  'Daft, R.L. & Marcic, D. (2023). Understanding Management (12th ed.). Cengage Learning.',
  'Silabus & RPP Resmi Pengantar Manajemen, FEB Universitas Airlangga.',
];

// --- MNU307 Manajemen Strategik (Dess 11e, Blue Ocean, Strategy Maps) ---
// Sumber: RPP Resmi Manajemen Stratejik, Departemen Akuntansi FEB UNAIR.
const MNU307_TM1_7 = materi([
  ['Strategic Management', 'DMEL Ch. 1'],
  ['Membaca lingkungan dan kemampuan perusahaan', 'DMEL Ch. 2–4'],
  ['Memilih cara bersaing dan bisnis yang layak dimiliki', 'DMEL Ch. 5–6'],
  ['Menilai ekspansi internasional dan respons persaingan', 'DMEL Ch. 7–8'],
  ['Mengendalikan pelaksanaan strategi dan memilih desain organisasi', 'DMEL Ch. 9–10'],
  ['Memimpin pembelajaran, menjaga etika, dan mengelola inovasi', 'DMEL Ch. 11–12'],
  ['Blue Ocean Strategy dan Strategy Maps', 'Kim & Mauborgne (2005) · Kaplan & Norton (2004)'],
], 1);
const MNU307_TM8_14 = materi([
  ['Studi Kasus: THEORYBRIDGE.COM', 'Kasus RPP UNAIR'],
  ['Studi Kasus: H&M\'s Dilemma', 'Kasus RPP UNAIR'],
  ['Studi Kasus: Louis Vuitton', 'Kasus RPP UNAIR'],
  ['Studi Kasus: Emirates Airline', 'Kasus RPP UNAIR'],
  ['Studi Kasus: Samsung Electronics', 'Kasus RPP UNAIR'],
  ['Studi Kasus: Alibaba Group', 'Kasus RPP UNAIR'],
  ['Studi Kasus: Procter & Gamble', 'Kasus RPP UNAIR'],
], 9);
const MNU307_REF = [
  'Dess, G., McNamara, G., Eisner, A., & Lee, S.H. (2024). Strategic Management: Text and Cases (11th ed.). McGraw-Hill. (DMEL)',
  'Kim, W.C. & Mauborgne, R. (2005). Blue Ocean Strategy: How to Create Uncontested Market Space and Make the Competition Irrelevant. Harvard Business School Press.',
  'Kaplan, R.S. & Norton, D.P. (2004). Strategy Maps: Converting Intangible Assets into Tangible Outcomes. Harvard Business School Press.',
  'Silabus & RPP Resmi Manajemen Stratejik, FEB Universitas Airlangga.',
];

// --- PJK301 Perpajakan II, formerly catalogued as PJK202 (UU HPP, PP 55/2022, PP 58/2023, PMK 168/2023, UU PPN) ---
// Sumber: RPP Resmi Perpajakan II, Departemen Akuntansi FEB UNAIR.
const PJK301_TM1_7 = materi([
  ['Konsep Dasar PPh, Subjek/Objek Pajak, Biaya 3M, & PPh Orang Pribadi', 'UU PPh Pasal 4, 6, 7, 9, 17 | UU HPP | PP 55/2022 | PP 20/2026 | PMK 66/2023'],
  ['Perolehan Harta, Penilaian Persediaan, dan Norma Penghitungan Penghasilan Neto (NPPN)', 'UU PPh Pasal 10, 14, 6(2), 17, 31E | UU HPP | PP 55/2022 | PMK 81/2024 jo. PMK 01/2026'],
  ['Hubungan Istimewa, Instrumen Pencegahan Penghindaran Pajak, & Kesepakatan Harga Transfer (APA)', 'UU PPh Pasal 18, 32A | UU HPP | PP 55/2022 Bab VI | PMK 172/2023 | PMK 169/2015'],
  ['Penyusutan Harta Berwujud, Amortisasi Harta Tak Berwujud, & Revaluasi Aset Tetap', 'UU PPh Pasal 11, 11A | UU HPP | PP 55/2022 | PMK 72/2023 | PMK 66/2023 | PMK 79/2008'],
  ['Pemungutan PPh 22, Pemotongan PPh 23/26, & PPh Final UMKM (PP 20/2026)', 'UU PPh Pasal 22, 23, 26 | PMK 51/2025 | PP 20/2026'],
  ['Pemotongan PPh Final Pasal 4 ayat (2) & Norma Khusus PPh Pasal 15', 'UU PPh Pasal 4(2), 15 | PP 9/2022 | PMK 81/2024'],
  ['Kredit Pajak LN (PPh 24), Angsuran PPh 25 / OPPT, & Insentif 31A/31E', 'UU PPh Pasal 24, 25, 31A, 31E | PMK 81/2024 | PP 78/2019'],
], 1);
const PJK301_TM8_14 = materi([
  ['Konsep PPh 21/26, TER, dan Natura', 'PP 58/2023 | PMK 168/2023 | PMK 66/2023'],
  ['Penghitungan PPh 21/26 Berbagai Penerima', 'PMK 168/2023 | PP 68/2009'],
  ['PPh Orang Pribadi dan Rekonsiliasi Fiskal Badan', 'UU PPh Pasal 6, 7, 14, 17, 31E | Slide dosen PPh OP'],
  ['Dasar PPN, PKP, Objek, dan Tarif', 'UU PPN jo. HPP | PMK 131/2024 (kasus 2025)'],
  ['PPnBM, Saat Terutang, Faktur, dan Retur', 'UU PPN | PP 44/2022 | PMK 131/2024'],
  ['Pengkreditan PM, Restitusi, Pemungut, dan Fasilitas', 'UU PPN Pasal 9, 16A, 16B | PMK 186/2022 | UU KUP'],
  ['Pajak Karbon dan Analisis Perdagangan Karbon', 'UU HPP Pasal 13 | Simulasi dengan asumsi eksplisit'],
], 9);
const PJK301_REF = [
  'Republik Indonesia. UU No. 7 Tahun 1983 tentang Pajak Penghasilan sebagaimana telah diubah terakhir dengan UU No. 7 Tahun 2021 tentang Harmonisasi Peraturan Perpajakan (UU HPP). (Wajib)',
  'Republik Indonesia. UU No. 8 Tahun 1983 tentang Pajak Pertambahan Nilai dan PPnBM sebagaimana telah diubah terakhir dengan UU HPP. (Wajib)',
  'Kementerian Keuangan RI. PMK No. 81 Tahun 2024 tentang Tata Cara Pelaksanaan Hak dan Kewajiban Perpajakan (Coretax).',
  'Kementerian Keuangan RI. PMK No. 51 Tahun 2025 tentang Pemungutan PPh Pasal 22 sehubungan dengan Pembayaran atas Penyerahan Barang dan Kegiatan di Bidang Impor atau Kegiatan Usaha di Bidang Lain.',
  'Republik Indonesia. PP No. 20 Tahun 2026 tentang Perubahan atas Peraturan Pemerintah Nomor 55 Tahun 2022 tentang Penyesuaian Pengaturan di Bidang Pajak Penghasilan.',
  'Kementerian Keuangan RI. PP No. 58 Tahun 2023 & PMK No. 168 Tahun 2023 tentang Pemotongan PPh Pasal 21 (TER).',
  'Kementerian Keuangan RI. PMK No. 66 Tahun 2023 tentang Perlakuan Pajak Penghasilan atas Penggantian atau Imbalan Sehubungan dengan Pekerjaan atau Jasa dalam Bentuk Natura dan/atau Kenikmatan.',
  'Kementerian Keuangan RI. PMK No. 172 Tahun 2023 tentang Penerapan Prinsip Kewajaran dan Kelaziman Usaha (Transfer Pricing).',
  'Kementerian Keuangan RI. PMK No. 72 Tahun 2023 tentang Penyusutan Harta Berwujud dan/atau Amortisasi Harta Tak Berwujud.',
  'Republik Indonesia. PP No. 9 Tahun 2022 tentang Pajak Penghasilan atas Penghasilan dari Usaha Jasa Konstruksi.',
  'Republik Indonesia. PP No. 78 Tahun 2019 tentang Fasilitas Pajak Penghasilan untuk Penanaman Modal di Bidang-Bidang Usaha Tertentu dan/atau di Daerah-Daerah Tertentu (Tax Allowance).',
  'Waluyo. (2020/2022). Perpajakan Indonesia (Edisi Terbaru). Salemba Empat.',
  'Resmi, Siti. (2022). Perpajakan: Teori dan Kasus (Edisi 12). Salemba Empat.',
];

// --- AKK203 Akuntansi Sektor Publik (PP 71/2010 SAP Akrual & Permendagri 77/2020) ---
// Sumber: Kontrak Perkuliahan & Silabus Resmi Akuntansi Sektor Publik, Departemen Akuntansi FEB UNAIR.
const AKK203_TM1_7 = materi([
  ['Karakteristik Organisasi Sektor Publik & Peran Akuntansi', 'Mardiasmo Bab 1 | Deddi Nordiawan Bab 1'],
  ['Regulasi & Standar OSP Non-Pemerintahan (ISAK 35)', 'ISAK 35 | PSAK Nonlaba | UU Yayasan'],
  ['Regulasi Pengelolaan Keuangan Negara & SAP (PP 71/2010)', 'UU 17/2003, UU 1/2004, UU 15/2004 | SAP'],
  ['Perencanaan & Anggaran Sektor Publik (Konsep & Fungsi)', 'Mardiasmo Bab 4 | Deddi Nordiawan Bab 4'],
  ['Pendekatan Sistem Penganggaran (Line-Item vs PB vs ZBB)', 'Mardiasmo Bab 5 | Deddi Nordiawan Bab 5'],
  ['Teknik & Basis Akuntansi Sektor Publik (Dana & Anggaran)', 'Mardiasmo Bab 9 | Deddi Nordiawan Bab 6'],
  ['Laporan Keuangan Pemerintah Berbasis Akrual (PP 71/2010)', 'PSAP 01 s.d 12 | PP 71/2010 Lampiran I'],
], 1);
const AKK203_TM8_14 = materi([
  ['Sistem Akuntansi Pemerintah Pusat & Daerah', 'PMK 217/2022 | PMK 100/2025 | Permendagri 64/2013'],
  ['Pengukuran Kinerja Pemerintah & Value for Money (3E)', 'Mardiasmo Bab 8 | SAKIP PermenPAN-RB'],
  ['Audit Sektor Publik: Pengawasan APIP & Pemeriksaan BPK', 'UU 15/2004 | PP 60/2008 | SPKN 2017 dan transisi 2026'],
  ['Laporan Keuangan Organisasi Nonlaba: LSM', 'UU Yayasan | Ilustrasi DE ISAK 35 historis; teks final perlu dilengkapi'],
  ['Laporan Keuangan Nonlaba: Partai Politik', 'UU 2/2011 | PP 1/2018 | Permendagri 36/2018 jo.78/2020'],
  ['Badan Layanan Umum dan BLUD Rumah Sakit', 'PSAP 13 | PMK 128/2024 | Permendagri 79/2018'],
  ['Penelitian Akuntansi Sektor Publik: Membaca Bukti', 'Artikel pilihan Olken (2007); artikel dosen belum terkonfirmasi'],
], 8);
const AKK203_REF = [
  'Komite Standar Akuntansi Pemerintahan (KSAP). PP No. 71 Tahun 2010 tentang Standar Akuntansi Pemerintahan (Berbasis Akrual). (Wajib)',
  'Kementerian Dalam Negeri RI. Permendagri No. 77 Tahun 2020 tentang Pedoman Teknis Pengelolaan Keuangan Daerah.',
  'Ikatan Akuntan Indonesia (IAI). ISAK 35 Penyajian Laporan Keuangan Entitas Berorientasi Nonlaba.',
  'Mardiasmo. (2018). Akuntansi Sektor Publik (Edisi Terbaru). Andi Offset.',
  'Nordiawan, D., & Hertianti, A. (2010). Akuntansi Sektor Publik (Edisi 2). Salemba Empat.',
  'Badan Pemeriksa Keuangan (BPK RI). Peraturan BPK No. 1 Tahun 2017 tentang Standar Pemeriksaan Keuangan Negara (SPKN).',
];

// --- MNK102 Manajemen Keuangan (Brigham & Houston Fundamentals of Financial Management 15e/16e) ---
// Sumber: Kontrak Perkuliahan & Silabus Resmi Manajemen Keuangan, Departemen Akuntansi FEB UNAIR.
const MNK102_TM1_7 = materi([
  ['An Overview of Financial Management & Corporate Goals', 'Brigham & Houston Ch. 1'],
  ['Analysis of Financial Statements & The DuPont System', 'Brigham & Houston Ch. 4'],
  ['Time Value of Money (Nilai Waktu dari Uang)', 'Brigham & Houston Ch. 5'],
  ['Risk and Rates of Return & Model CAPM', 'Brigham & Houston Ch. 8'],
  ['The Cost of Capital & Weighted Average Cost of Capital (WACC)', 'Brigham & Houston Ch. 10'],
  ['The Basics of Capital Budgeting (NPV, IRR, MIRR, Payback)', 'Brigham & Houston Ch. 11'],
  ['Cash Flow Estimation and Project Risk Analysis', 'Brigham & Houston Ch. 12'],
], 1);
const MNK102_TM8_14 = materi([
  ['Capital Structure, Leverage, & Modigliani-Miller', 'Brigham & Houston Ch. 14'],
  ['Distributions to Shareholders: Dividends & Repurchases', 'Brigham & Houston Ch. 15'],
  ['Working Capital Management - Part I: Cash & Receivables', 'Brigham & Houston Ch. 16'],
  ['Working Capital Management - Part II: Inventory & Financing', 'Brigham & Houston Ch. 16'],
  ['Multinational Financial Management & Currency Risk', 'Kontrak Ch. 19 (15e); buku lokal Ch. 18 (16e)'],
  ['Mergers and Acquisitions', 'Brigham & Houston Ch. 21'],
  ['Corporate Failure: Kesulitan Keuangan dan Pemulihan', 'Artikel kontrak belum tersedia; Altman (2002) sebagai pelengkap'],
], 9);
const MNK102_REF = [
  'Brigham, E. F., & Houston, J. F. (2019/2022). Fundamentals of Financial Management (15th/16th ed.). Cengage Learning. (Wajib)',
  'Departemen Akuntansi FEB UNAIR. Kontrak Perkuliahan & Silabus Manajemen Keuangan Gasal 2026/2027.',
];

// --- AKA201 Pengauditan Berbasis Risiko I (Arens Auditing 16e & Standar Audit ISA/IAPI) ---
// Sumber: RPP Resmi OBE Pengauditan Berbasis Risiko I, Departemen Akuntansi FEB UNAIR.
const AKA201_TM1_7 = materi([
  ['Sifat Audit, Permintaan atas Audit, dan Jenis Auditor', 'Ch.1 Arens (pp.1–19) · ISA/SA 200 (konseptual)'],
  ['Profesi Akuntan Publik, Standar Audit, dan Manajemen Mutu', 'Ch.2 Arens (pp.25–43) · ISQM 1 / SMM 1 · ISA 220 (Revised) · UU 5/2011 · PP 20/2015'],
  ['Etika Profesi, Independensi, dan Lingkungan Hukum Auditor', 'Ch.3 Arens (pp.50–71) · KEPAP 2025 Seksi 110, 120, 420 · UU 5/2011'],
  ['Tujuan Audit, Tanggung Jawab, dan Skeptisisme Profesional', 'Ch.4 Arens (pp.86–99) · ISA/SA 200'],
  ['Siklus, Asersi Manajemen, dan Gambaran Proses Audit', 'Ch.4 Arens (pp.99–117) · ISA/SA 315 (Revised 2019)'],
  ['Laporan Auditor dan Jenis Opini', 'Ch.18 Arens (pp.619–642) · SA/ISA 700, 701, 705, 706'],
  ['Materialitas Perencanaan dan Pelaksanaan', 'Ch.6 Arens (pp.199–211) · SA/ISA 320'],
], 1);
const AKA201_TM8_14 = materi([
  ['Perencanaan Audit, Strategi Audit Menyeluruh & Pemahaman Bisnis Klien', 'Ch.6 Arens (pp.174–198) · SA/ISA 300, 210, 315 (Revised 2019)'],
  ['Bukti Audit dan Prosedur Analitis', 'Ch.5 Arens (pp.126–155, App. 5A) · SA/ISA 500, 520'],
  ['Dokumentasi Audit dan Kertas Kerja', 'Ch.5 Arens (pp.156–161) · SA/ISA 230'],
  ['Model Risiko Audit, Penilaian Risiko & Risiko Kecurangan', 'Ch.7 Arens (pp.222–244) · SA/ISA 315, 240, 330'],
  ['Pengendalian Internal COSO & Pengendalian Teknologi Informasi', 'Ch.8 Arens (pp.255–286) · SA/ISA 315 · COSO 2013'],
  ['Pengujian Pengendalian (TOC) & Pengujian Substantif', 'Ch.9–10 Arens (pp.294–321, 337–340) · SA/ISA 330, 265'],
  ['CAATs dan Perancangan Program Audit', 'Ch.10–11 Arens (pp.330–352, 395–397) · SA/ISA 300, 330, 500'],
], 9);
const AKA201_REF = [
  'Arens dkk., Auditing: The Art and Science of Assurance Engagements, 15th Canadian ed. (page numbers match those cited in the RPS)',
  'Institut Akuntan Publik Indonesia (IAPI). Standar Profesional Akuntan Publik (SPAP) & Standar Audit (SA 200 s.d SA 706).',
  'IAASB. International Standards on Auditing (ISA) Consolidated Handbook.',
  'Committee of Sponsoring Organizations of the Treadway Commission (COSO). (2013). Internal Control - Integrated Framework.',
  'IAASB 2025 Handbook Vol. 1',
  'IAPI KEPAP 2025',
  'IAPI SMM 1',
  'UU 5/2011',
  'PP 20/2015',
  'Jensen & Meckling (1976), JFE 3(4), 305–360',
];

// --- AKK202 Akuntansi Keuangan Menengah II (Kieso Intermediate IFRS 5e) ---
// RPP OBE Akuntansi Keuangan Menengah II, Departemen Akuntansi FEB UNAIR.
const AKK202_TM1_7 = materi([
  ['Akuntansi Aset Tetap, Properti Investasi, dan Tanah', 'Kieso IFRS 5e Ch. 9–10 | PSAK 216, 223, 240; ISAK 336'],
  ['Kos setelah Akuisisi, Disposisi, dan Pertukaran Aset Nonmoneter', 'Kieso IFRS 5e Ch. 9 | IAS 16, IAS 37'],
  ['Depresiasi, Deplesi, Penurunan Nilai Aset, dan Akuntansi Revaluasi', 'Kieso IFRS 5e Ch. 10, App. 10A | IAS 16, IAS 36'],
  ['Impairment CGU, Aset Dilepas, Revaluasi Multi-Periode, dan Latihan UTS', 'Kieso IFRS 5e Ch. 10, App. 10A | IAS 36, IFRS 5; Latsol UTS'],
  ['Aset Tidak Berwujud, Goodwill, dan Riset & Pengembangan', 'Kieso IFRS 5e Ch. 11 | IAS 38, IAS 36, IFRS 3'],
  ['Liabilitas Jangka Pendek, Provisi, dan Kontinjensi', 'Kieso IFRS 5e Ch. 12 | IAS 1, IAS 37'],
  ['Liabilitas Jangka Pendek: Penggajian, Uang Muka, dan Refinancing', 'RPP AKM II, pertemuan 6–7 | Kieso IFRS 5e Ch. 12'],
], 1);
const AKK202_TM8_14 = materi([
  ["Liabilitas Jangka Panjang: Harga Obligasi dan Suku Bunga Efektif", "Kieso IFRS 5e Ch. 13 | RPP AKM II, halaman PDF 3"],
  ["Wesel Jangka Panjang, Pelunasan Utang, dan Opsi Nilai Wajar", "Kieso IFRS 5e Ch. 13 | RPP AKM II, halaman PDF 3"],
  ["Ekuitas Pemegang Saham, Saham Treasuri, dan Dividen", "Kieso IFRS 5e Ch. 14 | RPP AKM II, halaman PDF 3"],
  ["Sekuritas Dilutif: Konversi, Waran, dan Kompensasi Saham", "Kieso IFRS 5e Ch. 15 | RPP AKM II, halaman PDF 3"],
  ["Earnings Per Share: EPS Dasar dan EPS Dilusian", "Kieso IFRS 5e Ch. 15 | RPP AKM II, halaman PDF 3"],
  ["Investasi I: Efek Utang, Nilai Wajar, dan Kerugian Kredit", "Kieso IFRS 5e Ch. 16 | RPP AKM II, halaman PDF 3"],
  ["Investasi II: Efek Ekuitas, Metode Ekuitas, dan Konsolidasi", "Kieso IFRS 5e Ch. 16 | RPP AKM II, halaman PDF 3"],
], 9);
const AKK202_REF = [
  'Kieso, D. E., Weygandt, J. J., & Warfield, T. D. (2024). Intermediate Accounting: IFRS Edition (5th ed.). John Wiley & Sons. (Wajib)',
  'Ikatan Akuntan Indonesia (IAI). SAK Indonesia, penomoran efektif 1 Januari 2024: PSAK 216 (aset tetap), 240 (properti investasi), 223 (biaya pinjaman), 236 (penurunan nilai), 238 (aset takberwujud), 237 (provisi), dan 109 (instrumen keuangan).',
];

// --- AKM201 Akuntansi Biaya (Carter/Usry = CU; Narsa = IMN) -----------
// SILABI Akuntansi Biaya 2026, Departemen Akuntansi FEB UNAIR.
const AKM201_TM1_7 = materi([
  ['Pengantar Akuntansi Biaya, Sistem Akuntansi Biaya & Klasifikasi Biaya', 'CU 1–2 · IMN 1'],
  ['Analisis Perilaku Biaya', 'CU 3 · IMN 2'],
  ['Siklus Biaya, Sistem Biaya & Akumulasi Biaya', 'CU 4–5 · IMN 3'],
  ['Job Order Costing (Biaya Berdasarkan Pesanan)', 'CU 5 · IMN 4'],
  ['Process Costing — Metode Rata-rata (Average)', 'CU 6 · IMN 5'],
  ['Process Costing — Metode FIFO', 'CU 6 · IMN 5'],
  ['Biaya Kualitas & Akuntansi untuk Kerugian Produksi', 'CU 7 · IMN 6'],
], 1);
const AKM201_TM8_14 = materi([
  ['Produk Gabungan & Produk Sampingan', 'CU 8 · IMN 7'],
  ['Perencanaan & Pengendalian Bahan Baku Langsung', 'CU 9 · IMN 8'],
  ['Perencanaan & Pengendalian Tenaga Kerja Langsung', 'CU 10 · IMN 9'],
  ['Biaya Overhead Pabrik: Perencanaan, Dibebankan & Aktual', 'CU 11 · IMN 10'],
  ['Biaya Overhead Pabrik: Departementalisasi', 'CU 12 · IMN 11'],
  ['Activity-Based Costing (ABC)', 'CU 13 · IMN 12'],
  ['Review Materi UAS', '—'],
], 8);
const AKM201_REF = [
  'Carter, W. K., Hwang, & Chou. (2015). Cost Accounting (Asia Edition).',
  'Carter, W. K., & Usry, M. F. (2002). Cost Accounting (13th/14th ed.). (CU)',
  'Narsa, I Made. (2011). Akuntansi Kos. Surabaya: Pusat Penerbitan Universitas Airlangga. (IMN)',
];

// --- AKM202 Akuntansi Manajemen (Garrison, Noreen, Brewer 17e/18e; Hansen & Mowen 8e) ---
// Sumber: Silabus Resmi Akuntansi Manajemen, Departemen Akuntansi FEB UNAIR.
const AKM202_TM1_7 = materi([
  ['Konsep Dasar Akuntansi Manajemen & Klasifikasi Biaya', 'Garrison Ch. 1-2 | Hansen & Mowen Ch. 1-2'],
  ['Perilaku Biaya & Analisis Cost-Volume-Profit (CVP)', 'Garrison Ch. 5 | Hansen & Mowen Ch. 3'],
  ['Variable Costing & Pelaporan Segmen', 'Garrison Ch. 6 | Hansen & Mowen Ch. 7'],
  ['Activity-Based Management (ABM) & Profitabilitas Pelanggan', 'Garrison Ch. 7 | Hansen & Mowen Ch. 4 & 11'],
  ['Penganggaran Induk (Master Budget) & Perencanaan Laba', 'Garrison Ch. 8 | Hansen & Mowen Ch. 8'],
  ['Anggaran Fleksibel, Biaya Standar & Analisis Varians', 'Garrison Ch. 9-10 | Hansen & Mowen Ch. 9-10'],
  ['Review Komprehensif Pra-UTS & Simulasi Kasus Manajerial', 'Kompilasi TM 1-6'],
], 1);
const AKM202_TM8_14 = materi([
  ['Desentralisasi, Evaluasi Kinerja (ROI, RI, EVA) & Balanced Scorecard', 'Garrison Ch. 11 | Hansen & Mowen Ch. 12'],
  ['Transfer Pricing (Harga Transfer Antar Divisi)', 'Garrison Ch. 11 App | Hansen & Mowen Ch. 12'],
  ['Analisis Informasi Diferensial & Pengambilan Keputusan Taktis', 'Garrison Ch. 12 | Hansen & Mowen Ch. 13'],
  ['Penetapan Harga (Pricing Decisions) & Biaya Siklus Hidup', 'Garrison Ch. 12 App | Hansen & Mowen Ch. 14'],
  ['Keputusan Investasi Modal (Capital Budgeting)', 'Garrison Ch. 13 | Hansen & Mowen Ch. 15'],
  ['Operasi Ramping (Lean Operations), JIT, TOC & Biaya Kualitas', 'Garrison Ch. 14 | Hansen & Mowen Ch. 16'],
  ['Akuntansi Manajemen Lingkungan (EMA), ESG & Review UAS', 'Garrison Ch. 15 | Hansen & Mowen Ch. 17'],
], 8);
const AKM202_REF = [
  'Garrison, R. H., Noreen, E. W., & Brewer, P. C. (2021/2024). Managerial Accounting (17th/18th ed.). McGraw-Hill. (Wajib)',
  'Hansen, D. R., & Mowen, M. M. (2021). Cornerstones of Managerial Accounting (8th ed.). Cengage Learning.',
  'Silabus & RPP Resmi Akuntansi Manajemen, Departemen Akuntansi FEB Universitas Airlangga.',
];

// --- SII306 Sistem Informasi Akuntansi (Richardson, Chang, Smith 4e ISE) ---
// Sumber: Silabus Resmi Sistem Informasi Akuntansi, Departemen Akuntansi FEB UNAIR.
const SII306_TM1_7 = materi([
  ['Accounting Information Systems and Firm Value', 'Richardson et al. AIS 4e · Ch. 1'],
  ['Data Analytics: Addressing Accounting Questions with Data', 'Richardson et al. AIS 4e · Ch. 2'],
  ['Accountants as Business Analysts', 'Richardson et al. AIS 4e · Ch. 4'],
  ['Data Modeling', 'Richardson et al. AIS 4e · Ch. 5'],
  ['Relational Databases and Enterprise Systems', 'Richardson et al. AIS 4e · Ch. 6'],
  ['Sales and Collections Business Process', 'Richardson et al. AIS 4e · Ch. 7'],
  ['Purchases and Payments Business Process', 'Richardson et al. AIS 4e · Ch. 8'],
], 1);
const SII306_TM8_14 = materi([
  ['Conversion Business Process', 'Richardson et al. AIS 4e · Ch. 9'],
  ['Integrated Project', 'Richardson et al. AIS 4e · Ch. 10'],
  ['Accounting Information Systems and Internal Controls', 'Richardson et al. AIS 4e · Ch. 11'],
  ['Cybersecurity and Computer Fraud', 'Richardson et al. AIS 4e · Ch. 12'],
  ['Reporting Processes and XBRL', 'Richardson et al. AIS 4e · Ch. 14'],
  ['Emerging Technologies: Blockchain and AI Automation', 'Richardson et al. AIS 4e · Ch. 15'],
  ['Justifying and Planning IT Initiatives Using Project Management Techniques', 'Richardson et al. AIS 4e · Ch. 17'],
], 8);
const SII306_REF = [
  'Richardson, V. J., Chang, C. J., & Smith, R. E. (2023). Accounting Information Systems (4th ISE ed.). McGraw-Hill. (Wajib)',
  'Romney, M. B., & Steinbart, P. J. (2021). Accounting Information Systems (15th ed.). Pearson.',
  'Committee of Sponsoring Organizations of the Treadway Commission (COSO). (2013). Internal Control - Integrated Framework.',
  'ISACA. (2019). COBIT 2019 Framework: Introduction and Methodology.',
];

// --- PJK201 Perpajakan I (UU KUP, UU PPh, UU HPP) ---------------------
const PJK201_TM1_7 = materi([
  ['Pengantar & Dasar-Dasar Perpajakan', 'UU KUP'],
  ['Ketentuan Umum & Tata Cara Perpajakan (KUP)', 'UU KUP'],
  ['NPWP, NIK sebagai NPWP & Pengukuhan PKP', 'UU KUP'],
  ['SPT: Pembayaran, Penyetoran & Pelaporan', 'UU KUP'],
  ['PPh Pasal 21 — Konsep, Subjek & Objek', 'UU PPh'],
  ['PPh Pasal 21 — Penghitungan (Skema TER & Tahunan)', 'PP 58/2023'],
  ['PPh Pasal 22', 'UU PPh'],
], 1);
const PJK201_TM8_14 = materi([
  ['Penelitian, Pemeriksaan, dan Penyidikan Pajak', 'UU KUP · PMK 15/2025 · PMK 81/2024'],
  ['Penetapan & Ketetapan Pajak, Restitusi Pajak', 'UU KUP · PMK 28/2026 · PMK 81/2024 s.t.d.t.d. PMK 1/2026'],
  ['Sengketa Pajak: Keberatan, Banding, Gugatan & PK', 'UU KUP · UU 14/2002 · Putusan MK 26/PUU-XXI/2023'],
  ['Penagihan Pajak, Surat Paksa, Hak Mendahulu & Tindak Pidana Fiskal', 'UU KUP · UU PPSP · PMK 61/2023'],
  ['Bea Meterai', 'UU 10/2020 · PMK 78/2024'],
  ['Pajak Daerah & Retribusi Daerah (1): Pajak Provinsi', 'UU 1/2022 HKPD · PP 35/2023'],
  ['Pajak Daerah & Retribusi Daerah (2): PBB-P2, BPHTB & Pajak Kabupaten/Kota', 'UU 1/2022 HKPD · PP 35/2023'],
], 8);
const PJK201_REF = [
  'Materi_Perpajakan_I_TM8-14_Kompilasi (2).md — kompilasi Perpajakan I TM8-14, diperbarui sampai Juni 2026.',
  'UU KUP (UU No. 6/1983 sebagaimana terakhir diubah dengan UU No. 6/2023; perubahan substantif melalui UU HPP No. 7/2021), UU No. 10/2020 tentang Bea Meterai, dan UU No. 1/2022 tentang HKPD.',
  'PMK 15/2025, PMK 17/2025, PMK 28/2026, PMK 78/2024, PMK 81/2024 s.t.d.t.d. PMK 1/2026, PMK 61/2023, PMK 118/2024, dan PMK 111/2025 sesuai cakupan materi.',
];

// --- MAS122 Statistik untuk Akuntan (Lind = DA; Anderson = AA) --------
// Silabus Statistik untuk Akuntan, Prof. Dr. I Made Narsa.
const MAS122_TM1_7 = materi([
  ['Pengenalan Statistik dalam Akuntansi dan Bisnis', 'DA 1 · AA 1'],
  ['Statistik Deskriptif — Tendensi Sentral (mean, median, modus)', 'DA 2–3 · AA 3'],
  ['Statistik Deskriptif — Dispersi (rentang, varians, standar deviasi)', 'DA 2–3 · AA 4'],
  ['Probabilitas & Distribusi (normal, binomial)', 'DA 5–7 · AA 6–9'],
  ['Estimasi (poin & interval)', 'DA 9 · AA 11'],
  ['Uji Hipotesis — Bagian 1 (mean & proporsi)', 'DA 10 · AA 12'],
  ['Uji Hipotesis — Bagian 2 (perbedaan rata-rata; error tipe I & II)', 'DA 11 · AA 12'],
], 1);
const MAS122_TM8_14 = materi([
  ['Analisis Varians (ANOVA)', 'DA 12'],
  ['Analisis Regresi & Korelasi — Bagian 1', 'DA 13 · AA 15'],
  ['Analisis Regresi & Korelasi — Bagian 2', 'DA 13 · AA 15'],
  ['Analisis Seri Waktu (ARIMA)', 'DA 18'],
  ['Metode Non-parametrik', 'DA 16'],
  ['Perangkat Lunak Statistik & Persiapan Proyek Akhir', 'AA 16'],
  ['Presentasi Proyek Akhir', '—'],
], 8);
const MAS122_REF = [
  'Lind, D. A., Marchal, W. G., & Wathen, S. A. (2017). Statistical Techniques in Business & Economics (17th ed.). McGraw-Hill. (DA)',
  'Anderson, A. (2024). Business Statistics For Dummies (2nd ed.). John Wiley & Sons. (AA)',
];

// --- MNU101 Pengantar Bisnis (Pride; Nickels) -------------------------
// RPS Introduction to Business (MNU101), FEB UNAIR.
const MNU101_TM1_7 = materi([
  ['Business: A Definition, Business Cycle, Economic Systems & Competition', 'Pride Ch. 1 · Nickels Ch. 2'],
  ['Business Ethics & Social Responsibility', 'Pride Ch. 2 · Nickels Ch. 3'],
  ['Global Business', 'Pride Ch. 3 · Nickels Ch. 4'],
  ['Forms of Business Ownership & Entrepreneurship', 'Pride Ch. 4–5 · Nickels Ch. 5'],
  ['The Management Process', 'Pride Ch. 6 · Nickels Ch. 7'],
  ['The Flexible Organization', 'Pride Ch. 7 · Nickels Ch. 8'],
  ['Producing Quality Goods & Services', 'Pride Ch. 8 · Nickels Ch. 9'],
], 1);
const MNU101_TM8_14 = materi([
  ['Human Resource Management & Motivation', 'Pride Ch. 9–10 · Nickels Ch. 10–11'],
  ['Customer Relations through Effective Marketing', 'Pride Ch. 11 · Nickels Ch. 13'],
  ['Product Creation & Pricing', 'Pride Ch. 12 · Nickels Ch. 14'],
  ['Product Distribution & Promotion', 'Pride Ch. 13 · Nickels Ch. 16'],
  ['Social Media & E-Business', 'Pride Ch. 14'],
  ['Managerial & Accounting Information', 'Pride Ch. 15 · Nickels Ch. 17'],
  ['Financial Management', 'Pride Ch. 16 · Nickels Ch. 18'],
], 8);
const MNU101_REF = [
  'Pride, W. M., Hughes, R. J., & Kapoor, J. R. (2019). Foundations of Business (6th ed.). Cengage.',
  'Nickels, W., McHugh, J., & McHugh, S. (2022). Understanding Business (13th ed.). McGraw-Hill.',
  'Gitman, L. J., et al. (2018). Introduction to Business. OpenStax. (pendukung)',
];

// --- EKT109 Pengantar Teori Ekonomi (Samuelson; Mankiw) ---------------
// Kontrak Perkuliahan PTE 2025/2026.
const EKT109_TM1_7 = materi([
  ['Konsep Dasar Ilmu Ekonomi (bagian 1)', 'Samuelson Ch. 1–2'],
  ['Konsep Dasar Ilmu Ekonomi (bagian 2)', 'Samuelson Ch. 1–2'],
  ['Elemen Dasar Permintaan & Penawaran', 'Samuelson Ch. 3 · Mankiw Ch. 4'],
  ['Permintaan & Perilaku Konsumen', 'Samuelson Ch. 4 · Mankiw Ch. 5'],
  ['Elastisitas & Penerapannya', 'Samuelson Ch. 6'],
  ['Kebijakan Pemerintah dalam Kerangka Permintaan & Penawaran', 'Samuelson Ch. 7 · Mankiw Ch. 13'],
  ['Produsen, Konsumen & Efisiensi Pasar', 'Samuelson Ch. 8–11 · Mankiw Ch. 14–17'],
], 1);
const EKT109_TM8_14 = materi([
  ['Pendapatan Nasional', 'Samuelson Ch. 19–20 · Mankiw Ch. 23–24'],
  ['Perekonomian Tertutup (bagian 1): Identitas, Konsumsi, Tabungan & Dana Pinjaman', 'Samuelson Ch. 21–22 · Mankiw Ch. 26, 33–34'],
  ['Perekonomian Tertutup (bagian 2): Keseimbangan, Multiplier & Kebijakan Fiskal', 'Samuelson Ch. 21–22 · Mankiw Ch. 26, 33–34'],
  ['Uang & Sistem Keuangan', 'Samuelson Ch. 23–24 · Mankiw Ch. 29–30'],
  ['Perekonomian Terbuka', 'Samuelson Ch. 27–28 · Mankiw Ch. 31–32'],
  ['Inflasi & Pengangguran', 'Samuelson Ch. 29–30 · Mankiw Ch. 24, 28, 30, 33–35'],
  ['Pertumbuhan Ekonomi', 'Samuelson Ch. 25 · Mankiw Ch. 25–26'],
], 8);
const EKT109_REF = [
  'Samuelson, P. A., & Nordhaus, W. D. (2010). Economics (19th ed.). McGraw-Hill.',
  'Mankiw, N. G. (2020). Principles of Economics (9th ed.). Cengage Learning.',
];

// ---- Flashcard ------------------------------------------------------
// (AKK106_FLASHCARDS removed; moved to src/data/flashcards/akk106.ts)

// --- MATERI PDB SEMESTER 1 ---
const AGAMA_TM1_7 = materi([['Konsep Ketuhanan'], ['Hakekat Manusia'], ['Hukum dan HAM dalam Agama'], ['Etika dan Moral'], ['IPTEK dalam Perspektif Agama'], ['Agama dan Sosial Budaya'], ['Review UTS']], 1);
const AGAMA_TM8_14 = materi([['Kerukunan Antar Umat Beragama'], ['Masyarakat Madani'], ['Ekonomi dan Kesejahteraan Umat'], ['Kebudayaan'], ['Politik dalam Agama'], ['Tantangan Agama di Era Global'], ['Review UAS']], 8);

const PANCA_TM1_7 = materi([['Pengantar Pendidikan Pancasila'], ['Pancasila dalam Arus Sejarah Bangsa'], ['Pancasila sebagai Dasar Negara'], ['Pancasila sebagai Ideologi Negara'], ['Pancasila sebagai Sistem Filsafat'], ['Pancasila sebagai Sistem Etika'], ['Review UTS']], 1);
const PANCA_TM8_14 = materi([['Pancasila sebagai Dasar Nilai Pengembangan Ilmu'], ['Implementasi Pancasila dalam Kebijakan Negara'], ['Pancasila dan Tantangan Globalisasi'], ['Pancasila dan Hak Asasi Manusia'], ['Pancasila dan Demokrasi'], ['Pancasila dalam Konteks Kekinian'], ['Review UAS']], 8);

const INDO_TM1_7 = materi([['Sejarah dan Kedudukan Bahasa Indonesia'], ['Ejaan Bahasa Indonesia'], ['Diksi dan Pilihan Kata'], ['Kalimat Efektif'], ['Paragraf dan Pengembangannya'], ['Penalaran dalam Karangan'], ['Review UTS']], 1);
const INDO_TM8_14 = materi([['Penulisan Karya Ilmiah'], ['Kutipan dan Daftar Pustaka'], ['Presentasi Ilmiah'], ['Artikel Ilmiah dan Jurnal'], ['Surat Dinas dan Dokumen Resmi'], ['Bahasa Lisan vs Tulisan'], ['Review UAS']], 8);

const KEWAR_TM1_7 = materi([['Identitas Nasional'], ['Integrasi Nasional'], ['Konstitusi dan UUD 1945'], ['Hak dan Kewajiban Warga Negara'], ['Demokrasi Indonesia'], ['Negara Hukum dan HAM'], ['Review UTS']], 1);
const KEWAR_TM8_14 = materi([['Wawasan Nusantara'], ['Ketahanan Nasional'], ['Geopolitik Indonesia'], ['Geostrategi Indonesia'], ['Otonomi Daerah'], ['Kewarganegaraan Global'], ['Review UAS']], 8);

const DATA_TM1_7 = materi([['Pengantar Literasi Informasi'], ['Strategi Penelusuran Informasi'], ['Sumber Referensi Akademik'], ['Evaluasi Informasi'], ['Etika Penggunaan Informasi'], ['Pemanfaatan Perpustakaan Digital'], ['Review UTS']], 1);
const DATA_TM8_14 = materi([['Manajemen Referensi (Mendeley/Zotero)'], ['Plagiarisme dan Cara Menghindarinya'], ['Penyusunan Tinjauan Pustaka (Literature Review)'], ['Publikasi Ilmiah'], ['Open Access dan Repositori'], ['Manajemen Data Penelitian'], ['Review UAS']], 8);

const LOGIKA_TM1_7 = materi([['Pengantar Logika dan Pemikiran Kritis'], ['Bahasa dan Fungsi Bahasa'], ['Kesesatan Berpikir (Fallacy) - Bagian 1'], ['Kesesatan Berpikir (Fallacy) - Bagian 2'], ['Proposisi Kategorik'], ['Silogisme Kategorik'], ['Review UTS']], 1);
const LOGIKA_TM8_14 = materi([['Logika Induktif'], ['Berpikir Kritis dalam Memecahkan Masalah'], ['Evaluasi Argumen'], ['Konsep Probabilitas'], ['Analisis Kasus'], ['Pemikiran Kreatif'], ['Review UAS']], 8);

const PKK_TM1_7 = materi([['Pengantar Kolaborasi Keilmuan'], ['Konsep Multidisiplin dan Interdisiplin'], ['Problem-Based Learning'], ['Dinamika Kelompok'], ['Komunikasi Interpersonal'], ['Empati dan Kecerdasan Emosional'], ['Review UTS']], 1);
const PKK_TM8_14 = materi([['Design Thinking - Empathize & Define'], ['Design Thinking - Ideate'], ['Design Thinking - Prototype & Test'], ['Penyelesaian Masalah Kolaboratif'], ['Pembuatan Proyek Akhir'], ['Presentasi Proyek (Bagian 1)'], ['Presentasi Proyek (Bagian 2)']], 8);

const PDK_TM1_7 = materi([['Mindset Wirausaha'], ['Pengenalan Peluang Bisnis'], ['Inovasi dan Kreativitas'], ['Business Model Canvas (BMC)'], ['Validasi Ide Bisnis'], ['Riset Pasar'], ['Review UTS']], 1);
const PDK_TM8_14 = materi([['Strategi Pemasaran dan Branding'], ['Dasar Manajemen Keuangan Bisnis'], ['Rencana Bisnis (Business Plan)'], ['Hukum dan Etika Bisnis'], ['Manajemen Risiko Bisnis'], ['Pitching Ide Bisnis'], ['Presentasi Rencana Bisnis']], 8);


// =====================================================================
// STRUKTUR KURIKULUM (Semester 1 & 2 dibuka; 3–8 terkunci/placeholder)
// =====================================================================
export const SEMESTERS: Semester[] = [
  {
    id: 'sem1',
    number: 1,
    title: 'Semester 1',
    desc: 'Fondasi Akademik, PDB & Dasar Akuntansi (19 SKS)',
    totalSks: 19,
    locked: false,
    groups: [
      {
        title: 'Mata Kuliah Keahlian (Akuntansi)',
        highlight: true,
        courses: [
          {
            code: 'AKK106', newCode: 'FEB25603003', name: 'Akuntansi Keuangan Dasar', sks: 3, iconKey: 'calculator',
            references: AKK106_REF,
            materiTM1_7: AKK106_TM1_7, materiTM8_14: AKK106_TM8_14, flashcardCount: 84, featureBadge: 'Flashcard + Bank Soal + Kuis'
          },
        ],
      },
      {
        title: 'Mata Kuliah Wajib Universitas & PDB',
        courses: [
          { code: 'AGX101', name: 'Agama', sks: 2, iconKey: 'book', materiTM1_7: AGAMA_TM1_7, materiTM8_14: AGAMA_TM8_14 , flashcardCount: 14, featureBadge: 'Flashcard + Kuis' },
          { code: 'NOP103', name: 'Pancasila', sks: 2, iconKey: 'book', materiTM1_7: PANCA_TM1_7, materiTM8_14: PANCA_TM8_14 , flashcardCount: 14, featureBadge: 'Flashcard + Kuis' },
          { code: 'BAI101', name: 'Bahasa Indonesia', sks: 2, iconKey: 'book', materiTM1_7: INDO_TM1_7, materiTM8_14: INDO_TM8_14 , flashcardCount: 14, featureBadge: 'Flashcard + Kuis' },
          { code: 'NOP104', name: 'Kewarganegaraan', sks: 2, iconKey: 'book', materiTM1_7: KEWAR_TM1_7, materiTM8_14: KEWAR_TM8_14 , flashcardCount: 14, featureBadge: 'Flashcard + Kuis' },
          { code: 'SIP107', name: 'Data dan Pustaka', sks: 2, iconKey: 'book', materiTM1_7: DATA_TM1_7, materiTM8_14: DATA_TM8_14 , flashcardCount: 14, featureBadge: 'Flashcard + Kuis' },
          { code: 'PHP103', name: 'Logika dan Pemikiran Kritis', sks: 2, iconKey: 'book', materiTM1_7: LOGIKA_TM1_7, materiTM8_14: LOGIKA_TM8_14 , flashcardCount: 14, featureBadge: 'Flashcard + Kuis' },
          { code: 'MNM107', name: 'Pengantar Kolaborasi Keilmuan', sks: 2, iconKey: 'book', materiTM1_7: PKK_TM1_7, materiTM8_14: PKK_TM8_14 , flashcardCount: 14, featureBadge: 'Flashcard + Kuis' },
          { code: 'MNM106', name: 'Pengembangan Diri Kewirausahaan', sks: 2, iconKey: 'briefcase', materiTM1_7: PDK_TM1_7, materiTM8_14: PDK_TM8_14 , flashcardCount: 14, featureBadge: 'Flashcard + Kuis' },
        ],
      },
    ],
  },
  {
    id: 'sem2',
    number: 2,
    title: 'Semester 2',
    desc: 'Pendalaman Akuntansi, Perpajakan & Bisnis (20 SKS)',
    totalSks: 20,
    locked: false,
    groups: [
      {
        title: 'Mata Kuliah Keahlian (Akuntansi & Pajak)',
        highlight: true,
        courses: [
          {
            code: 'AKK201', newCode: 'FEB25603010', name: 'Akuntansi Keuangan Menengah I', sks: 3, iconKey: 'calculator', prasyarat: 'AKK106 (L)',
            references: AKK201_REF,
            materiTM1_7: AKK201_TM1_7, materiTM8_14: AKK201_TM8_14, flashcardCount: 84, featureBadge: 'Flashcard + Bank Soal + Simulator',
          },
          {
            code: 'AKM201', newCode: 'FEB25603007', name: 'Akuntansi Biaya', sks: 3, iconKey: 'chart', prasyarat: 'AKK106 (L)',
            references: AKM201_REF,
            materiTM1_7: AKM201_TM1_7, materiTM8_14: AKM201_TM8_14, flashcardCount: 84, featureBadge: 'Flashcard + Bank Soal + Simulator',
          },
          {
            code: 'PJK201', newCode: 'FEB25603006', name: 'Perpajakan I', sks: 3, iconKey: 'file',
            references: PJK201_REF,
            materiTM1_7: PJK201_TM1_7, materiTM8_14: PJK201_TM8_14, flashcardCount: 84, featureBadge: 'Flashcard + Bank Soal + Simulator',
          },
          {
            code: 'AKA103', newCode: 'FEB25603009', name: 'Etika & Keterampilan Profesional untuk Akuntan', sks: 2, iconKey: 'award',
            references: [
              'Duska, R., Duska, B. S., & Kury, K. W. Accounting Ethics (3rd ed.).',
              'AICPA Code of Professional Conduct.',
              'RPS Etika & Keterampilan Profesional untuk Akuntan, FEB UNAIR.',
            ],
            materiTM1_7: materi([
              ['Hakikat Akuntansi & Kesulitan Etis Utama (True Disclosure)', 'Duska 1'],
              ['Pengukuran & Pelaporan: Laporan Keuangan, Nilai Aset, COGS', 'Duska 1–2'],
              ['Pengantar Etika: Definisi, Dimensi & Tingkatan', 'Duska 2'],
              ['Kode Etik Profesi & Prinsip AICPA', 'AICPA · Duska 3'],
              ['Teori Moral untuk Akuntan (Egoisme, Utilitarianisme, Deontologi)', 'Duska 3'],
              ['Etika Pengungkapan & Penerapan pada Profesi Akuntan', 'Duska 4'],
              ['Review & Studi Kasus UTS', '—'],
            ], 1),
            materiTM8_14: materi([
              ['Hubungan Etika dengan Moral & Agama (termasuk Etika Bisnis Islam)', 'RPS 8'],
              ['Sikap Etis: Diversity, Inclusion, Equity & Penghormatan Hak', 'RPS 9'],
              ['Kebutuhan Industri terhadap Keahlian Profesional Akuntan', 'RPS 10'],
              ['Tata Kelola Perusahaan & Kepatuhan Etika Bisnis', 'RPS 11'],
              ['Kepemimpinan Etis, Leadership 4.0 & Soft-Skilled Leadership', 'RPS 12'],
              ['Atribut Komunikasi yang Diharapkan Industri', 'RPS 13'],
              ['Integrasi Etika, Kepemimpinan & Komunikasi + Review', 'RPS 14'],
            ], 8),
            flashcardCount: 84, featureBadge: 'Flashcard + Bank Soal + Kuis',
          },
        ],
      },
      {
        title: 'Mata Kuliah Pendukung (Bisnis & Ekonomi)',
        courses: [
          {
            code: 'MNU101', newCode: 'FEB25603004', name: 'Pengantar Bisnis', sks: 3, iconKey: 'briefcase',
            references: MNU101_REF,
            materiTM1_7: MNU101_TM1_7, materiTM8_14: MNU101_TM8_14,
            flashcardCount: 88, featureBadge: 'Flashcard + Bank Soal + Kuis',
          },
          {
            code: 'EKT109', newCode: 'FEB25603005', name: 'Pengantar Teori Ekonomi', sks: 3, iconKey: 'chart',
            references: EKT109_REF,
            materiTM1_7: EKT109_TM1_7, materiTM8_14: EKT109_TM8_14,
            flashcardCount: 126, featureBadge: 'Flashcard + Bank Soal + Simulator',
          },
          {
            code: 'MAS122', newCode: 'FEB25603008', name: 'Statistik untuk Akuntan', sks: 3, iconKey: 'chart', prasyarat: 'AKK106 (L)',
            references: MAS122_REF,
            materiTM1_7: MAS122_TM1_7, materiTM8_14: MAS122_TM8_14,
            flashcardCount: 84, featureBadge: 'Flashcard + Bank Soal + Kuis',
          },
        ],
      },
    ],
  },
  {
    id: 'sem3',
    number: 3,
    title: 'Semester 3',
    desc: 'Pengantar Manajemen, Keuangan, SIA & Sektor Publik',
    totalSks: 21,
    locked: false,
    groups: [
      {
        title: 'Mata Kuliah Keahlian',
        highlight: true,
        courses: [
          {
            code: 'AKK202', newCode: 'FEB25603013', name: 'Akuntansi Keuangan Menengah II', sks: 3, iconKey: 'calculator', prasyarat: 'AKK106 (L)',
            references: AKK202_REF,
            materiTM1_7: AKK202_TM1_7, materiTM8_14: AKK202_TM8_14, flashcardCount: 94, featureBadge: 'Flashcard + Bank Soal + Kuis',
          },
          {
            code: 'MNU108', newCode: 'FEB25603011', name: 'Pengantar Manajemen', sks: 3, iconKey: 'briefcase', prasyarat: 'MNU101 (L)',
            references: MNU108_REF,
            materiTM1_7: MNU108_TM1_7, materiTM8_14: MNU108_TM8_14,
            flashcardCount: 111, featureBadge: 'Flashcard + Bank Soal + Kuis',
          },
          {
            code: 'AKK203', newCode: 'FEB25603014', name: 'Akuntansi Sektor Publik', sks: 3, iconKey: 'book', prasyarat: 'AKK106 (L)',
            references: AKK203_REF,
            materiTM1_7: AKK203_TM1_7, materiTM8_14: AKK203_TM8_14, flashcardCount: 84, featureBadge: 'Flashcard + Bank Soal + Kuis',
          },
          {
            code: 'SII306', newCode: 'FEB25603016', name: 'Sistem Informasi Akuntansi', sks: 3, iconKey: 'book', prasyarat: 'AKK106 (L)',
            references: SII306_REF,
            materiTM1_7: SII306_TM1_7, materiTM8_14: SII306_TM8_14,
            flashcardCount: 105, featureBadge: 'Flashcard + Bank Soal + Kuis',
          },
          {
            code: 'PJK301', newCode: 'FEB25603015', name: 'Perpajakan II', sks: 3, iconKey: 'file', prasyarat: 'PJK201 (L)',
            references: PJK301_REF,
            materiTM1_7: PJK301_TM1_7, materiTM8_14: PJK301_TM8_14, flashcardCount: 84, featureBadge: 'Flashcard + Bank Soal + Kuis',
          },
          {
            code: 'MNK102', newCode: 'FEB25603012', name: 'Manajemen Keuangan', sks: 3, iconKey: 'briefcase', prasyarat: 'MNU101 (L)',
            references: MNK102_REF,
            materiTM1_7: MNK102_TM1_7, materiTM8_14: MNK102_TM8_14, flashcardCount: 90, featureBadge: 'Flashcard + Bank Soal + Kuis',
          },
          {
            code: 'AKA201', newCode: 'FEB25603017', name: 'Pengauditan Berbasis Risiko I', sks: 3, iconKey: 'award', prasyarat: 'AKK201 (T)',
            references: AKA201_REF,
            materiTM1_7: AKA201_TM1_7, materiTM8_14: AKA201_TM8_14, flashcardCount: 168, featureBadge: 'Flashcard + Bank Soal + Kuis',
          },
        ],
      },
    ],
  },
  {
    id: 'sem4',
    number: 4,
    title: 'Semester 4',
    desc: 'Akuntansi Manajemen, Akuntansi Keuangan Lanjutan, Audit, Pasar Modal & Sistem Informasi Manajemen',
    totalSks: 20,
    locked: false,
    groups: [
      {
        title: 'Mata Kuliah Keahlian',
        highlight: true,
        courses: [
          {
            code: 'AKM301', newCode: 'FEB25603020', name: 'Akuntansi Manajemen', sks: 3, iconKey: 'chart', prasyarat: 'AKM201 (T)',
            references: AKM202_REF,
            materiTM1_7: AKM202_TM1_7, materiTM8_14: AKM202_TM8_14, flashcardCount: 84, featureBadge: 'Flashcard + Bank Soal + Kuis',
          },
          { code: 'MNK314', newCode: 'FEB25603018', name: 'Pengantar Pasar Modal', sks: 3, iconKey: 'chart', prasyarat: 'MNK102 (T)', materiTM1_7: [], materiTM8_14: [] },
          { code: 'AKK207', newCode: 'FEB25603019', name: 'Akuntansi Keuangan Menengah III', sks: 2, iconKey: 'calculator', prasyarat: 'AKK106 (L)', materiTM1_7: [], materiTM8_14: [] },
          { code: 'SII203', newCode: 'FEB25603021', name: 'Sistem Informasi Manajemen', sks: 3, iconKey: 'book', prasyarat: 'SII306 (T)', materiTM1_7: [], materiTM8_14: [] },
          { code: 'AKA304', newCode: 'FEB25603022', name: 'Internal Audit', sks: 3, iconKey: 'file', prasyarat: 'SII306 (T)', materiTM1_7: [], materiTM8_14: [] },
          { code: 'AKA202', newCode: 'FEB25603023', name: 'Pengauditan Berbasis Risiko II', sks: 3, iconKey: 'award', prasyarat: 'AKA201 (T)', materiTM1_7: [], materiTM8_14: [] },
          { code: 'AKK304', newCode: 'FEB25603024', name: 'Akuntansi Keuangan Lanjutan I: Konsep dan Penerapan', sks: 3, iconKey: 'calculator', prasyarat: 'AKK201 (T)', materiTM1_7: [], materiTM8_14: [] },
        ],
      },
    ],
  },
  {
    id: 'sem5',
    number: 5,
    title: 'Semester 5',
    desc: 'Praktik Perpajakan, Akuntansi Keuangan Lanjutan II, Teori Akuntansi, Manajemen Stratejik & Metode Penelitian',
    totalSks: 21,
    locked: false,
    groups: [
      {
        title: 'Mata Kuliah Keahlian',
        highlight: true,
        courses: [
          { code: 'PJK302', newCode: 'FEB25603025', name: 'Praktik Perpajakan', sks: 3, iconKey: 'file', prasyarat: 'PJK301 (T)', materiTM1_7: [], materiTM8_14: [] },
          { code: 'AKK305', newCode: 'FEB25603026', name: 'Akuntansi Keuangan Lanjutan II: Konsep dan Penerapan', sks: 3, iconKey: 'calculator', prasyarat: 'AKK202 (T)', materiTM1_7: [], materiTM8_14: [] },
          { code: 'AKK401', name: 'Teori Akuntansi', sks: 3, iconKey: 'book', prasyarat: 'AKK201 (T)', materiTM1_7: [], materiTM8_14: [] },
          {
            code: 'MNU307', name: 'Manajemen Strategik', sks: 3, iconKey: 'briefcase', prasyarat: 'MNU101 (L)',
            references: MNU307_REF,
            materiTM1_7: MNU307_TM1_7, materiTM8_14: MNU307_TM8_14,
            flashcardCount: 218, featureBadge: 'Flashcard + Bank Soal + Kuis',
          },
          { code: 'AKA306', name: 'Pengantar Praktik Pengauditan', sks: 3, iconKey: 'award', prasyarat: 'AKA202 (T)', materiTM1_7: [], materiTM8_14: [] },
          { code: 'AKS301', name: 'Accounting Data Analytics', sks: 3, iconKey: 'chart', prasyarat: 'SII203 (T)', materiTM1_7: [], materiTM8_14: [] },
          { code: 'PNE402', name: 'Metode Penelitian Akuntansi', sks: 3, iconKey: 'book', prasyarat: 'MAS122 (T)', materiTM1_7: [], materiTM8_14: [] },
        ],
      },
    ],
  },
  { id: 'sem6', number: 6, title: 'Semester 6', desc: 'Analisis Bisnis & Pelaporan', totalSks: 0, locked: true, groups: [] },
  { id: 'sem7', number: 7, title: 'Semester 7', desc: 'Konsentrasi & Mata Kuliah Pilihan', totalSks: 0, locked: true, groups: [] },
  { id: 'sem8', number: 8, title: 'Semester 8', desc: 'Skripsi / Tugas Akhir', totalSks: 0, locked: true, groups: [] },
];

// ---- Siklus laporan (untuk Mega Menu "Laporan") --------------------
export const LAPORAN_DATA = [
  {
    title: 'Akuntansi Keuangan',
    iconKey: 'file' as const,
    items: [
      'Income Statement & Comprehensive Income', 'Statement of Financial Position',
      'Statement of Cash Flows', 'Bank Reconciliation Worksheet',
      'Receivables Aging & Allowance Schedule', 'Notes Receivable Amortization Schedule',
      'Transfer of Receivables Journal Worksheet', 'Corrected Ending Inventory Schedule',
      'Inventory Cost-Flow Schedule', 'LCNRV & Inventory Loss Recovery Schedule',
      'Gross Profit Method Worksheet', 'Retail Inventory Method Worksheet',
      'Inventory Analysis Worksheet',
    ],
  },
  {
    title: 'Akuntansi Manajemen',
    iconKey: 'chart' as const,
    items: [
      'Laporan Biaya Produksi', 'Harga Pokok Penjualan (HPP)',
      'Analisis Break Even Point (BEP)', 'Laporan Anggaran (Budget)',
      'Analisis Varians Biaya', 'Laporan Kinerja Manajerial',
    ],
  },
];

// ---- Util pencarian: ratakan semua mata kuliah jadi satu daftar -----
export interface FlatCourse {
  course: import('../types').Course;
  semesterId: string;
  semesterTitle: string;
}

export const ALL_COURSES: FlatCourse[] = SEMESTERS.filter((s) => !s.locked).flatMap((s) =>
  s.groups.flatMap((g) =>
    g.courses.map((course) => ({ course, semesterId: s.id, semesterTitle: s.title }))
  )
);
