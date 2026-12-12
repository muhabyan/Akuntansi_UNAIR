import { ArrowDown, ArrowUpRight, ChevronDown, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  directoryWithListings, findOpportunities, formatOpportunityDate, opportunityDate, opportunityMonthLabel, opportunityStatus, todayInJakarta,
  type OpportunityRecord, type OpportunityKind, type OpportunityStatus,
} from '../data/opportunities';
import '../styles/opportunities.css';
import '../styles/opportunity-directory.css';

const statusLabel: Record<OpportunityStatus, string> = {
  open: 'Pendaftaran buka', upcoming: 'Sudah terjadwal', review: 'Perlu konfirmasi', watch: 'Pantauan', closed: 'Arsip',
};
const sections = [
  { id: 'lomba', title: 'Lomba' },
  { id: 'beasiswa', title: 'Beasiswa' },
] as const;

function DateLabel({ day }: { day: string }) {
  return <time dateTime={day}>{formatOpportunityDate(day)}</time>;
}

function NewLabel({ updatedAt }: { updatedAt?: string }) {
  const [revision, tick] = useState(0);
  const start = updatedAt && /T.*(?:Z|[+-]\d\d:\d\d)$/.test(updatedAt) ? Date.parse(updatedAt) : NaN;
  const end = start + 86_400_000;
  const now = Date.now();
  const next = now < start ? start : now < end ? end : null;
  useEffect(() => {
    if (next === null) return;
    const wait = Math.min(86_400_000, Math.max(0, next - Date.now()));
    const timer = window.setTimeout(() => tick(count => count + 1), wait);
    return () => window.clearTimeout(timer);
  }, [next, revision]);
  return now >= start && now < end ? <span className="opportunity-new">Baru</span> : null;
}

function openingDay(item: OpportunityRecord) {
  return 'registration' in item ? item.registration.opens || item.checked : opportunityDate(item);
}

function OpportunityResult({ item, today, onSelect }: {
  item: OpportunityRecord; today: string; onSelect: (item: OpportunityRecord, trigger: HTMLButtonElement, viaPointer: boolean) => void;
}) {
  const status = opportunityStatus(item, today);
  return <li className="directory-result" data-status={status}>
    <button type="button" onClick={event => onSelect(item, event.currentTarget, event.detail > 0)} aria-haspopup="dialog">
      <span className="directory-result-info">
        <span className="directory-result-category"><NewLabel updatedAt={item.updatedAt} />{item.kind === 'lomba' ? 'Lomba' : 'Beasiswa'} · {item.category}</span>
        <strong>{item.title}</strong>
        <span>{item.participants}</span>
      </span>
      <span className="directory-result-facts">
        <span className="opportunity-status" data-status={status}>{statusLabel[status]}</span>
        {'watch' in item ? <span>Pantau {opportunityMonthLabel(item.watch.month)}</span> : <DateLabel day={item.registration.closes} />}
      </span>
      <ArrowUpRight size={17} aria-hidden="true" />
    </button>
  </li>;
}

