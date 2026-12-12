import { recentOpportunities, watchedOpportunities } from './opportunityInventory';
import { accountingCaseCompetitions } from './accountingCaseCompetitions';
import { scholarshipUpdates, scholarshipWatch } from './scholarshipUpdates';
import { verifiedStudentCompetitions } from './verifiedStudentCompetitions';
import dailyFeed from './opportunitiesDaily.json';

export type OpportunityKind = 'lomba' | 'beasiswa';
export type OpportunityStatus = 'open' | 'upcoming' | 'review' | 'watch' | 'closed';

export interface Opportunity {
  id: string;
  updatedAt?: string;
  kind: OpportunityKind;
  title: string;
  organization: string;
  category: string;
  participants: string;
  description: string;
  requirements: string[];
  preparation: string[];
  eligibilityPending?: string;
  registration: { opens: string; closes: string; closesAt?: string; wave?: string; url?: string };
  timeline?: { label: string; start: string; end?: string }[];
  fee?: string;
  benefit?: string;
  source: string;
  furtherReading?: { label: string; url: string };
  checked: string;
}

export interface WatchedOpportunity {
  id: string;
  updatedAt?: string;
  kind: OpportunityKind;
  title: string;
  organization: string;
  category: string;
  participants: string;
  description: string;
  requirements: string[];
  preparation: string[];
  watch: { month: string; evidence: string };
  source: string;
  furtherReading?: { label: string; url: string };
  checked: string;
}

export type OpportunityRecord = Opportunity | WatchedOpportunity;

