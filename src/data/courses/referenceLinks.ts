type ReferenceLink = { label: string; url: string };

export const courseReferenceLinks: Partial<Record<string, ReferenceLink[]>> = {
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
