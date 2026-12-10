type ReferenceLink = { label: string; url: string };

export const courseReferenceLinks: Partial<Record<string, ReferenceLink[]>> = {
  MAS122: [
    { label: 'OpenStax, Rice University · Introductory Business Statistics 2e', url: 'https://openstax.org/details/books/introductory-business-statistics-2e' },
    { label: 'NIST · Model dan asumsi ANOVA satu arah', url: 'https://www.itl.nist.gov/div898/handbook/prc/section4/prc422.htm' },
    { label: 'Penn State · Estimasi dan prediksi dalam regresi', url: 'https://online.stat.psu.edu/stat501/Lesson03' },
    { label: 'Hyndman dan Athanasopoulos · Forecasting: Principles and Practice 3e', url: 'https://otexts.com/fpp3/arima.html' },
  ],
  MNU101: [
    { label: 'OpenStax, Rice University · Introduction to Business', url: 'https://openstax.org/books/introduction-business/pages/preface' },
    { label: 'AHU Kementerian Hukum · Informasi perseroan dan badan usaha', url: 'https://portal.ahu.go.id/page/faq/faq-perseroan' },
    { label: 'Toyota · Toyota Production System', url: 'https://global.toyota/en/company/vision-and-philosophy/production-system/' },
    { label: 'ASQ · Total Quality Management', url: 'https://asq.org/quality-resources/total-quality-management' },
    { label: 'ASQ · Six Sigma', url: 'https://asq.org/quality-resources/six-sigma' },
  ],
  PJK301: [
    { label: 'JDIH Kementerian Keuangan · Teks regulasi', url: 'https://jdih.kemenkeu.go.id/' },
    { label: 'Direktorat Jenderal Pajak · Peraturan pajak', url: 'https://www.pajak.go.id/id/peraturan' },
  ],
  SII306: [
    { label: 'McGraw Hill · Richardson, Chang & Smith, edisi ke-4', url: 'https://www.mheducation.co.uk/accounting-information-systems-ise-9781266188350-emea-group' },
    { label: 'Object Management Group · Spesifikasi BPMN', url: 'https://www.omg.org/spec/BPMN/2.0.2/' },
  ],
  AKK202: [
    { label: 'Wiley · Kieso, Weygandt & Warfield, IFRS edisi ke-5', url: 'https://www.wiley.com/en-gb/shop/general-introductory-accounting/intermediate-accounting-ifrs-international-adaptation-5th-edition-p-9781394276035R150' },
    { label: 'IFRS Foundation · Standar IFRS dan IAS', url: 'https://www.ifrs.org/issued-standards/list-of-standards/' },
    { label: 'Ikatan Akuntan Indonesia · SAK Indonesia', url: 'https://web.iaiglobal.or.id/Berita-IAI/detail/standar_akuntansi_keuangan_indonesia' },
  ],
};