function OpportunityDetails({ item, today, viaPointer, onClose }: { item: OpportunityRecord; today: string; viaPointer: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    element.showModal();
    let entrance: Animation | undefined;
    if (viaPointer && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const mobile = matchMedia('(max-width: 600px)').matches;
      entrance = element.animate(
        [{ transform: mobile ? 'translateY(16px)' : 'scale(.985) translateY(6px)', opacity: .55 }, { transform: 'none', opacity: 1 }],
        { duration: 205, easing: 'cubic-bezier(.23,1,.32,1)' },
      );
    }
    return () => {
      entrance?.cancel();
      element.close();
    };
  }, [viaPointer]);

  const status = opportunityStatus(item, today);
  return (
    <dialog className="opportunity-dialog" ref={dialog} onClose={event => {
      if (!event.currentTarget.open) onClose();
    }} aria-labelledby="opportunity-dialog-title">
      <header className="opportunity-dialog-header">
        <div><span>{item.kind === 'lomba' ? 'Lomba' : 'Beasiswa'}</span><span className="opportunity-status" data-status={status}>{statusLabel[status]}</span></div>
        <button className="opportunity-icon-button" type="button" aria-label="Tutup detail" onClick={() => dialog.current?.close()}>
          <X size={22} aria-hidden="true" />
        </button>
      </header>
      <div className="opportunity-dialog-body">
        <h2 id="opportunity-dialog-title"><NewLabel updatedAt={item.updatedAt} />{item.title}</h2>
        <p className="opportunity-detail-organizer">{item.organization}</p>
        <p>{item.description}</p>
        {'watch' in item ? (
          <div className="opportunity-watch-evidence">
            <p><strong>Pantau mulai {opportunityMonthLabel(item.watch.month)}</strong></p>
            <p>{item.watch.evidence}</p>
            <p>Jadwal edisi berikutnya belum diumumkan.</p>
          </div>
        ) : <dl className="opportunity-facts">
          <div><dt>Peserta</dt><dd>{item.participants}</dd></div>
          <div><dt>Biaya daftar</dt><dd>{item.fee ?? 'Cek pengumuman penyelenggara'}</dd></div>
          <div><dt>{item.registration.wave ?? 'Pendaftaran'}</dt><dd>
            {item.registration.opens && <><DateLabel day={item.registration.opens} /> <span aria-label="sampai">–</span> </>}
            <DateLabel day={item.registration.closes} />
          </dd></div>
          <div><dt>{item.kind === 'lomba' ? 'Hadiah' : 'Manfaat'}</dt><dd>{item.benefit ?? 'Cek pengumuman penyelenggara'}</dd></div>
        </dl>}
        {'registration' in item && item.eligibilityPending && <section>
          <h3>Kelayakan S1 Akuntansi UNAIR</h3>
          <p>{item.eligibilityPending}</p>
        </section>}
        <h3>{status === 'watch' ? 'Syarat edisi rujukan' : 'Syarat peserta'}</h3>
        <ul>{item.requirements.map(text => <li key={text}>{text}</li>)}</ul>
        <h3>{item.kind === 'lomba' ? 'Yang dikerjakan' : 'Berkas yang disiapkan'}</h3>
        <ul>{item.preparation.map(text => <li key={text}>{text}</li>)}</ul>
        {'registration' in item && item.timeline && <>
          <h3>Jadwal kegiatan</h3>
          <dl className="opportunity-timeline">
            {item.timeline.map(stage => (
              <div key={stage.label}><dt>{stage.label}</dt><dd>
                <DateLabel day={stage.start} />
                {stage.end && <> <span aria-label="sampai">–</span> <DateLabel day={stage.end} /></>}
              </dd></div>
            ))}
          </dl>
        </>}
      </div>
      <footer className="opportunity-dialog-footer">
        <p>Sumber dicek <DateLabel day={item.checked} /></p>
        <div>
          <a href={item.source} target="_blank" rel="noopener noreferrer">{status === 'watch' ? 'Lihat edisi rujukan' : 'Sumber resmi'}</a>
          {item.furtherReading && <a href={item.furtherReading.url} target="_blank" rel="noopener noreferrer">{item.furtherReading.label}</a>}
          {status === 'open' && 'registration' in item && item.registration.url &&
            <a className="opportunity-apply" href={item.registration.url} target="_blank" rel="noopener noreferrer">Buka pendaftaran</a>}
        </div>
      </footer>
    </dialog>
  );
}

type StatusFilter = OpportunityStatus | 'active' | 'all';
const INITIAL_RESULTS = 8;

interface CampusAnnouncementFeed {
  checkedOn: string | null;
  items: { title: string; url: string; source: string; kind: OpportunityKind; stale: boolean; deadline: string | null; publishedOn?: string | null; updatedAt?: string }[];
  listings?: unknown[];
  availableSources: number;
  totalSources: number;
}