const foundation: Opportunity[] = [
  {
    id: 'iaf-business-case-2026', kind: 'lomba',
    title: '28th IAF Business Case Competition', organization: 'Indonesia Accounting Fair FEB UI',
    category: 'Business case', participants: 'Tim mahasiswa',
    eligibilityPending: 'Booklet belum dapat diverifikasi untuk program studi, asal kampus, dan jumlah anggota tim.',
    description: 'Analisis masalah bisnis dan susun rekomendasi strategis untuk kasus yang dibagikan pada babak penyisihan.',
    requirements: ['Periksa syarat prodi dan komposisi tim di booklet resmi sebelum membayar.'],
    preparation: ['Daftarkan tim melalui portal IAF dan ikuti petunjuk dalam booklet.', 'Analisis kasus penyisihan yang dibagikan panitia dan siapkan solusi untuk dinilai.'],
    registration: { opens: '2026-11-04', closes: '2026-12-13', wave: 'Gelombang normal', url: 'https://iaf-febui.com/registration-bcc' },
    timeline: [
      { label: 'Kasus penyisihan dibagikan', start: '2026-12-20' },
      { label: 'Pengumuman 15 besar', start: '2027-01-20' },
      { label: 'Babak utama', start: '2027-02-04', end: '2027-02-20' },
    ],
    fee: 'Rp199.000 per tim pada gelombang normal',
    benefit: 'Panitia mengumumkan hadiah hingga USD 1.028.',
    furtherReading: { label: 'Booklet dan kontak panitia IAF', url: 'https://linktr.ee/iaffebui' },
    source: 'https://id.linkedin.com/company/indonesia-accounting-fair-feb-ui', checked: '2026-12-03',
  },
  {
    id: 'ibpc-adai-2027', kind: 'lomba',
    title: 'International Business Plan Competition 2027', organization: 'Asosiasi Dosen Akuntansi Indonesia',
    category: 'Rencana bisnis', participants: 'Tim berisi 3 mahasiswa',
    description: 'Susun proposal usaha yang menjelaskan ide bisnis, kelayakan investasi, dan strategi keuangannya.',
    requirements: ['Jalur mandiri untuk tiga mahasiswa dalam satu tim.', 'Siapkan data kampus dan dosen pembimbing.'],
    preparation: ['Daftarkan judul rencana bisnis dan data tim.', 'Lengkapi administrasi dan unggah proposal lewat dasbor panitia.'],
    registration: { opens: '2026-10-09', closes: '2026-12-31', wave: 'Tim mandiri', url: 'https://ibpc.adai.or.id/register-mandiri' },
    timeline: [
      { label: 'Batas unggah proposal', start: '2027-01-31' },
      { label: 'Pengumuman penyisihan', start: '2027-02-28' },
      { label: 'Semifinal', start: '2027-04-01' },
      { label: 'Final dan pengumuman juara', start: '2027-05-01' },
    ],
    fee: 'Rp500.000 per tim mandiri',
    source: 'https://ibpc.adai.or.id/', checked: '2026-12-03',
  },
  {
    id: 'iaf-accounting-2026', kind: 'lomba',
    title: '28th IAF Accounting Competition', organization: 'Indonesia Accounting Fair FEB UI',
    category: 'Kompetisi akuntansi', participants: 'Tim mahasiswa',
    eligibilityPending: 'Ketentuan jenjang, kampus, dan jumlah anggota tim dalam booklet belum terverifikasi.',
    description: 'Kompetisi akuntansi dengan penyisihan, penulisan esai, presentasi video, dan beberapa babak penilaian kasus.',
    requirements: ['Cek jumlah anggota tim dan persyaratan akademik di booklet penyelenggara.'],
    preparation: ['Daftarkan tim di portal IAF dan ikuti penyisihan.', 'Jika lolos, siapkan esai singkat dan video presentasi sesuai ketentuan.'],
    registration: { opens: '2026-11-04', closes: '2026-12-13', wave: 'Gelombang normal', url: 'https://iaf-febui.com/registration-acc' },
    timeline: [
      { label: 'Penyisihan', start: '2026-12-21' },
      { label: 'Esai singkat dan video presentasi', start: '2027-01-03', end: '2027-01-14' },
      { label: 'Semifinal', start: '2027-02-08' },
      { label: 'Babak final', start: '2027-02-18', end: '2027-02-20' },
    ],
    benefit: 'Panitia mengumumkan hadiah hingga USD 1.028.',
    furtherReading: { label: 'Booklet dan kontak panitia IAF', url: 'https://linktr.ee/iaffebui' },
    source: 'https://id.linkedin.com/company/indonesia-accounting-fair-feb-ui', checked: '2026-12-03',
  },
  {
    id: 'mdj-2027', kind: 'beasiswa',
    title: 'Masa Depan Jakarta Scholarship 2027', organization: 'BAZNAS (BAZIS) Provinsi DKI Jakarta',
    category: 'Bantuan biaya kuliah', participants: 'Mahasiswa aktif D3, D4, atau S1 ber-KTP DKI Jakarta',
    description: 'Bantuan biaya studi bagi mahasiswa ber-KTP DKI Jakarta dari keluarga prasejahtera. Kampus boleh berada di luar Jakarta jika memenuhi ketentuan penyelenggara.',
    requirements: [
      'Untuk S1/D4, batasnya semester 7. Semester 3–7 wajib melampirkan KHS atau transkrip dengan IPK minimal 2,50. Semester 1 melampirkan KRS tanpa syarat IPK minimum. Untuk D3, batasnya semester 5.',
      'Beragama Islam, ber-KTP DKI Jakarta, dan berasal dari keluarga prasejahtera.',
      'Tidak sedang menerima bantuan pendidikan sejenis dan mendapat izin orang tua atau wali.',
    ],
    preparation: [
      'Siapkan dokumen identitas, KTM, surat aktif kuliah, foto, dan SKTM.',
      'Lengkapi KHS atau transkrip dan dokumen pernyataan sesuai semester. Ikuti format dan ketentuan di portal penyelenggara.',
    ],
    registration: { opens: '2026-11-16', closes: '2026-12-06', url: 'https://mdj.baznasbazisdki.id/' },
    timeline: [{ label: 'Pengumuman penerima', start: '2027-01-18' }],
    fee: 'Gratis',
    benefit: 'Bantuan UKT dan biaya penunjang pendidikan, pembinaan karakter, pelatihan, serta kegiatan sosial.',
    source: 'https://mdj.baznasbazisdki.id/berita/pembukaan-pendaftaran-penerima-manfaat-program-masa-depan-jakarta-scholarship-tahun-2027', checked: '2026-12-03',
  },
  {
    id: 'bakti-bca-2027', kind: 'beasiswa',
    title: 'Beasiswa Bakti BCA 2027', organization: 'PT Bank Central Asia Tbk',
    category: 'Bantuan biaya kuliah', participants: 'Mahasiswa S1 PTN',
    description: 'Program dukungan pendidikan dan pengembangan kapasitas untuk mahasiswa sarjana perguruan tinggi negeri.',
    requirements: ['Kriteria bergantung pada jalur bantuan finansial, prestasi akademik, atau bakat dan prestasi.'],
    preparation: ['Rincian seleksi dan syarat tiap jalur tercantum dalam pengumuman resmi BCA.'],
    registration: { opens: '2026-08-03', closes: '2026-09-30' },
    benefit: 'Bantuan pendidikan dan program pengembangan diri.',
    source: 'https://www.bca.co.id/id/tentang-bca/media-riset/pressroom/siaran-pers/2026/08/10/04/11/beasiswa-bakti-bca-2027-resmi-dibuka-komitmen-cetak-talenta-muda', checked: '2026-12-03',
  },
  {
    id: 'pembangunan-jaya-2026', kind: 'beasiswa',
    title: 'Beasiswa Pembangunan Jaya 2026/2027', organization: 'Yayasan Marga Pembangunan Jaya',
    category: 'Bantuan biaya kuliah', participants: 'Mahasiswa dari perguruan tinggi mitra, termasuk UNAIR',
    description: 'Bantuan pendidikan dari Yayasan Marga Pembangunan Jaya dengan pendaftaran yang dikoordinasikan pihak kampus.',
    requirements: ['Seleksi administrasi dikoordinasikan perguruan tinggi peserta.'],
    preparation: ['Ikuti ketentuan dan kanal pendaftaran kampus masing-masing.'],
    registration: { opens: '2026-08-01', closes: '2026-09-30' },
    source: 'https://kemahasiswaan.unair.ac.id/pendaftaran-beasiswa-pembangunan-jaya-2026-2027-resmi-dibuka/', checked: '2026-12-03',
  },
];

