import { useEffect } from 'react';

const CHECK_INTERVAL = 30 * 60 * 1000;

// Registration is silent. Never reload on controllerchange, including when
// another tab installs a newer worker while this one is in an exam.
export default function PWAPrompt() {
  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;

    let registration: ServiceWorkerRegistration | undefined;
    let lastCheck = 0;
    let updating = false;
    const check = () => {
      if (!registration || updating || document.hidden || !navigator.onLine) return;
      if (Date.now() - lastCheck < 60_000) return;
      lastCheck = Date.now();
      updating = true;
      void registration.update().catch(() => { lastCheck = 0; }).finally(() => { updating = false; });
    };

    void navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' })
      .then(worker => {
        registration = worker;
        // Registering an unchanged URL can return an existing registration.
        if (worker.active && !worker.installing) check();
      })
      .catch(error => console.warn('Pendaftaran aplikasi luring gagal', error));

    const timer = window.setInterval(check, CHECK_INTERVAL);
    window.addEventListener('online', check);
    document.addEventListener('visibilitychange', check);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('online', check);
      document.removeEventListener('visibilitychange', check);
    };
  }, []);

  return null;
}