function useOpportunityFeed() {
  const [feed, setFeed] = useState<CampusAnnouncementFeed | null>(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    let controller: AbortController | undefined;
    async function refresh() {
      if (document.hidden || controller) return;
      controller = new AbortController();
      const timeout = window.setTimeout(() => {
        if (controller && !controller.signal.aborted) {
          setUnavailable(true);
          controller.abort();
        }
      }, 10_000);
      try {
        const response = await fetch('/api/opportunity-announcements', { signal: controller.signal, cache: 'no-cache' });
        if (!response.ok) throw new Error('Sumber sedang tidak tersedia');
        const data: CampusAnnouncementFeed = await response.json();
        if (!Array.isArray(data.items) || (data.listings !== undefined && !Array.isArray(data.listings))) throw new Error('Data tidak valid');
        if (!controller.signal.aborted) {
          setFeed(data);
          setUnavailable(false);
        }
      } catch {
        if (!controller.signal.aborted) setUnavailable(true);
      } finally {
        window.clearTimeout(timeout);
        controller = undefined;
      }
    }
    refresh();
    const timer = window.setInterval(refresh, 15_000);
    document.addEventListener('visibilitychange', refresh);
    window.addEventListener('focus', refresh);
    window.addEventListener('online', refresh);
    return () => {
      controller?.abort();
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
      window.removeEventListener('focus', refresh);
      window.removeEventListener('online', refresh);
    };
  }, []);
  return { feed, unavailable };
}

function CampusAnnouncements({ today, feed, unavailable }: { today: string } & ReturnType<typeof useOpportunityFeed>) {
  const cutoff = new Date(new Date(`${today}T00:00:00Z`).getTime() - 120 * 86_400_000).toISOString().slice(0, 10);
  const available = feed?.items.filter(item => item.deadline ? item.deadline >= today : !item.publishedOn || item.publishedOn >= cutoff) ?? [];
  return <aside id="pantauan-kampus" className="opportunity-campus" aria-labelledby="opportunity-campus-title">
    <h2 id="opportunity-campus-title">Pantauan pengumuman resmi</h2>
    <p>Diperbarui otomatis dari situs kampus. Periksa syarat dan status pendaftaran di pengumuman asli.</p>
    {feed?.checkedOn && <p className="opportunity-last-check">
      Pengecekan terakhir <DateLabel day={feed.checkedOn} />
      {feed.availableSources < feed.totalSources && ` · ${feed.availableSources} dari ${feed.totalSources} sumber berhasil dibaca`}
    </p>}
    {available.length > 0 && <ul className="opportunity-campus-list">
      {available.map(item => <li key={item.url}>
        <a href={item.url} target="_blank" rel="noopener noreferrer">
          <span><NewLabel updatedAt={item.updatedAt} />{item.source} · {item.kind === 'beasiswa' ? 'Beasiswa' : 'Lomba'}</span>
          <strong>{item.title}</strong>
          <small>
            {item.publishedOn && <>Terbit <DateLabel day={item.publishedOn} /> · </>}
            {item.stale ? 'Salinan sebelumnya' : item.deadline ? <>Tenggat tercantum <DateLabel day={item.deadline} /></> : 'Periksa tenggat di sumber'}
          </small>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </li>)}
    </ul>}
    {unavailable && <p className="opportunity-last-check">
      {feed ? 'Pembaruan tertunda. Hasil terakhir tetap ditampilkan.' : 'Hasil pantauan sedang tidak tersedia. Arsip resmi tetap bisa dibuka di bawah.'}
    </p>}
    {feed && !available.length && <p role="status">Belum ada pengumuman yang dapat ditampilkan dari sumber pantauan.</p>}
  </aside>;
}

