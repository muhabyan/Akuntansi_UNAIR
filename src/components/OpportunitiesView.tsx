import { ArrowUpRight, CalendarDays, ChevronLeft, ChevronRight, GraduationCap, Pause, Play, Search, Trophy, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  findOpportunities, formatOpportunityDate, opportunities, opportunityDate, opportunityMonthLabel, opportunityStatus, todayInJakarta,
  type OpportunityRecord, type OpportunityKind, type OpportunityStatus,
} from '../data/opportunities';
import '../styles/opportunities.css';

const statusLabel: Record<OpportunityStatus, string> = {
  open: 'Pendaftaran buka', upcoming: 'Sudah terjadwal', watch: 'Pantauan', closed: 'Arsip',
};
const sections = [
  { id: 'lomba', title: 'Lomba', icon: Trophy },
  { id: 'beasiswa', title: 'Beasiswa', icon: GraduationCap },
] as const;

function DateLabel({ day }: { day: string }) {
  return <time dateTime={day}>{formatOpportunityDate(day)}</time>;
}

function OpportunityDate({ item }: { item: OpportunityRecord }) {
  return 'watch' in item
    ? <span>{opportunityMonthLabel(item.watch.month)}</span>
    : <DateLabel day={item.registration.closes} />;
}

function OpportunityCard({ item, today, onSelect }: {
  item: OpportunityRecord; today: string; onSelect: (item: OpportunityRecord, trigger: HTMLButtonElement) => void;
}) {
  const status = opportunityStatus(item, today);
  return (
    <li className="opportunity-card" data-status={status}>
      <button type="button" onClick={event => onSelect(item, event.currentTarget)} aria-haspopup="dialog">
        <span className="opportunity-card-top">
          <span className="opportunity-status" data-status={status}>{statusLabel[status]}</span>
          <span className="opportunity-card-category">{item.category}</span>
        </span>
        <span className="opportunity-card-title">{item.title}</span>
        <span className="opportunity-card-organizer">{item.organization}</span>
        <span className="opportunity-card-audience">{item.participants}</span>
        <span className="opportunity-card-footer">
          <span>
            <span className="opportunity-card-date-label">{status === 'watch' ? 'Pantau mulai' : 'Tenggat daftar'}</span>
            <OpportunityDate item={item} />
          </span>
          <span className="opportunity-card-arrow"><ArrowUpRight size={19} strokeWidth={1.7} aria-hidden="true" /></span>
        </span>
      </button>
    </li>
  );
}

