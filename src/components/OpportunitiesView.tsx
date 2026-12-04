import { ArrowDown, ArrowUpRight, ChevronDown, ChevronLeft, ChevronRight, Pause, Play, Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  findOpportunities, formatOpportunityDate, lastOpportunityCheck, opportunities, opportunityDate, opportunityMonthLabel, opportunityStatus, todayInJakarta,
  type OpportunityRecord, type OpportunityKind, type OpportunityStatus,
} from '../data/opportunities';
import '../styles/opportunities.css';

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

function OpportunityStage() {
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = stage.current;
    if (!element) return;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = false;
    const paint = () => {
      frame = 0;
      const { top, height } = element.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -top / Math.max(height, 1)));
      element.style.setProperty('--scene-progress', String(progress));
    };
    const update = () => {
      if (visible && !motion.matches && !frame) frame = requestAnimationFrame(paint);
    };
    const preferenceChanged = () => {
      if (motion.matches) {
        cancelAnimationFrame(frame);
        frame = 0;
        element.style.removeProperty('--scene-progress');
      } else update();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(element);
    window.addEventListener('scroll', update, { passive: true });
    motion.addEventListener('change', preferenceChanged);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', update);
      motion.removeEventListener('change', preferenceChanged);
    };
  }, []);

  return (
    <div className="opportunity-stage" ref={stage} aria-hidden="true">
      <div className="opportunity-forms">
        <i className="opportunity-form opportunity-form-back" />
        <i className="opportunity-form opportunity-form-middle" />
        <i className="opportunity-form opportunity-form-front" />
      </div>
    </div>
  );
}

const dateParts = new Intl.DateTimeFormat('id-ID', {
  timeZone: 'UTC', day: '2-digit', month: 'short', year: 'numeric',
});

function OpportunityDate({ item }: { item: OpportunityRecord }) {
  if ('watch' in item) {
    const [month, year] = opportunityMonthLabel(item.watch.month).split(' ');
    return <span className="opportunity-date" data-month-only><strong>{month}</strong><span>{year}</span></span>;
  }

  const day = item.registration.closes;
  const parts = Object.fromEntries(dateParts.formatToParts(new Date(day + 'T00:00:00Z')).map(({ type, value }) => [type, value]));
  return <time className="opportunity-date" dateTime={day}>
    <strong>{parts.day}</strong><span>{parts.month}<br />{parts.year}</span>
  </time>;
}

function OpportunityCard({ item, today, onSelect }: {
  item: OpportunityRecord; today: string; onSelect: (item: OpportunityRecord, trigger: HTMLButtonElement, viaPointer: boolean) => void;
}) {
  const status = opportunityStatus(item, today);
  return (
    <li className="opportunity-card" data-status={status}>
      <button type="button" onClick={event => onSelect(item, event.currentTarget, event.detail > 0)} aria-haspopup="dialog">
        <span className="opportunity-card-top">
          <span className="opportunity-card-date-label">{status === 'watch' ? 'Mulai pantau' : 'Tenggat daftar'}</span>
          <span className="opportunity-status" data-status={status}>{statusLabel[status]}</span>
        </span>
        <OpportunityDate item={item} />
        <span className="opportunity-card-category">{item.category}</span>
        <span className="opportunity-card-title">{item.title}</span>
        <span className="opportunity-card-organizer">{item.organization}</span>
        <span className="opportunity-card-footer">
          <span className="opportunity-card-audience">{item.participants}</span>
          <ArrowUpRight className="opportunity-card-arrow" size={21} strokeWidth={1.6} aria-hidden="true" />
        </span>
      </button>
    </li>
  );
}

