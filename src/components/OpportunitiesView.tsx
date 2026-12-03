import { ChevronLeft, ChevronRight, GraduationCap, Search, Trophy, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  formatOpportunityDate, opportunities, opportunityStatus, todayInJakarta,
  type Opportunity, type OpportunityKind, type OpportunityStatus,
} from '../data/opportunities';
import '../styles/opportunities.css';

const statusLabel: Record<OpportunityStatus, string> = {
  open: 'Pendaftaran buka', upcoming: 'Segera buka', closed: 'Pendaftaran tutup',
};
const sections = [
  { id: 'lomba', title: 'Lomba', icon: Trophy },
  { id: 'beasiswa', title: 'Beasiswa', icon: GraduationCap },
] as const;

function DateLabel({ day }: { day: string }) {
  return <time dateTime={day}>{formatOpportunityDate(day)}</time>;
}

function OpportunityCard({ item, today, onSelect }: {
  item: Opportunity; today: string; onSelect: (item: Opportunity, trigger: HTMLButtonElement) => void;
}) {
  const status = opportunityStatus(item, today);
  return (
    <li className="opportunity-card">
      <button type="button" onClick={event => onSelect(item, event.currentTarget)} aria-haspopup="dialog">
        <span className="opportunity-card-top">
          <span className="opportunity-status" data-status={status}>{statusLabel[status]}</span>
          <span className="opportunity-card-category">{item.category}</span>
        </span>
        <span className="opportunity-card-title">{item.title}</span>
        <span className="opportunity-card-organizer">{item.organization}</span>
        <span className="opportunity-card-audience">{item.participants}</span>
        <span className="opportunity-card-footer">
          <span>Batas daftar <DateLabel day={item.registration.closes} /></span>
          <ChevronRight size={19} strokeWidth={1.7} aria-hidden="true" />
        </span>
      </button>
    </li>
  );
}