export default function OpportunitiesView() {
  const { feed, unavailable } = useOpportunityFeed();
  const opportunities = directoryWithListings(feed?.listings);
  const lastOpportunityCheck = opportunities.reduce((latest, item) => item.checked > latest ? item.checked : latest, '');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<StatusFilter>('active');
  const [kind, setKind] = useState<OpportunityKind | 'all'>('all');
  const [month, setMonth] = useState('');
  const [visibleCount, setVisibleCount] = useState(INITIAL_RESULTS);
  const [clock, setClock] = useState(() => new Date());
  const today = todayInJakarta(clock);
  const [detail, setDetail] = useState<{ item: OpportunityRecord; viaPointer: boolean } | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const searchField = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const refresh = () => setClock(new Date());
    const timer = window.setInterval(refresh, 30_000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  const filtered = findOpportunities(query, filter === 'active' ? 'all' : filter, month, today, opportunities).filter(item =>
    (kind === 'all' || item.kind === kind) && (filter !== 'active' || !['watch', 'closed'].includes(opportunityStatus(item, today))));
  const hasFilters = Boolean(query.trim() || filter !== 'active' || month || kind !== 'all');
  const months = [...new Set(opportunities.map(item => opportunityDate(item).slice(0, 7)))].sort();
  const open = findOpportunities('', 'open', '', today, opportunities);
  const deadlines = open.length ? open.slice(0, 3) : findOpportunities('', 'upcoming', '', today, opportunities)
    .sort((a, b) => openingDay(a).localeCompare(openingDay(b))).slice(0, 3);
  const openDetail = (item: OpportunityRecord, button: HTMLButtonElement, viaPointer: boolean) => {
    trigger.current = button;
    setDetail({ item, viaPointer });
  };
  const statuses: { label: string; value: StatusFilter }[] = [
    { label: 'Aktif & terjadwal', value: 'active' }, { label: 'Sedang buka', value: 'open' },
    { label: 'Terjadwal', value: 'upcoming' }, { label: 'Perlu konfirmasi', value: 'review' },
    { label: 'Pantauan edisi berikutnya', value: 'watch' }, { label: 'Arsip', value: 'closed' }, { label: 'Semua status', value: 'all' },
  ];
  function showResults() {
    results.current?.focus({ preventScroll: true });
    results.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  function resetFilters() {
    setQuery('');
    setFilter('active');
    setVisibleCount(INITIAL_RESULTS);
    setMonth('');
    setKind('all');
    searchField.current?.focus({ preventScroll: true });
  }

  return (
    <div className="opportunities opportunity-directory">
      <header className="opportunity-shell directory-header">
        <h1>Peluang mahasiswa</h1>
        <p>Lomba dan beasiswa dengan tenggat, syarat peserta, dan tautan penyelenggara.</p>
        <nav className="directory-quick-links" aria-label="Lompat ke bagian Peluang">
          <a href="#tenggat-peluang">Tenggat terdekat</a>
          <a href="#pantauan-kampus">Pengumuman resmi</a>
        </nav>
      </header>
      <div className="opportunity-shell directory-columns">
        <section className="directory-listing" aria-label="Daftar peluang mahasiswa">
          <form id="cari-peluang" tabIndex={-1} className="opportunity-filter" role="search" aria-label="Cari lomba dan beasiswa" onSubmit={event => {
            event.preventDefault();
            showResults();
          }}>
            <label className="opportunity-search">
              <span>Cari peluang</span>
              <span><Search size={20} aria-hidden="true" />
                <input ref={searchField} type="search" enterKeyHint="search" value={query} placeholder="Nama atau topik" onChange={event => { setQuery(event.target.value); setVisibleCount(INITIAL_RESULTS); }} />
              </span>
            </label>
            <label className="opportunity-filter-select">
              <span id="opportunity-kind-label">Jenis</span>
              <span className="opportunity-select-control"><select aria-labelledby="opportunity-kind-label" value={kind}
                onChange={event => { setKind(event.target.value as OpportunityKind | 'all'); setVisibleCount(INITIAL_RESULTS); }}>
                <option value="all">Semua jenis</option>
                {sections.map(section => <option key={section.id} value={section.id}>{section.title}</option>)}
              </select><ChevronDown size={16} aria-hidden="true" /></span>
            </label>
            <label className="opportunity-filter-select">
              <span>Bulan</span>
              <span className="opportunity-select-control"><select aria-label="Bulan tenggat atau pantauan" value={month} onChange={event => { setMonth(event.target.value); setVisibleCount(INITIAL_RESULTS); }}>
                <option value="">Semua bulan</option>
                {months.map(value => <option key={value} value={value}>{opportunityMonthLabel(value)}</option>)}
              </select><ChevronDown size={16} aria-hidden="true" /></span>
            </label>
            <label className="opportunity-filter-select">
              <span>Status</span>
              <span className="opportunity-select-control">
                <select aria-label="Status peluang" value={filter} onChange={event => { setFilter(event.target.value as StatusFilter); setVisibleCount(INITIAL_RESULTS); }}>
                  {statuses.map(status => <option key={status.value} value={status.value}>{status.label}</option>)}
                </select><ChevronDown size={16} aria-hidden="true" />
              </span>
            </label>
          </form>
          <div className="directory-results-heading">
            <p className="opportunity-result" role="status">{filtered.length} peluang</p>
            {hasFilters && <button type="button" className="opportunity-reset" onClick={resetFilters}>Reset filter</button>}
          </div>
          {filter === 'watch' && <p className="opportunity-watch-note">Bulan pantauan mengikuti jadwal edisi terdahulu.</p>}
          <div ref={results} id="hasil-peluang" className="opportunity-results" tabIndex={-1}>
            {filtered.length ? <>
              <ul className="directory-result-list">
                {filtered.slice(0, visibleCount).map(item => <OpportunityResult key={item.id} item={item} today={today} onSelect={openDetail} />)}
              </ul>
              {filtered.length > visibleCount && <button className="directory-more" type="button" onClick={() => setVisibleCount(count => count + INITIAL_RESULTS)}>
                Tampilkan {Math.min(INITIAL_RESULTS, filtered.length - visibleCount)} lainnya <ArrowDown size={16} aria-hidden="true" />
              </button>}
            </> : <p className="opportunity-empty">Belum ada peluang yang cocok dengan filter ini.</p>}
          </div>
        </section>
        <div className="directory-sidebar">
          <section id="tenggat-peluang" className="directory-deadlines" aria-labelledby="directory-deadlines-title">
            <h2 id="directory-deadlines-title">{open.length ? 'Tenggat terdekat' : 'Jadwal pembukaan'}</h2>
            {deadlines.length ? <ul>{deadlines.map(item => <li key={item.id}>
              <button type="button" aria-haspopup="dialog" onClick={event => openDetail(item, event.currentTarget, event.detail > 0)}>
                <DateLabel day={open.length ? opportunityDate(item) : openingDay(item)} />
                <strong><NewLabel updatedAt={item.updatedAt} />{item.title}</strong>
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </li>)}</ul> : <p>Belum ada jadwal yang terverifikasi.</p>}
          </section>
        <CampusAnnouncements today={today} feed={feed} unavailable={unavailable} />
        <aside className="opportunity-sources" aria-labelledby="opportunity-sources-title">
          <h2 id="opportunity-sources-title">Jelajahi sumber</h2>
          {lastOpportunityCheck && <p className="opportunity-last-check">Verifikasi terbaru <DateLabel day={lastOpportunityCheck} /></p>}
          <a href="https://feb.unair.ac.id/beasiswa/">Arsip beasiswa FEB UNAIR</a>
          <a href="https://feb.unair.ac.id/category/agenda-ormawa/agenda-hima-s1-akuntansi/">Agenda HIMA Akuntansi UNAIR</a>
          <a href="https://kemahasiswaan.unair.ac.id/tentang-beasiswa/">Kemahasiswaan UNAIR</a>
          <a href="https://satubeasiswa.kemdiktisaintek.go.id/beasiswa">SatuBeasiswa</a>
          <a href="https://luarkampus.id/">Luarkampus</a>
        </aside>
        </div>
      </div>
      {detail && <OpportunityDetails item={opportunities.find(item => item.id === detail.item.id) ?? detail.item} viaPointer={detail.viaPointer} today={today} onClose={() => {
        setDetail(null);
        trigger.current?.focus({ preventScroll: true });
      }} />}
    </div>
  );
}