function moveRail(list: HTMLUListElement, sign: number) {
  const first = list.firstElementChild;
  const second = first?.nextElementSibling;
  const step = second && first ? second.getBoundingClientRect().left - first.getBoundingClientRect().left : list.clientWidth;
  list.scrollBy({ left: step * sign, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
}

function OpportunityShelf({ section, items, today, autoAllowed, onSelect }: {
  section: typeof sections[number]; items: OpportunityRecord[]; today: string; autoAllowed: boolean;
  onSelect: (item: OpportunityRecord, trigger: HTMLButtonElement) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const interactionTime = useRef(0);
  const [edges, setEdges] = useState({ previous: false, next: false });
  const rail = useRef<HTMLUListElement>(null);
  const Icon = section.icon;

  useEffect(() => {
    const list = rail.current;
    if (!list || expanded) return;
    const update = () => setEdges({
      previous: list.scrollLeft > 2,
      next: list.scrollLeft < list.scrollWidth - list.clientWidth - 2,
    });
    const resize = new ResizeObserver(update);
    resize.observe(list);
    list.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      resize.disconnect();
      list.removeEventListener('scroll', update);
    };
  }, [items.length, expanded]);

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setReduced(motion.matches);
    motion.addEventListener('change', change);
    return () => motion.removeEventListener('change', change);
  }, []);

  useEffect(() => {
    const list = rail.current;
    if (!list || items.length < 2 || expanded || reduced || paused || !autoAllowed) return;
    const shelf = list.closest('section');
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: .35 });
    observer.observe(list);
    const timer = window.setInterval(() => {
      if (!visible || document.hidden || shelf?.matches(':hover, :focus-within') ||
        Date.now() - interactionTime.current < 6500 || list.scrollWidth <= list.clientWidth + 2) return;
      if (list.scrollLeft >= list.scrollWidth - list.clientWidth - 2) list.scrollTo({ left: 0, behavior: 'instant' });
      else moveRail(list, 1);
    }, section.id === 'lomba' ? 5200 : 6400);
    return () => { window.clearInterval(timer); observer.disconnect(); };
  }, [autoAllowed, expanded, items.length, paused, reduced, section.id]);

  const shift = (sign: number) => {
    interactionTime.current = Date.now();
    if (rail.current) moveRail(rail.current, sign);
  };

  return (
    <section className="opportunity-shelf" id={section.id} data-kind={section.id} aria-labelledby={`${section.id}-title`}>
      <header className="opportunity-shelf-heading">
        <div className="opportunity-shelf-name">
          <h2 id={`${section.id}-title`}><Icon size={23} strokeWidth={1.45} aria-hidden="true" />{section.title}</h2>
          {items.length > 0 && <span>{items.length} peluang</span>}
        </div>
        <div className="opportunity-shelf-actions">
          {(expanded || edges.previous || edges.next) && items.length > 1 &&
            <button className="opportunity-list-mode" type="button" aria-expanded={expanded} aria-controls={`${section.id}-list`}
              onClick={() => setExpanded(value => !value)}>{expanded ? 'Lihat slider' : 'Lihat semua'}</button>}
          {!expanded && (edges.previous || edges.next) && <>
            {!reduced && autoAllowed && (
              <button type="button" className="opportunity-icon-button" onClick={() => setPaused(value => !value)}
                aria-label={paused ? `Putar slider ${section.title}` : `Jeda slider ${section.title}`}>
                {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
              </button>
            )}
            <button type="button" className="opportunity-icon-button" disabled={!edges.previous} onClick={() => shift(-1)} aria-label={`${section.title} sebelumnya`}>
              <ChevronLeft size={21} aria-hidden="true" />
            </button>
            <button type="button" className="opportunity-icon-button" disabled={!edges.next} onClick={() => shift(1)} aria-label={`${section.title} berikutnya`}>
              <ChevronRight size={21} aria-hidden="true" />
            </button>
          </>}
        </div>
      </header>
      {items.length ? (
        <ul ref={rail} onPointerDown={() => { interactionTime.current = Date.now(); }} id={`${section.id}-list`} className="opportunity-rail" data-expanded={expanded || undefined} data-single={items.length === 1 || undefined}>
          {items.map(item => <OpportunityCard key={item.id} item={item} today={today} onSelect={onSelect} />)}
        </ul>
      ) : <p className="opportunity-empty">Tidak ada {section.title.toLowerCase()} yang cocok dengan filter ini.</p>}
    </section>
  );
}

