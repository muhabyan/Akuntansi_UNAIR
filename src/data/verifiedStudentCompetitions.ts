import type { Opportunity } from './opportunities';

const unadic = 'https://universitasalirsyad.ac.id/id/unadic/poster-digital-mahasiswa';
const esri = 'https://esriindonesia.co.id/id/community/education/esri-young-scholar-award';

export const verifiedStudentCompetitions: Opportunity[] = [
  {
    id: 'futura-unhas-2027', kind: 'lomba', title: 'FUTURA × UNHAS 2027',
    organization: 'Futura Innovation Hub bersama Magister FEB Universitas Hasanuddin',
    category: 'Esai dan rencana bisnis', participants: 'Mahasiswa aktif S1, D4, atau D3 di Indonesia menurut pengumuman panitia',
    eligibilityPending: 'Unggahan panitia mencantumkan 1–4 peserta sekaligus mensyaratkan satu ketua dan 1–3 anggota. Belum jelas apakah peserta individu diterima. Juknis lengkap belum dapat diverifikasi.',
    description: 'Pilih esai atau business plan untuk tema inovasi yang berkelanjutan dan inklusif. Subtema meliputi pertanian, energi, pendidikan, industri kreatif, dan transformasi digital.',
    requirements: ['Periksa ketentuan anggota dan berkas untuk kategori yang dipilih melalui akun panitia sebelum membayar atau mengirim dokumen.'],
    preparation: ['Pilih satu kategori dan subtema. Minta juknis edisi 2027 melalui akun panitia.'],
    registration: { opens: '2026-11-21', closes: '2026-12-19', wave: 'Batch kedua berakhir 19 Desember' },
    timeline: [{ label: 'Pengumuman seleksi berkas', start: '2027-01-16' }, { label: 'Semifinal', start: '2027-03-27' }],
    source: 'https://www.instagram.com/catalystfuture.id/',
    furtherReading: { label: 'Akun Futura Innovation Hub', url: 'https://www.instagram.com/futurainnovationhub.id/' }, checked: '2026-12-03',
  },
  {
    id: 'unadic-six-poster', kind: 'lomba', title: 'UNADIC SIX · Poster Digital Mahasiswa',
    organization: 'Universitas Al-Irsyad Cilacap', category: 'Desain dan komunikasi publik',
    participants: 'Individu · mahasiswa aktif PTN atau PTS se-Indonesia',
    description: 'Buat satu poster A4 bertema Design Today, Inspire Tomorrow. Panitia menilai kejelasan pesan, orisinalitas, kreativitas, komposisi, dan respons di Instagram.',
    requirements: ['Mahasiswa S1 Akuntansi UNAIR bisa mengikuti kategori mahasiswa dengan KTM aktif.', 'Kirim satu karya orisinal yang belum dipublikasikan dan ikuti ketentuan twibbon serta akun Instagram panitia.'],
    preparation: ['Gunakan logo dari panitia. Lampirkan KTM dan lembar orisinalitas bermeterai.', 'Pendaftaran dan pengumpulan poster berakhir pada hari yang sama.'],
    registration: { opens: '2026-11-27', closes: '2026-12-27', url: unadic },
    timeline: [{ label: 'Penjurian', start: '2027-01-02', end: '2027-01-15' }, { label: 'Pengumuman pemenang', start: '2027-01-27' }],
    fee: 'Pendaftaran gratis. Lembar orisinalitas memerlukan meterai Rp10.000.',
    benefit: 'Juara I Rp500.000, II Rp400.000, III Rp300.000, dan favorit Rp200.000, masing-masing dengan sertifikat.',
    source: unadic, furtherReading: { label: 'Petunjuk teknis poster (PDF)', url: 'https://universitasalirsyad.ac.id/uploads/unadic/d1906c0a-69a6-46bf-9cb6-99a1792b20e1.pdf' }, checked: '2026-12-03',
  },
  {
    id: 'esri-indonesia-2027', kind: 'lomba', title: 'Esri Young Scholar Award Indonesia 2027',
    organization: 'PT Esri Indonesia', category: 'Analisis data spasial dan ekonomi',
    participants: 'WNI usia 17–30 tahun yang kuliah di Indonesia',
    description: 'Gunakan ArcGIS untuk menganalisis persoalan nyata. Untuk topik ekonomi, kamu bisa mengusulkan, misalnya, peta persebaran UMKM dan akses ke layanan keuangan.',
    requirements: ['Terbuka bagi mahasiswa sarjana atau pascasarjana di Indonesia, termasuk S1 Akuntansi UNAIR. Peserta masih harus terdaftar saat menyerahkan proyek.', 'Ada pengecualian untuk pegawai penyelenggara, keluarga, kerabat, dan pihak yang berhubungan dekat dengan penyelenggara.'],
    preparation: ['Kirim tautan aplikasi aktif dan poster PDF atau PNG minimal 300 dpi. Proyek harus diselesaikan pada 9 November 2026–14 Februari 2027.', 'Pendaftaran awal bersifat opsional. Peserta yang menerima lisensi melalui jalur ini wajib mengirim proyek.'],
    registration: { opens: '2026-11-09', closes: '2027-02-14', closesAt: '2027-02-14T23:59:00+07:00', wave: 'Batas proyek 23.59 WIB', url: esri },
    timeline: [{ label: 'Akhir pendaftaran awal opsional, 23.59 WIB', start: '2026-12-06' }, { label: 'Pemberitahuan finalis', start: '2027-02-27' }, { label: 'Final luring berbahasa Inggris', start: '2027-03-25' }],
    benefit: 'Juara utama mendapat dukungan menghadiri Esri User Conference di San Diego. Biaya perjalanan menuju seleksi final ditanggung peserta.',
    source: 'https://resources.esriindonesia.co.id/hubfs/BG%20Content%20Assets/ID%20-%20Indonesia/Education/EYSA/2027/2027%20EYSA%20Indonesia%20-%20T%26Cs.pdf',
    furtherReading: { label: 'Halaman program Esri Indonesia', url: esri }, checked: '2026-12-03',
  },
  {
    id: 'hult-prize-2027', kind: 'lomba', title: 'Hult Prize 2027',
    organization: 'Hult Prize Foundation', category: 'Kewirausahaan sosial dan bisnis',
    participants: 'Tim 2–4 mahasiswa · berusia minimal 18 tahun pada 28 Februari 2027',
    description: 'Ajukan usaha berorientasi laba yang menyelesaikan persoalan sosial atau lingkungan. Tim mewakili satu universitas dan dapat melibatkan anggota dari kampus berbeda.',
    requirements: ['Mahasiswa aktif S1 Akuntansi UNAIR memenuhi syarat jenjang. Setiap anggota wajib memenuhi syarat usia.', 'CEO harus peserta yang memenuhi syarat dan para peserta yang memenuhi syarat harus memiliki setidaknya 51% usaha.', 'Jika tersedia seleksi lokal, tim wajib menempuh jalur tersebut kecuali mendapat izin tertulis. Tenggat khusus UNAIR belum terkonfirmasi.'],
    preparation: ['Daftarkan tim dan periksa jalur kualifikasi. Siapkan pitch deck PDF dan video pitch berbahasa Inggris. Ikuti format yang dikirim ke ketua tim melalui portal edisi berjalan.'],
    registration: { opens: '', closes: '2027-03-01', closesAt: '2027-03-01T06:59:00+07:00', wave: 'Tenggat global 06.59 WIB; seleksi lokal bisa lebih awal', url: 'https://www.hultprize.org/en/register' },
    fee: 'Gratis. Biaya pribadi untuk berpartisipasi menjadi tanggungan peserta.',
    benefit: 'Pendanaan hingga USD 1 juta untuk startup pemenang sesuai ketentuan investasi.',
    source: 'https://www.hultprize.org/terms-conditions',
    furtherReading: { label: 'Jadwal dan berkas kualifikasi', url: 'https://hultprize.helpjuice.com/en_US/getting-started-with-your-application/completing-your-application' }, checked: '2026-12-03',
  },
];
