import type { ContentBlock } from '../../../types';

export const FOREMAN_BOND_DISCOUNT_CASE: ContentBlock = {
  kind: 'solution-reveal',
  title: 'Latihan Kieso - Foreman Cleaners: Obligasi Diskonto Semesteran (E13.5 dengan data E13.4, Kieso p. 1150)',
  prompt: 'Data E13.4: Foreman Cleaners menerbitkan obligasi **€800.000**, bunga kupon 10% per tahun dibayar setiap **1 Juli dan 1 Januari**, jangka waktu 20 tahun, tertanggal **1 Januari 2025**, pada harga **84,95** untuk menghasilkan yield 12%. E13.5: dengan metode bunga efektif, catat (a) penerbitan 1 Januari 2025, (b) pembayaran bunga dan amortisasi 1 Juli 2025, dan (c) akrual bunga dan amortisasi 31 Desember 2025.',
  blocks: [
    {
      kind: 'table',
      headers: ['Tanggal', 'Kas bunga (5%)', 'Beban bunga (6%)', 'Amortisasi diskonto', 'Nilai tercatat'],
      rows: [
        ['1 Januari 2025', '-', '-', '-', '€679.600'],
        ['1 Juli 2025', '€40.000', '€679.600 × 6% = €40.776', '€776', '€680.376'],
        ['31 Desember 2025', '€40.000', '€680.376 × 6% = €40.822,56 ≈ €40.823', '€823', '€681.199']
      ],
      caption: 'Harga = 0,8495 × €800.000 = €679.600; diskonto awal €120.400. Kupon semesteran = €800.000 × 10% ÷ 2 = €40.000; tarif efektif semesteran = 12% ÷ 2 = 6%.'
    },
    {
      kind: 'journal',
      caption: '(a) 1 Januari 2025 - penerbitan pada 84,95',
      lines: [
        { account: 'Cash', debit: '€679.600' },
        { account: 'Bonds Payable', credit: '€679.600', isCredit: true }
      ]
    },
    {
      kind: 'journal',
      caption: '(b) 1 Juli 2025 - pembayaran bunga dan amortisasi diskonto',
      lines: [
        { account: 'Interest Expense', debit: '€40.776' },
        { account: 'Bonds Payable', credit: '€776', isCredit: true },
        { account: 'Cash', credit: '€40.000', isCredit: true }
      ]
    },
    {
      kind: 'journal',
      caption: '(c) 31 Desember 2025 - akrual bunga (dibayar 1 Januari 2026) dan amortisasi diskonto',
      lines: [
        { account: 'Interest Expense', debit: '€40.823' },
        { account: 'Interest Payable', credit: '€40.000', isCredit: true },
        { account: 'Bonds Payable', credit: '€823', isCredit: true }
      ]
    }
  ]
};

export const SPENCER_AMORTIZATION_SCHEDULE_CASE: ContentBlock = {
  kind: 'solution-reveal',
  title: 'Latihan Kieso - Spencer plc: Tarif Efektif dan Skedul Amortisasi (E13.6, Kieso p. 1150)',
  prompt: 'Spencer plc menjual obligasi 10% bernilai jatuh tempo **£3.000.000** seharga **£2.783.724**. Obligasi tertanggal **1 Januari 2025**, jatuh tempo **1 Januari 2030**, bunga dibayar tahunan setiap 1 Januari. Susun skedul beban bunga dan amortisasi diskonto dengan metode bunga efektif (petunjuk: tarif efektif harus dihitung).',
  blocks: [
    { kind: 'h3', text: 'Langkah 1 - tarif efektif' },
    {
      kind: 'formula',
      text: '\\text{£2.783.724}=\\text{£3.000.000}\\times(1+i)^{-5}+\\text{£300.000}\\times\\frac{1-(1+i)^{-5}}{i}'
    },
    {
      kind: 'formula',
      text: 'i=12\\%:\\quad\\text{£3.000.000}\\times 0{,}56743+\\text{£300.000}\\times 3{,}60478=\\text{£1.702.290}+\\text{£1.081.434}=\\text{£2.783.724}',
      note: 'Harga di bawah nominal berarti tarif efektif di atas 10%. Dengan faktor tabel nilai kini 5 desimal seperti Kieso, 12% menghasilkan harga jual tersebut (selisih pembulatan tabel diserap amortisasi terakhir).'
    },
    { kind: 'h3', text: 'Langkah 2 - skedul amortisasi' },
    {
      kind: 'table',
      headers: ['Tanggal', 'Kas dibayar (10%)', 'Beban bunga (12%)', 'Amortisasi diskonto', 'Nilai tercatat'],
      rows: [
        ['1/1/2025', '-', '-', '-', '£2.783.724'],
        ['1/1/2026', '£300.000', '£334.047', '£34.047', '£2.817.771'],
        ['1/1/2027', '£300.000', '£338.133', '£38.133', '£2.855.904'],
        ['1/1/2028', '£300.000', '£342.708', '£42.708', '£2.898.612'],
        ['1/1/2029', '£300.000', '£347.833', '£47.833', '£2.946.445'],
        ['1/1/2030', '£300.000', '£353.555', '£53.555', '£3.000.000'],
        ['Total', '£1.500.000', '£1.716.276', '£216.276', '-']
      ],
      caption: 'Beban bunga = nilai tercatat awal × 12%, dibulatkan ke pound terdekat (2025: £2.783.724 × 12% = £334.046,88 ≈ £334.047).'
    },
    {
      kind: 'callout',
      variant: 'info',
      title: 'Pembulatan tahun terakhir',
      text: 'Amortisasi tahun terakhir (£3.000.000 − £2.946.445 = £53.555) menyerap selisih pembulatan, sehingga beban bunga 2029 menjadi £353.555 dan nilai tercatat tepat £3.000.000 saat jatuh tempo (Kieso p. 1150 untuk data soal).'
    },
    { kind: 'h3', text: 'Langkah 3 - jurnal terkait' },
    {
      kind: 'journal',
      caption: '1 Januari 2025 - penerbitan',
      lines: [
        { account: 'Cash', debit: '£2.783.724' },
        { account: 'Bonds Payable', credit: '£2.783.724', isCredit: true }
      ]
    },
    {
      kind: 'journal',
      caption: '31 Desember 2025 - akrual bunga tahun pertama dan amortisasi diskonto',
      lines: [
        { account: 'Interest Expense', debit: '£334.047' },
        { account: 'Interest Payable', credit: '£300.000', isCredit: true },
        { account: 'Bonds Payable', credit: '£34.047', isCredit: true }
      ]
    },
    {
      kind: 'journal',
      caption: '1 Januari 2026 - pembayaran bunga',
      lines: [
        { account: 'Interest Payable', debit: '£300.000' },
        { account: 'Cash', credit: '£300.000', isCredit: true }
      ]
    },
    {
      kind: 'journal',
      caption: '1 Januari 2030 - pelunasan pokok dan kupon terakhir saat jatuh tempo (kupon £300.000 berasal dari akrual 31 Desember 2029)',
      lines: [
        { account: 'Bonds Payable', debit: '£3.000.000' },
        { account: 'Interest Payable', debit: '£300.000' },
        { account: 'Cash', credit: '£3.300.000', isCredit: true }
      ]
    }
  ]
};