function moveRail(list: HTMLUListElement, sign: number, immediate = false) {
  const first = list.firstElementChild;
  const second = first?.nextElementSibling;
  const step = second && first ? second.getBoundingClientRect().left - first.getBoundingClientRect().left : list.clientWidth;
  list.scrollBy({ left: step * sign, behavior: immediate || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
}

function OpportunityShelf({ section, items, today, autoAllowed, listFirst, onSelect }: {
  section: typeof sections[number]; items: OpportunityRecord[]; today: string; autoAllowed: boolean; listFirst: boolean;
  onSelect: (item: OpportunityRecord, trigger: HTMLButtonElement, viaPointer: boolean) => void;
}) {
  const [view, setView] = useState<{ listFirst: boolean; expanded: boolean } | null>(null);
  const expanded = view?.listFirst === listFirst ? view.expanded : listFirst;
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const interactionTime = useRef(0);
  const [edges, setEdges] = useState({ previous: false, next: false });
  const rail = useRef<HTMLUListElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const direction = useRef(1);
  const listKey = items.map(item => item.id).join(',');

  useEffect(() => {
    const list = rail.current;
    if (!list || expanded) return;
    const update = () => {
      const range = list.scrollWidth - list.clientWidth;
      const previous = list.scrollLeft > 2;
      const next = list.scrollLeft < range - 2;
      setEdges(current => current.previous === previous && current.next === next ? current : { previous, next });
      if (progress.current) {
        const start = Math.round(list.scrollLeft / Math.max(list.scrollWidth, 1) * 10000) / 100;
        const end = (1 - (list.scrollLeft + list.clientWidth) / Math.max(list.scrollWidth, 1)) * 100;
        progress.current.style.clipPath = `inset(0 ${Math.max(0, end)}% 0 ${Math.max(0, start)}%)`;
      }
    };
    const resize = new ResizeObserver(update);
    resize.observe(list);
    list.addEventListener('scroll', update, { passive: true });
    update();
    return () => {
      resize.disconnect();
      list.removeEventListener('scroll', update);
    };
  }, [listKey, expanded]);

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
    const hasHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: .35 });
    observer.observe(list);
    const timer = window.setInterval(() => {
      if (!visible || document.hidden || shelf?.matches(':focus-within') || (hasHover && shelf?.matches(':hover')) ||
        Date.now() - interactionTime.current < 6500 || list.scrollWidth <= list.clientWidth + 2) return;
      if (list.scrollLeft >= list.scrollWidth - list.clientWidth - 2) direction.current = -1;
      if (list.scrollLeft <= 2) direction.current = 1;
      moveRail(list, direction.current);
    }, section.id === 'lomba' ? 5200 : 6400);
    return () => { window.clearInterval(timer); observer.disconnect(); };
  }, [autoAllowed, expanded, items.length, listKey, paused, reduced, section.id]);

  const shift = (sign: number, immediate: boolean) => {
    interactionTime.current = Date.now();
    if (rail.current) moveRail(rail.current, sign, immediate);
  };

  return (
    <section className="opportunity-shelf" id={section.id} data-kind={section.id} aria-labelledby={`${section.id}-title`}>
      <header className="opportunity-shelf-heading">
        <div className="opportunity-shelf-name">
          <h2 id={`${section.id}-title`}>{section.title}</h2>
          {items.length > 0 && <span>{items.length} peluang</span>}
        </div>
        <div className="opportunity-shelf-actions">
          {(expanded || edges.previous || edges.next) && items.length > 1 &&
            <button className="opportunity-list-mode" type="button" aria-expanded={expanded} aria-controls={`${section.id}-list`}
              onClick={() => setView({ listFirst, expanded: !expanded })}>{expanded ? 'Lihat slider' : 'Lihat semua'}</button>}
          {!expanded && (edges.previous || edges.next) && <>
            {!reduced && autoAllowed && (
              <button type="button" className="opportunity-icon-button" onClick={() => setPaused(value => !value)}
                aria-label={paused ? `Putar slider ${section.title}` : `Jeda slider ${section.title}`}>
                {paused ? <Play size={17} aria-hidden="true" /> : <Pause size={17} aria-hidden="true" />}
              </button>
            )}
            <button type="button" className="opportunity-icon-button" disabled={!edges.previous} onClick={event => shift(-1, event.detail === 0)} aria-label={`${section.title} sebelumnya`}>
              <ChevronLeft size={21} aria-hidden="true" />
            </button>
            <button type="button" className="opportunity-icon-button" disabled={!edges.next} onClick={event => shift(1, event.detail === 0)} aria-label={`${section.title} berikutnya`}>
              <ChevronRight size={21} aria-hidden="true" />
            </button>
          </>}
        </div>
      </header>
      {items.length ? (
        <ul key={listKey} ref={rail} onPointerDown={() => { interactionTime.current = Date.now(); }} id={`${section.id}-list`} className="opportunity-rail" data-expanded={expanded || undefined} data-single={items.length === 1 || undefined}>
          {items.map(item => <OpportunityCard key={item.id} item={item} today={today} onSelect={onSelect} />)}
        </ul>
      ) : <p className="opportunity-empty">Tidak ada {section.title.toLowerCase()} yang cocok. Coba ubah pencarian atau filter.</p>}
      <div className="opportunity-scroll-rule" hidden={expanded || items.length < 2 || !(edges.previous || edges.next)} aria-hidden="true"><span ref={progress} /></div>
    </section>
  );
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

type StatusFilter = OpportunityStatus | 'all';

interface CampusAnnouncementFeed {
  checkedAt: string | null;
  items: { title: string; url: string; source: string }[];
  availableSources: number;
  totalSources: number;
}

