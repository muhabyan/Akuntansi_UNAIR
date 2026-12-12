import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import './styles/campus.css';
import { AuthProvider } from './contexts/AuthContext';
import { Analytics } from '@vercel/analytics/react';
import { migrateLegacyCourseStorage } from './lib/legacyCourseCodes';

// Move data saved under a renamed course code to the current code before any component reads it.
try {
  migrateLegacyCourseStorage(window.localStorage);
} catch {
  /* storage blocked (private mode or policy): nothing to migrate */
}

const showStudio = import.meta.env.DEV
  && window.location.pathname === '/'
  && new URLSearchParams(window.location.search).get('arah') === 'studio';

const root = ReactDOM.createRoot(document.getElementById('root')!);

if (showStudio) {
  const StudioHome = React.lazy(() => import('./components/studio/StudioHome'));
  root.render(
    <React.StrictMode>
      <React.Suspense fallback={<p role="status">Membuka ruang belajar…</p>}>
        <StudioHome />
      </React.Suspense>
    </React.StrictMode>,
  );
} else {
  root.render(
    <React.StrictMode>
      <AuthProvider>
        <App />
        <Analytics />
      </AuthProvider>
    </React.StrictMode>,
  );
}
