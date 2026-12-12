import { useEffect, useRef, useState } from 'react';
import { Bell, Calendar, MessageSquare, Info, Check, Trash2, X, History } from 'lucide-react';
import { useNotification, type AppNotification } from '../contexts/NotificationContext';
import '../styles/notification-bell.css';

const icons = { schedule: Calendar, chat: MessageSquare, system: Info };
const relativeTime = new Intl.RelativeTimeFormat('id', { numeric: 'auto' });

function formatTime(timestamp: Date) {
  const seconds = Math.round((timestamp.getTime() - Date.now()) / 1000);
  if (!Number.isFinite(seconds)) return '';
  const elapsed = Math.abs(seconds);
  if (elapsed >= 86400) return relativeTime.format(Math.trunc(seconds / 86400), 'day');
  if (elapsed >= 3600) return relativeTime.format(Math.trunc(seconds / 3600), 'hour');
  if (elapsed >= 60) return relativeTime.format(Math.trunc(seconds / 60), 'minute');
  return relativeTime.format(seconds, 'second');
}

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CorporateNotifications({ open, onOpenChange }: Props) {
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearAll } = useNotification();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [permission, setPermission] = useState<NotificationPermission | null>(() =>
    typeof Notification !== 'undefined' ? Notification.permission : null);

  async function enableReminders() {
    try { setPermission(await Notification.requestPermission()); }
    catch { setPermission(null); }
  }

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) onOpenChange(false);
    };
    const closeWithKeyboard = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      onOpenChange(false);
      trigger.current?.focus();
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeWithKeyboard);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeWithKeyboard);
    };
  }, [open, onOpenChange]);

  function closePanel() {
    onOpenChange(false);
    trigger.current?.focus();
  }

  function activateNotification(notification: AppNotification) {
    if (!notification.isRead) markAsRead(notification.id);
    if (notification.link === '#patch-notes') return openHistory();
    closePanel();
    if (notification.link) window.location.assign(notification.link);
  }

  function openHistory() {
    closePanel();
    window.dispatchEvent(new Event('akuntansihub:release-notes'));
  }

  return (
    <div className="corporate-notification-anchor relative" ref={root}>
      <button ref={trigger} type="button" onClick={() => onOpenChange(!open)}
        className="notification-trigger relative flex h-11 w-11 items-center justify-center rounded-xl text-gray-600 transition hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800 md:h-9 md:w-9"
        aria-label="Notifikasi" aria-expanded={open} aria-controls="navbar-notifications">
        <Bell size={19} aria-hidden="true" />
        {unreadCount > 0 && <span className="notification-badge absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" aria-hidden="true" />}
      </button>

      {open && (
        <section id="navbar-notifications" aria-labelledby="navbar-notification-title"
          className="notification-panel fixed left-3 right-3 top-[calc(3.75rem+env(safe-area-inset-top))] z-[100] mt-2 w-auto overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl dark:border-gray-800 dark:bg-gray-900 sm:absolute sm:left-auto sm:right-0 sm:top-auto sm:w-96">
          <header className="notification-header flex items-start justify-between gap-4 border-b border-line p-4">
            <div>
              <h2 id="navbar-notification-title" className="text-ink">Notifikasi</h2>
              <p className="text-xs text-muted" aria-live="polite">{unreadCount ? `${unreadCount} belum dibaca` : 'Semua sudah dibaca'}</p>
            </div>
            <button type="button" className="notification-close" aria-label="Tutup notifikasi" onClick={closePanel}>
              <X size={18} aria-hidden="true" />
            </button>
          </header>

          <div className="notification-feed max-h-[min(50dvh,380px)] overflow-y-auto">
            {notifications.length ? (
              <ul aria-label="Daftar notifikasi">
                {notifications.map(notification => {
                  const Icon = icons[notification.type] ?? Info;
                  return (
                    <li key={notification.id} className="border-b border-line">
                      <button type="button" data-unread={!notification.isRead || undefined}
                        className="notification-item flex w-full items-start gap-3 p-4 text-left hover:bg-elevated"
                        onClick={() => activateNotification(notification)}>
                        <Icon size={17} aria-hidden="true" />
                        <span className="notification-message min-w-0">
                          <strong className="block text-sm font-semibold text-ink">{notification.title}</strong>
                          <span className="block text-xs text-muted">{notification.message}</span>
                          <small className="block text-xs text-muted">{formatTime(notification.timestamp)}</small>
                        </span>
                        {!notification.isRead && <span className="sr-only">Belum dibaca</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="p-4 text-sm text-muted">Belum ada notifikasi.</p>
            )}
          </div>
          <div className="notification-reminders px-4 pb-3 text-xs text-muted">
            <button type="button" className="flex w-full min-h-11 items-center gap-2 font-semibold text-ink" onClick={openHistory}>
              <History size={15} aria-hidden="true" /> Riwayat pembaruan
            </button>
            {permission === 'default' && <button type="button" className="min-h-11 font-semibold text-accent" onClick={enableReminders}>Aktifkan pengingat perangkat</button>}
            {permission === 'denied' && <p>Notifikasi perangkat diblokir. Pengingat tetap muncul di kotak masuk ini.</p>}
            {permission === 'granted' && <p>Pengingat perangkat aktif selama aplikasi terbuka.</p>}
          </div>

          {notifications.length > 0 && <footer className="notification-actions flex flex-wrap justify-between gap-1 px-4">
            <button type="button" onClick={markAllAsRead} disabled={unreadCount === 0}>
              <Check size={15} aria-hidden="true" /> Tandai dibaca
            </button>
            <button type="button" onClick={clearAll}>
              <Trash2 size={14} aria-hidden="true" /> Hapus semua
            </button>
          </footer>}
        </section>
      )}
    </div>
  );
}