function CampusAnnouncements() {
  const [feed, setFeed] = useState<CampusAnnouncementFeed | null>(null);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/opportunity-announcements', { signal: controller.signal })
      .then(async response => {
        if (!response.ok) throw new Error('Sumber sedang tidak tersedia');
        const data: CampusAnnouncementFeed = await response.json();
        if (!controller.signal.aborted) setFeed(data);
      })
      .catch(() => {
        if (!controller.signal.aborted) setUnavailable(true);
      });
    return () => controller.abort();
  }, []);

  return <aside className="opportunity-campus" aria-labelledby="opportunity-campus-title">
    <h2 id="opportunity-campus-title">Pengumuman kampus</h2>
    <p>Diambil dari FEB dan HIMA Akuntansi UNAIR. Buka pengumuman untuk mengecek edisi, tenggat, dan syarat peserta.</p>
    {feed?.checkedAt && <p className="opportunity-last-check">
      Sumber dibaca <DateLabel day={todayInJakarta(new Date(feed.checkedAt))} />
      {feed.availableSources < feed.totalSources && ` · ${feed.availableSources} dari ${feed.totalSources} sumber tersedia`}
    </p>}
    {feed && <ul className="opportunity-campus-list">
      {feed.items.map(item => <li key={item.url}>
        <a href={item.url} target="_blank" rel="noopener noreferrer">
          <span>{item.source}</span>
          <strong>{item.title}</strong>
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </li>)}
    </ul>}
    {unavailable && <p className="opportunity-last-check">
      Pembaruan sumber sedang tidak tersedia. Buka arsip resmi lewat tautan di bawah.
    </p>}
  </aside>;
}

