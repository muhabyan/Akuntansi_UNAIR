import type { ContentBlock } from '../../types';

export const UAS_TOOLS: ContentBlock[] = [
  { kind: 'section', layer: 'main', title: 'Latihan interaktif — Assertions, COSO, dan prosedur', blocks: [
    { kind: 'interactive-match', spec: { title: 'Asersi yang relevan', instruction: 'Pilih asersi utama berdasarkan temuan. Dalam kasus nyata bisa ada lebih dari satu.', choices: ['Occurrence', 'Existence', 'Completeness', 'Valuation', 'Cut-off', 'Rights and obligations'], pairs: [
      { id: 'a1', prompt: 'Sales fiktif di jurnal', answer: 'Occurrence', feedback: 'Transaksi tercatat belum tentu terjadi.' },
      { id: 'a2', prompt: 'Barang di daftar tidak ada secara fisik', answer: 'Existence' },
      { id: 'a3', prompt: 'Utang supplier belum dicatat', answer: 'Completeness' },
      { id: 'a4', prompt: 'Barang rusak dicatat di atas NRV', answer: 'Valuation' },
      { id: 'a5', prompt: 'Transfer control Januari dicatat Desember', answer: 'Cut-off' },
      { id: 'a6', prompt: 'Barang konsinyasi supplier diakui milik sendiri', answer: 'Rights and obligations' }
    ] } },
    { kind: 'interactive-match', spec: { title: 'COSO — lima komponen', choices: ['Control environment','Risk assessment','Control activities','Information and communication','Monitoring activities'], pairs: [
      {id:'c1',prompt:'Tone at the top dan akuntabilitas',answer:'Control environment'},
      {id:'c2',prompt:'Identifikasi risiko ERP baru',answer:'Risk assessment'},
      {id:'c3',prompt:'Three-way match',answer:'Control activities'},
      {id:'c4',prompt:'Exception report disampaikan ke supervisor',answer:'Information and communication'},
      {id:'c5',prompt:'Evaluasi berkala efektivitas kontrol dan remediation',answer:'Monitoring activities'}
    ] } },
    { kind: 'interactive-match', spec: { title: 'Fraud triangle', choices: ['Pressure / incentive','Opportunity','Rationalization'], pairs: [
      {id:'f1',prompt:'Bonus terancam hilang jika laba turun',answer:'Pressure / incentive'},
      {id:'f2',prompt:'CFO dapat override jurnal tanpa review',answer:'Opportunity'},
      {id:'f3',prompt:'Pelaku menganggap hanya meminjam uang sementara',answer:'Rationalization'}
    ] } },
    { kind: 'interactive-match', spec: { title: 'Arah dan tujuan prosedur', choices: ['Vouching','Tracing','Recalculation','Reperformance','Test of controls','Substantive test of details'], pairs: [
      {id:'p1',prompt:'Jurnal sales menuju bukti transfer control',answer:'Vouching'},
      {id:'p2',prompt:'Receiving report ke AP ledger',answer:'Tracing'},
      {id:'p3',prompt:'Hitung ulang beban bunga',answer:'Recalculation'},
      {id:'p4',prompt:'Jalankan ulang rekonsiliasi sebagai teknik bukti',answer:'Reperformance'},
      {id:'p5',prompt:'Tujuan: mengecek approval bekerja sepanjang periode',answer:'Test of controls'},
      {id:'p6',prompt:'Tujuan: menguji nilai invoice terhadap kontrak',answer:'Substantive test of details'}
    ] } },
    { kind: 'interactive-match', spec: { title: 'Standar audit — recall', choices: ['SA230','SA240','SA315','SA320','SA330','SA450','SA500','SA520','SA705','SA706'], pairs: [
      {id:'s1',prompt:'Dokumentasi',answer:'SA230'}, {id:'s2',prompt:'Fraud',answer:'SA240'}, {id:'s3',prompt:'Identifikasi dan penilaian risiko',answer:'SA315'}, {id:'s4',prompt:'Materiality planning',answer:'SA320'}, {id:'s5',prompt:'Respons risiko',answer:'SA330'}, {id:'s6',prompt:'Evaluasi salah saji',answer:'SA450'}, {id:'s7',prompt:'Bukti audit',answer:'SA500'}, {id:'s8',prompt:'Prosedur analitis',answer:'SA520'}, {id:'s9',prompt:'Modifikasi opini',answer:'SA705'}, {id:'s10',prompt:'Emphasis of Matter',answer:'SA706'}
    ] } },
    { kind:'table-fill', spec: { title:'Drill hitungan — isi hasil, bukan sekadar hafal', instruction:'Angka Rp juta; masukkan persen sebagai persen. Toleransi pembulatan 0,02 untuk hasil biasa.', headers:['Data','Hasil'], rows:[
      {id:'r1',label:'AR 5%, IR 80%, CR 50%; DR (%)',cells:[{id:'r1a',answer:12.5,tolerance:0.02,answerType:'number'}]},
      {id:'r2',label:'PBT 900, ilustrasi 5%; materiality',cells:[{id:'r2a',answer:45,tolerance:0.02}]},
      {id:'r3',label:'CA 900, CL 600; current ratio',cells:[{id:'r3a',answer:1.5,tolerance:0.02}]},
      {id:'r4',label:'Sales 1000, COGS 720; GPM (%)',cells:[{id:'r4a',answer:28,tolerance:0.02}]},
      {id:'r5',label:'Inventory turnover 4,1x; DIO (365 hari)',cells:[{id:'r5a',answer:89.02,tolerance:0.02}]}
    ] } },
    { kind:'table', title:'Audit program — template tulis tangan', stackOnMobile:'always', headers:['Finding/risiko','Akun/asersi','Kontrol dan TOC','Substantive dan bukti','Kesimpulan'], rows:[
      ['Isi dari fakta kasus','Akun dan asersi spesifik','Kontrol yang diharapkan; cara uji efektivitas','Jenis, timing, extent, sumber bukti','Bersyarat pada hasil; tindak lanjut'],
      ['Goods received belum dicatat','AP completeness/cut-off','Review unmatched GRN; uji tanda review','Tracing GRN/subsequent invoices ke AP/GL','Evaluasi salah saji dan revisi risiko']
    ] }
  ] }
];
