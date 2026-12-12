export const TAX_SOURCES = {
  djp: 'https://www.pajak.go.id/id/peraturan',
  PJK201: 'https://jdih.kemenkeu.go.id/dok/pmk-81-tahun-2024/files',
  PJK301: 'https://jdih.kemenkeu.go.id/dok/pp-55-tahun-2022',
};

export const TAX_REFERENCES = {
  PJK201: 'PMK 81/2024',
  PJK301: 'PP 55/2022',
};

const dayFormat = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Jakarta' });
export const jakartaDay = (now = new Date()) => dayFormat.format(now);

function validDay(day) {
  return typeof day === 'string' && /^20\d\d-\d\d-\d\d$/.test(day) &&
    Number.isFinite(Date.parse(day)) && new Date(day).toISOString().slice(0, 10) === day;
}

export function validTaxItem(item, source, day) {
  if (!item || !validDay(item.date) || item.date > day ||
    typeof item.number !== 'string' || !/^[A-Z0-9][A-Z0-9.() /-]{3,99}$/.test(item.number) ||
    typeof item.title !== 'string' || item.title.length < 5 || item.title.length > 700 ||
    /[<>\uFFFD]|\p{Cc}|\p{Cf}/u.test(item.title) || typeof item.url !== 'string') return false;
  return source === 'djp'
    ? /^https:\/\/(?:www\.)?pajak\.go\.id\/id\/peraturan\/[\w.-]{3,260}$/.test(item.url)
    : /^https:\/\/(?:www\.)?jdih\.kemenkeu\.go\.id\/dok\/[\w.-]{3,180}(?:\/(?:files|overview))?$/.test(item.url);
}

export function validTaxSnapshot(data, today = jakartaDay()) {
  if (data?.version !== 1 || !validDay(data.checkedOn) || data.checkedOn > today) return false;
  return Object.keys(TAX_SOURCES).every(key => {
    const row = data.sources?.[key];
    return row && validDay(row.asOf) && row.asOf <= data.checkedOn &&
      (row.status === 'saved' || (row.status === 'fresh' && row.asOf === data.checkedOn)) &&
      Array.isArray(row.items) && row.items.length > 0 && row.items.length <= (key === 'djp' ? 5 : 1) &&
      row.items.every(item => validTaxItem(item, key, row.asOf)) &&
      new Set(row.items.map(item => item.number)).size === row.items.length;
  });
}

// A manually checked, explicitly dated offline fallback. Never present it as a successful fetch.
const baselineDay = '2026-12-12';
const saved = (...items) => ({ asOf: baselineDay, status: 'saved', items });
export const baseline = {
  version: 1,
  checkedOn: baselineDay,
  sources: {
    djp: saved(
      { number: 'KMK 57/MK/EF.2/2026', date: '2026-11-27', title: 'Bunga sanksi administrasi dan imbalan bunga, Desember 2026', url: TAX_SOURCES.djp + '/o0lEWpO1DZ-57-mk-ef-2-2026' },
      { number: 'KMK 56/MK/EF.2/2026', date: '2026-11-24', title: 'Kurs pajak, 25 November–1 Desember 2026', url: TAX_SOURCES.djp + '/nolNNpol5y-56-mk-ef-2-2026' },
      { number: 'KMK 55/MK/EF.2/2026', date: '2026-11-17', title: 'Kurs pajak, 18–24 November 2026', url: TAX_SOURCES.djp + '/Yo3baP2lDB-55-mk-ef-2-2026' },
    ),
    PJK201: saved({ number: 'PMK 1/2026', date: '2026-01-22', title: 'Perubahan keempat atas PMK 81/2024 tentang sistem inti administrasi perpajakan', url: 'https://jdih.kemenkeu.go.id/dok/pmk-1-tahun-2026' }),
    PJK301: saved({ number: 'PP 20/2026', date: '2026-04-22', title: 'Perubahan atas PP 55/2022 tentang pajak penghasilan', url: 'https://jdih.kemenkeu.go.id/dok/pp-20-tahun-2026' }),
  },
};

// A partial outage must not roll back a newer result for any individual source.
export function keepLatest(next, previous) {
  const sources = { ...next.sources };
  for (const key of Object.keys(TAX_SOURCES)) {
    const prior = previous.sources[key];
    const row = sources[key];
    if (prior.asOf > row.asOf || (prior.asOf === row.asOf && row.status === 'saved') ||
        prior.items[0].date > row.items[0].date) {
      sources[key] = { ...prior, status: 'saved' };
    }
  }
  return { ...next, checkedOn: next.checkedOn > previous.checkedOn ? next.checkedOn : previous.checkedOn, sources };
}