const curatedOpportunities: OpportunityRecord[] = [
  ...foundation, ...recentOpportunities, ...verifiedStudentCompetitions, ...accountingCaseCompetitions,
  ...scholarshipUpdates, ...watchedOpportunities, ...scholarshipWatch,
];

const isList = (value: unknown): value is string[] =>
  Array.isArray(value) && value.length > 0 && value.every(entry => typeof entry === 'string' && entry.trim());
const validDay = (value: unknown): value is string =>
  typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value));
const isPublicLink = (value: unknown): value is string => {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password;
  } catch { return false; }
};

function isDailyOpportunity(value: unknown): value is Opportunity {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<Opportunity>;
  const registration = item.registration;
  if (typeof item.id !== 'string' || !/^daily-[a-z0-9-]{3,90}$/.test(item.id) ||
    (item.kind !== 'lomba' && item.kind !== 'beasiswa') || !validDay(item.checked) ||
    [item.updatedAt, item.eligibilityPending, item.benefit, item.fee, registration?.wave, registration?.closesAt]
      .some(field => field !== undefined && typeof field !== 'string') ||
    !isList([item.title, item.organization, item.category, item.participants, item.description]) ||
    !isList(item.requirements) || !isList(item.preparation) || !isPublicLink(item.source) ||
    !registration || !validDay(registration.closes) ||
    (registration.opens !== '' && (!validDay(registration.opens) || registration.opens > registration.closes)) ||
    (registration.url && !isPublicLink(registration.url))) return false;
  return (!item.furtherReading || (typeof item.furtherReading.label === 'string' && isPublicLink(item.furtherReading.url))) &&
    (!item.timeline || (Array.isArray(item.timeline) && item.timeline.every(stage =>
      stage && typeof stage.label === 'string' && validDay(stage.start) && (!stage.end || validDay(stage.end)))));
}

const listings: unknown[] = Array.isArray(dailyFeed.listings) ? dailyFeed.listings : [];
export function directoryWithListings(live: unknown[] = []) {
  const records = new Map(curatedOpportunities.map(item => [item.id, item]));
  for (const item of [...live, ...listings].filter(isDailyOpportunity)) {
    if (!records.has(item.id)) records.set(item.id, item);
  }
  return Array.from(records.values());
}

export const opportunities = directoryWithListings();
export const lastOpportunityCheck = opportunities.reduce((latest, item) => item.checked > latest ? item.checked : latest, '');

const campusDay = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Jakarta', year: 'numeric', month: '2-digit', day: '2-digit' });
const calendarLabel = new Intl.DateTimeFormat('id-ID', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' });
const monthLabel = new Intl.DateTimeFormat('id-ID', { timeZone: 'UTC', month: 'long', year: 'numeric' });

export function todayInJakarta(now = new Date()) {
  const parts = Object.fromEntries(campusDay.formatToParts(now).map(({ type, value }) => [type, value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

export function formatOpportunityDate(day: string) {
  return calendarLabel.format(new Date(day + 'T00:00:00Z'));
}

export function opportunityMonthLabel(month: string) {
  return monthLabel.format(new Date(month + '-01T00:00:00Z'));
}

export function opportunityDate(item: OpportunityRecord) {
  return 'watch' in item ? item.watch.month : item.registration.closes;
}

export function opportunityStatus(item: OpportunityRecord, day: string): OpportunityStatus {
  if ('watch' in item) return 'watch';
  if (day > item.registration.closes) return 'closed';
  if (day === item.registration.closes && item.registration.closesAt &&
    Date.now() > Date.parse(item.registration.closesAt)) return 'closed';
  if (item.eligibilityPending) return 'review';
  if (day < (item.registration.opens || item.checked)) return 'upcoming';
  return 'open';
}

const statusOrder: Record<OpportunityStatus, number> = { open: 0, upcoming: 1, review: 2, watch: 3, closed: 4 };

export function findOpportunities(query: string, status: OpportunityStatus | 'all', month: string, today: string, directory = opportunities) {
  const tokens = query.toLocaleLowerCase('id-ID').normalize('NFKC').trim().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  return directory
    .filter(item => {
      if (status !== 'all' && opportunityStatus(item, today) !== status) return false;
      if (month && !opportunityDate(item).startsWith(month)) return false;
      const dates = 'watch' in item ? [item.watch.evidence, opportunityMonthLabel(item.watch.month)] :
        [formatOpportunityDate(item.registration.closes), opportunityMonthLabel(item.registration.closes.slice(0, 7)), item.fee, item.benefit];
      const text = [item.kind, item.title, item.organization, item.category, item.participants, item.description,
        ...item.requirements, ...item.preparation, ...dates].join(' ').toLocaleLowerCase('id-ID').normalize('NFKC');
      return tokens.every(token => text.includes(token));
    })
    .sort((a, b) => statusOrder[opportunityStatus(a, today)] - statusOrder[opportunityStatus(b, today)] ||
      opportunityDate(a).localeCompare(opportunityDate(b)) * (opportunityStatus(a, today) === 'closed' ? -1 : 1));
}
