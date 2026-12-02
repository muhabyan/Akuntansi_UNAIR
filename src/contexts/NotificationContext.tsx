import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { useAuth } from './AuthContext';

export type NotificationType = 'chat' | 'schedule' | 'system';

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  link?: string;
}

interface NotificationContextType {
  notifications: AppNotification[];
  unreadCount: number;
  addNotification: (notification: Omit<AppNotification, 'id' | 'timestamp' | 'isRead'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);
const notificationStorage = 'app_notifications';
const demoIds = new Set(['notif-1', 'notif-2', 'notif-3']);

function safeLink(link?: string) {
  if (typeof link !== 'string' || !link) return undefined;
  try {
    const destination = new URL(link, window.location.href);
    return /^https?:$/.test(destination.protocol) && destination.origin === window.location.origin ? link : undefined;
  } catch {
    return undefined;
  }
}

function readNotifications(key: string | null): AppNotification[] {
  if (!key) return [];
  try {
    const saved = localStorage.getItem(key);
    const fromLegacy = !saved && key === `${notificationStorage}:guest`;
    const rows: unknown = JSON.parse(saved ?? (fromLegacy ? localStorage.getItem(notificationStorage) ?? '[]' : '[]'));
    if (!Array.isArray(rows)) return [];
    return rows.flatMap((row) => {
      if (!row || typeof row.id !== 'string' || demoIds.has(row.id) || typeof row.title !== 'string' ||
        typeof row.message !== 'string' || (row.type !== 'system' && row.type !== 'chat' && row.type !== 'schedule') ||
        (fromLegacy && row.type !== 'system')) return [];
      const timestamp = new Date(row.timestamp);
      if (!Number.isFinite(timestamp.getTime())) return [];
      return [{ ...row, link: safeLink(row.link), timestamp, isRead: Boolean(row.isRead) }];
    }).slice(0, 100);
  } catch {
    return [];
  }
}

export function NotificationProvider({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();
  const key = loading ? null : `${notificationStorage}:${user?.id ?? 'guest'}`;
  const [snapshot, setSnapshot] = useState(() => ({ key, items: readNotifications(key) }));
  const current = useRef(snapshot);
  const notifications = snapshot.key === key ? snapshot.items : [];

  useEffect(() => {
    const refresh = () => {
      const next = { key, items: readNotifications(key) };
      current.current = next;
      setSnapshot(next);
    };
    const onStorage = (event: StorageEvent) => {
      if (event.key === key || event.key === null) refresh();
    };
    refresh();
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [key]);

  const update = useCallback((change: (previous: AppNotification[]) => AppNotification[]) => {
    if (!key) return;
    const previous = current.current.key === key ? current.current.items : readNotifications(key);
    const next = { key, items: change(previous).slice(0, 100) };
    current.current = next;
    try { localStorage.setItem(key, JSON.stringify(next.items)); } catch { /* Keep the inbox usable in this tab. */ }
    setSnapshot(next);
  }, [key]);

  const addNotification = useCallback((item: Omit<AppNotification, 'id' | 'timestamp' | 'isRead'>) => {
    if (!key) return;
    update(previous => [{
      ...item,
      id: window.crypto.randomUUID?.() ?? `notif-${Date.now()}-${previous.length}`,
      timestamp: new Date(), isRead: false, link: safeLink(item.link),
    }, ...previous]);

    if (item.type === 'schedule' && 'Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(item.title, { body: item.message });
      } catch {
        void navigator.serviceWorker?.getRegistration().then(registration =>
          registration?.showNotification(item.title, { body: item.message }),
        ).catch(() => {});
      }
    }
  }, [key, update]);

  return (
    <NotificationContext.Provider value={{
      notifications,
      unreadCount: notifications.filter(item => !item.isRead).length,
      addNotification,
      markAsRead: id => update(previous => previous.map(item => item.id === id ? { ...item, isRead: true } : item)),
      markAllAsRead: () => update(previous => previous.map(item => ({ ...item, isRead: true }))),
      clearAll: () => update(() => []),
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const context = useContext(NotificationContext);
  if (!context) throw new Error('useNotification must be used within a NotificationProvider');
  return context;
}
