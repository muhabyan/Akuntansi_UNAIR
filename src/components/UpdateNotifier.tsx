import { useEffect, useRef, useState } from 'react';
import { History, X } from 'lucide-react';
import { LATEST_RELEASE, RELEASES } from '../data/releaseNotes';
import '../styles/notification-bell.css';

const { version, headline, date, notes } = LATEST_RELEASE;
const seenKey = 'akuntansihub:release:' + version;
let seenInPage = false;

function claimNotice() {
  if (seenInPage) return false;
  seenInPage = true;
  try {
    if (localStorage.getItem(seenKey) || localStorage.getItem('app_patch_version') === version) return false;
    localStorage.setItem(seenKey, '1');
  } catch {
    // If we cannot remember dismissals, leave the notes available in the bell.
    return false;
  }
  return true;
}

export default function UpdateNotifier({ announce = true }: { announce?: boolean }) {
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const open = () => {
      claimNotice();
      setVisible(false);
      setHistoryOpen(true);
    };
    const followLegacyLink = () => {
      if (window.location.hash !== '#patch-notes') return;
      window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search);
      open();
    };
    followLegacyLink();
    window.addEventListener('hashchange', followLegacyLink);
    window.addEventListener('akuntansihub:release-notes', open);
    return () => {
      window.removeEventListener('hashchange', followLegacyLink);
      window.removeEventListener('akuntansihub:release-notes', open);
    };
  }, []);

  useEffect(() => {
    if (historyOpen) dialog.current?.showModal();
  }, [historyOpen]);

  useEffect(() => {
    if (!announce) {
      setVisible(false);
      return;
    }
    let active = true;
    let timer: number;
    const show = () => {
      if (active && !document.hidden && claimNotice()) setVisible(true);
    };
    const schedule = () => {
      window.clearTimeout(timer);
      if (document.hidden || seenInPage) return;
      timer = window.setTimeout(() => {
        // Two windows may open on the new version at the same time.
        if (navigator.locks) void navigator.locks.request(seenKey, show).catch(show);
        else show();
      }, 3000);
    };
    schedule();
    document.addEventListener('visibilitychange', schedule);
    return () => {
      active = false;
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', schedule);
    };
  }, [announce]);

  useEffect(() => {
    if (!visible || paused) return;
    const timeout = window.setTimeout(() => setVisible(false), 12_000);
    return () => window.clearTimeout(timeout);
  }, [visible, paused]);

  return (
    <>
      {announce && visible && (
        <aside className="release-notice" aria-label="Pembaruan aplikasi"
          onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}
          onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <button type="button" className="release-details"
            onClick={() => {
              setVisible(false);
              setHistoryOpen(true);
            }}>
            <span role="status">
              <strong>AkuntansiHub {version}</strong>
              <span>{headline}</span>
            </span>
            <span className="release-more">Lihat perubahan</span>
          </button>
          <button type="button" className="notification-close" aria-label="Tutup pemberitahuan pembaruan"
            onClick={() => setVisible(false)}>
            <X size={18} aria-hidden="true" />
          </button>
        </aside>
      )}
      {historyOpen && (
        <dialog className="release-history" aria-labelledby="release-title" ref={dialog}
          onClose={() => setHistoryOpen(false)}>
          <header>
            <h2 id="release-title"><History size={18} aria-hidden="true" /> Riwayat pembaruan</h2>
            <button type="button" className="notification-close" aria-label="Tutup riwayat pembaruan"
              onClick={() => dialog.current?.close()}>
              <X size={18} aria-hidden="true" />
            </button>
          </header>
          <section>
            <p>{version} · {date}</p>
            <h3>{headline}</h3>
            <ul>{notes.map(note => <li key={note}>{note}</li>)}</ul>
            {RELEASES.slice(1).map(release => (
              <details key={release.version}>
                <summary>{release.version} · {release.date}</summary>
                <h3>{release.headline}</h3>
                <ul>{release.notes.map(note => <li key={note}>{note}</li>)}</ul>
              </details>
            ))}
          </section>
        </dialog>
      )}
    </>
  );
}