function OpportunityDetails({ item, today, onClose }: { item: OpportunityRecord; today: string; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  const status = opportunityStatus(item, today);
  return (
    <dialog className="opportunity-dialog" ref={dialog} onClose={onClose} aria-labelledby="opportunity-dialog-title">
      <header className="opportunity-dialog-header">
        <div><span>{item.kind === 'lomba' ? 'Lomba' : 'Beasiswa'}</span><span className="opportunity-status" data-status={status}>{statusLabel[status]}</span></div>
        <button className="opportunity-icon-button" type="button" aria-label="Tutup detail" onClick={() => dialog.current?.close()}>
          <X size={22} aria-hidden="true" />
        </button>
      </header>
      <div className="opportunity-dialog-body">
        <h2 id="opportunity-dialog-title">{item.title}</h2>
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
        <h3>{status === 'watch' ? 'Syarat edisi rujukan' : 'Syarat peserta'}</h3>
        <ul>{item.requirements.map(text => <li key={text}>{text}</li>)}</ul>
        <h3>{item.kind === 'lomba' ? 'Yang dikerjakan' : 'Berkas yang disiapkan'}</h3>
        <ul>{item.preparation.map(text => <li key={text}>{text}</li>)}</ul>
        {'registration' in item && item.timeline && <>
          <h3>Jadwal setelah pendaftaran</h3>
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

type StatusFilter = OpportunityStatus | 'all';

export default function OpportunitiesView() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [month, setMonth] = useState('');
  const [clock, setClock] = useState(() => new Date());
  const today = todayInJakarta(clock);
  const [detail, setDetail] = useState<OpportunityRecord | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    const refresh = () => setClock(new Date());
    const timer = window.setInterval(refresh, 30_000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  const filtered = findOpportunities(query, filter, month, today);
  const itemsFor = (kind: OpportunityKind) => filtered.filter(item => item.kind === kind);
  const months = [...new Set(opportunities.map(item => opportunityDate(item).slice(0, 7)))].sort();
  const featured = findOpportunities('', 'open', '', today).find(item => item.kind === 'lomba') ??
    findOpportunities('', 'upcoming', '', today)[0];
  const openDetail = (item: OpportunityRecord, button: HTMLButtonElement) => {
    trigger.current = button;
    setDetail(item);
  };
  const atlas: { label: string; value: StatusFilter }[] = [
    { label: 'Semua', value: 'all' }, { label: 'Sedang buka', value: 'open' },
    { label: 'Terjadwal', value: 'upcoming' }, { label: 'Pantauan', value: 'watch' }, { label: 'Arsip', value: 'closed' },
  ];
  const topics = ['Akuntansi', 'Business case', 'Mahasiswa aktif', 'UNAIR'];

  return (
    <div className="opportunities">
      <header className="opportunity-hero">
        <div className="opportunity-shell opportunity-hero-layout">
          <div>
            <h1>Peluang<br />mahasiswa</h1>
            <p>Lomba, beasiswa, dan jadwal yang bisa kamu siapkan dari sekarang.</p>
          </div>
          {featured && (
            <button type="button" className="opportunity-feature" aria-haspopup="dialog" onClick={event => openDetail(featured, event.currentTarget)}>
              <span className="opportunity-feature-label"><CalendarDays size={17} strokeWidth={1.65} aria-hidden="true" />{opportunityStatus(featured, today) === 'open' ? 'Tenggat lomba terdekat' : 'Jadwal terdekat'}</span>
              <span className="opportunity-feature-title">{featured.title}</span>
              <span className="opportunity-feature-date"><OpportunityDate item={featured} /><ArrowUpRight size={21} aria-hidden="true" /></span>
            </button>
          )}
        </div>
      </header>

      <div className="opportunity-shell opportunity-content">
        <div className="opportunity-filter">
          <label className="opportunity-search">
            <span>Cari peluang</span>
            <span><Search size={20} aria-hidden="true" />
              <input type="search" value={query} placeholder="Nama, kata kunci, kampus, atau bulan" onChange={event => setQuery(event.target.value)} />
            </span>
          </label>
          <label className="opportunity-filter-select">
            <span id="opportunity-month-label">Bulan tenggat atau pantauan</span>
            <select aria-labelledby="opportunity-month-label" value={month} onChange={event => setMonth(event.target.value)}>
              <option value="">Semua bulan</option>
              {months.map(value => <option key={value} value={value}>{opportunityMonthLabel(value)}</option>)}
            </select>
          </label>
          <div className="opportunity-topics" aria-label="Kata kunci cepat">
            {topics.map(topic => <button key={topic} type="button" aria-pressed={query === topic}
              onClick={() => setQuery(query === topic ? '' : topic)}>{topic}</button>)}
          </div>
        </div>
        <div className="opportunity-filter-status">
          <div role="group" aria-label="Status peluang">
            {atlas.map(({ label, value }) => (
              <button type="button" key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>
            ))}
          </div>
          <p className="opportunity-result" role="status">{filtered.length} peluang</p>
        </div>
        {filter === 'watch' && <p className="opportunity-watch-note">Bulan pantauan mengikuti edisi terdahulu. Buka detail untuk melihat dasar dan sumbernya.</p>}
        {sections.map(section => (
          <OpportunityShelf key={section.id} section={section} items={itemsFor(section.id)} today={today}
            autoAllowed={!detail && !query.trim() && !month} onSelect={openDetail} />
        ))}
        <aside className="opportunity-sources" aria-labelledby="opportunity-sources-title">
          <h2 id="opportunity-sources-title">Jelajahi sumber</h2>
          <a href="https://feb.unair.ac.id/category/agenda-ormawa/agenda-hima-s1-akuntansi/">Agenda HIMA Akuntansi UNAIR</a>
          <a href="https://kemahasiswaan.unair.ac.id/tentang-beasiswa/">Kemahasiswaan UNAIR</a>
          <a href="https://satubeasiswa.kemdiktisaintek.go.id/beasiswa">SatuBeasiswa</a>
          <a href="https://luarkampus.id/">Luarkampus</a>
        </aside>
      </div>
      {detail && <OpportunityDetails item={detail} today={today} onClose={() => {
        setDetail(null);
        trigger.current?.focus({ preventScroll: true });
      }} />}
    </div>
  );
}