function OpportunityShelf({ section, items, today, onSelect }: {
  section: typeof sections[number]; items: Opportunity[]; today: string;
  onSelect: (item: Opportunity, trigger: HTMLButtonElement) => void;
}) {
  const [expanded, setExpanded] = useState(false);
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

  const shift = (sign: number) => {
    const list = rail.current;
    if (!list) return;
    const first = list.firstElementChild;
    const second = first?.nextElementSibling;
    const step = second && first ? second.getBoundingClientRect().left - first.getBoundingClientRect().left : list.clientWidth;
    list.scrollBy({ left: step * sign, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };

  return (
    <section className="opportunity-shelf" id={section.id} data-kind={section.id} aria-labelledby={`${section.id}-title`}>
      <header className="opportunity-shelf-heading">
        <h2 id={`${section.id}-title`}><Icon size={24} strokeWidth={1.7} aria-hidden="true" />{section.title}</h2>
        <div className="opportunity-shelf-actions">
          {(expanded || edges.previous || edges.next) && items.length > 1 &&
            <button className="opportunity-list-mode" type="button" aria-expanded={expanded} aria-controls={`${section.id}-list`}
              onClick={() => setExpanded(value => !value)}>{expanded ? 'Lihat slider' : 'Lihat semua'}</button>}
          {!expanded && (edges.previous || edges.next) && <>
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
        <ul ref={rail} id={`${section.id}-list`} className="opportunity-rail" data-expanded={expanded || undefined} data-single={items.length === 1 || undefined}>
          {items.map(item => <OpportunityCard key={item.id} item={item} today={today} onSelect={onSelect} />)}
        </ul>
      ) : <p className="opportunity-empty">Tidak ada {section.title.toLowerCase()} yang cocok dengan filter ini.</p>}
    </section>
  );
}

function OpportunityDetails({ item, today, onClose }: { item: Opportunity; today: string; onClose: () => void }) {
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
        <dl className="opportunity-facts">
          <div><dt>Peserta</dt><dd>{item.participants}</dd></div>
          <div><dt>Biaya daftar</dt><dd>{item.fee ?? 'Cek pengumuman penyelenggara'}</dd></div>
          <div><dt>{item.registration.wave ?? 'Pendaftaran'}</dt><dd>
            {item.registration.opens && <><DateLabel day={item.registration.opens} /> <span aria-label="sampai">–</span> </>}
            <DateLabel day={item.registration.closes} />
          </dd></div>
          <div><dt>{item.kind === 'lomba' ? 'Hadiah' : 'Manfaat'}</dt><dd>{item.benefit ?? 'Cek pengumuman penyelenggara'}</dd></div>
        </dl>
        <h3>Syarat peserta</h3>
        <ul>{item.requirements.map(text => <li key={text}>{text}</li>)}</ul>
        <h3>{item.kind === 'lomba' ? 'Yang dikerjakan' : 'Berkas yang disiapkan'}</h3>
        <ul>{item.preparation.map(text => <li key={text}>{text}</li>)}</ul>
        {item.timeline && <>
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
          <a href={item.source} target="_blank" rel="noopener noreferrer">Sumber resmi</a>
          {status === 'open' && item.registration.url &&
            <a className="opportunity-apply" href={item.registration.url} target="_blank" rel="noopener noreferrer">Buka pendaftaran</a>}
        </div>
      </footer>
    </dialog>
  );
}

type StatusFilter = OpportunityStatus | 'all';

export default function OpportunitiesView() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<StatusFilter>('open');
  const [today, setToday] = useState(todayInJakarta);
  const [detail, setDetail] = useState<Opportunity | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  useEffect(() => {
    const refresh = () => setToday(todayInJakarta());
    const timer = window.setInterval(refresh, 30_000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  const needle = query.trim().toLocaleLowerCase('id-ID');
  const filtered = opportunities.filter(item =>
    (filter === 'all' || filter === opportunityStatus(item, today)) &&
    [item.title, item.organization, item.category, item.participants].join(' ').toLocaleLowerCase('id-ID').includes(needle),
  ).sort((a, b) => a.registration.closes.localeCompare(b.registration.closes));

  const itemsFor = (kind: OpportunityKind) => filtered.filter(item => item.kind === kind);
  return (
    <div className="opportunities">
      <header className="opportunity-hero">
        <div className="opportunity-shell">
          <h1>Peluang mahasiswa</h1>
          <p>Temukan lomba dan beasiswa, cek syaratnya, lalu daftar melalui penyelenggara.</p>
        </div>
      </header>

      <div className="opportunity-shell opportunity-content">
        <div className="opportunity-filter">
          <label className="opportunity-search">
            <span>Cari peluang</span>
            <span><Search size={18} aria-hidden="true" />
              <input type="search" value={query} placeholder="Nama, penyelenggara, atau kategori" onChange={event => setQuery(event.target.value)} />
            </span>
          </label>
          <label className="opportunity-filter-select">
            <span id="opportunity-status-label">Status</span>
            <select aria-labelledby="opportunity-status-label" value={filter} onChange={event => setFilter(event.target.value as StatusFilter)}>
              <option value="open">Pendaftaran buka</option>
              <option value="upcoming">Segera buka</option>
              <option value="closed">Pendaftaran tutup</option>
              <option value="all">Semua status</option>
            </select>
          </label>
          <p className="opportunity-result" role="status">{filtered.length} peluang</p>
        </div>
        {sections.map(section => (
          <OpportunityShelf key={section.id} section={section} items={itemsFor(section.id)} today={today}
            onSelect={(item, button) => { trigger.current = button; setDetail(item); }} />
        ))}
        <aside className="opportunity-sources" aria-labelledby="opportunity-sources-title">
          <h2 id="opportunity-sources-title">Cari di sumber resmi</h2>
          <a href="https://feb.unair.ac.id/category/agenda-ormawa/agenda-hima-s1-akuntansi/">Agenda HIMA Akuntansi UNAIR</a>
          <a href="https://kemahasiswaan.unair.ac.id/tentang-beasiswa/">Beasiswa Kemahasiswaan UNAIR</a>
          <a href="https://satubeasiswa.kemdiktisaintek.go.id/beasiswa">SatuBeasiswa Kemdiktisaintek</a>
        </aside>
      </div>
      {detail && <OpportunityDetails item={detail} today={today} onClose={() => {
        setDetail(null);
        trigger.current?.focus({ preventScroll: true });
      }} />}
    </div>
  );
}