export default function OpportunitiesView() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [kind, setKind] = useState<OpportunityKind | 'all'>('all');
  const [month, setMonth] = useState('');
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

  const filtered = findOpportunities(query, filter, month, today).filter(item => kind === 'all' || item.kind === kind);
  const hasFilters = Boolean(query.trim() || filter !== 'all' || month || kind !== 'all');
  const itemsFor = (kind: OpportunityKind) => filtered.filter(item => item.kind === kind);
  const months = [...new Set(opportunities.map(item => opportunityDate(item).slice(0, 7)))].sort();
  const open = findOpportunities('', 'open', '', today);
  const featured = open[0] ?? findOpportunities('', 'upcoming', '', today)[0];
  const openDetail = (item: OpportunityRecord, button: HTMLButtonElement, viaPointer: boolean) => {
    trigger.current = button;
    setDetail({ item, viaPointer });
  };
  const atlas: { label: string; value: StatusFilter }[] = [
    { label: 'Semua', value: 'all' }, { label: 'Sedang buka', value: 'open' },
    { label: 'Terjadwal', value: 'upcoming' }, { label: 'Perlu konfirmasi', value: 'review' }, { label: 'Pantauan', value: 'watch' }, { label: 'Arsip', value: 'closed' },
  ];
  const topics = ['Akuntansi', 'Business case', 'Mahasiswa aktif', 'UNAIR'];
  function showResults() {
    results.current?.focus({ preventScroll: true });
    results.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  function resetFilters() {
    setQuery('');
    setFilter('all');
    setMonth('');
    setKind('all');
    searchField.current?.focus({ preventScroll: true });
  }

  return (
    <div className="opportunities">
      <header className="opportunity-shell opportunity-hero">
        <div className="opportunity-hero-layout">
          <OpportunityStage />
          <div className="opportunity-title-block">
            <h1>Peluang <span>mahasiswa</span></h1>
            <div className="opportunity-hero-bottom">
              <div className="opportunity-hero-jumps">
                <a href="#hasil-peluang" onClick={() => setKind('lomba')}>Lomba <ArrowDown size={15} aria-hidden="true" /></a>
                <a href="#hasil-peluang" onClick={() => setKind('beasiswa')}>Beasiswa <ArrowDown size={15} aria-hidden="true" /></a>
              </div>
              <button type="button" className="opportunity-open-count" onClick={() => {
                setFilter(filter === 'open' ? 'all' : 'open');
                showResults();
              }}
                aria-pressed={filter === 'open'}>{open.length} sedang buka</button>
            </div>
          </div>
          <div className="opportunity-feature-slot">
            {featured && (
              <button type="button" className="opportunity-feature" aria-haspopup="dialog"
                onClick={event => openDetail(featured, event.currentTarget, event.detail > 0)}>
                <span className="opportunity-feature-copy">
                  <span className="opportunity-feature-label">{opportunityStatus(featured, today) === 'open' ? 'Tenggat terdekat' : 'Jadwal terdekat'}</span>
                  <span className="opportunity-feature-title">{featured.title}</span>
                </span>
                <DateLabel day={opportunityDate(featured)} />
                <span className="opportunity-feature-arrow" aria-hidden="true">
                  <ArrowUpRight size={20} strokeWidth={1.65} />
                </span>
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="opportunity-shell opportunity-content">
        <form className="opportunity-filter" role="search" aria-label="Cari lomba dan beasiswa" onSubmit={event => {
          event.preventDefault();
          showResults();
        }}>
          <label className="opportunity-search">
            <span>Cari peluang</span>
            <span><Search size={20} aria-hidden="true" />
              <input ref={searchField} type="search" enterKeyHint="search" value={query} placeholder="Nama, topik, atau kampus" onChange={event => setQuery(event.target.value)} />
            </span>
          </label>
          <label className="opportunity-filter-select">
            <span id="opportunity-kind-label">Jenis</span>
            <span className="opportunity-select-control"><select aria-labelledby="opportunity-kind-label" value={kind}
              onChange={event => setKind(event.target.value as OpportunityKind | 'all')}>
              <option value="all">Semua jenis</option>
              {sections.map(section => <option key={section.id} value={section.id}>{section.title}</option>)}
            </select><ChevronDown size={16} aria-hidden="true" /></span>
          </label>
          <label className="opportunity-filter-select">
            <span>Bulan</span>
            <span className="opportunity-select-control"><select aria-label="Bulan tenggat atau pantauan" value={month} onChange={event => setMonth(event.target.value)}>
              <option value="">Semua bulan</option>
              {months.map(value => <option key={value} value={value}>{opportunityMonthLabel(value)}</option>)}
            </select><ChevronDown size={16} aria-hidden="true" /></span>
          </label>
        </form>
        <div className="opportunity-topics" role="group" aria-label="Kata kunci cepat">
          {topics.map(topic => <button key={topic} type="button" aria-pressed={query === topic}
            onClick={() => setQuery(query === topic ? '' : topic)}>{topic}</button>)}
        </div>
        <div className="opportunity-filter-status">
          <div role="group" aria-label="Status peluang">
            {atlas.map(({ label, value }) => (
              <button type="button" key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>
            ))}
          </div>
          <div className="opportunity-result-controls">
            <p className="opportunity-result" role="status">{filtered.length} peluang</p>
            {hasFilters && <button type="button" className="opportunity-reset" onClick={resetFilters}>Reset filter</button>}
          </div>
        </div>
        {filter === 'watch' && <p className="opportunity-watch-note">Bulan pantauan mengikuti edisi terdahulu. Buka detail untuk melihat dasar dan sumbernya.</p>}
        <div ref={results} id="hasil-peluang" className="opportunity-results" tabIndex={-1}>
          {filtered.length ? sections.filter(section => itemsFor(section.id).length > 0).map(section => (
            <OpportunityShelf key={section.id} section={section} items={itemsFor(section.id)} today={today}
              autoAllowed={!detail && !hasFilters} listFirst={hasFilters} onSelect={openDetail} />
          )) : (
            <div className="opportunity-empty">
              <p>Belum ada peluang yang cocok dengan filter ini.</p>
              {hasFilters && <button type="button" className="opportunity-list-mode" onClick={resetFilters}>Lihat semua peluang</button>}
            </div>
          )}
        </div>
        <CampusAnnouncements />
        <aside className="opportunity-sources" aria-labelledby="opportunity-sources-title">
          <h2 id="opportunity-sources-title">Jelajahi sumber</h2>
          {lastOpportunityCheck && <p className="opportunity-last-check">Verifikasi terbaru <DateLabel day={lastOpportunityCheck} /></p>}
          <a href="https://feb.unair.ac.id/category/mahasiswa/beasiswa/">Arsip beasiswa FEB UNAIR</a>
          <a href="https://feb.unair.ac.id/category/agenda-ormawa/agenda-hima-s1-akuntansi/">Agenda HIMA Akuntansi UNAIR</a>
          <a href="https://kemahasiswaan.unair.ac.id/tentang-beasiswa/">Kemahasiswaan UNAIR</a>
          <a href="https://satubeasiswa.kemdiktisaintek.go.id/beasiswa">SatuBeasiswa</a>
          <a href="https://luarkampus.id/">Luarkampus</a>
        </aside>
      </div>
      {detail && <OpportunityDetails item={detail.item} viaPointer={detail.viaPointer} today={today} onClose={() => {
        setDetail(null);
        trigger.current?.focus({ preventScroll: true });
      }} />}
    </div>
  );
}
