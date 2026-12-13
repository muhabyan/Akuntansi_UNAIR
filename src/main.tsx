import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import './styles/campus.css';
import './styles/folio.css';
import { AuthProvider } from './contexts/AuthContext';
import { Analytics } from '@vercel/analytics/react';
import { migrateLegacyCourseStorage } from './lib/legacyCourseCodes';

// Fallback for deployment-specific Vercel links and cached app shells.
if (import.meta.env.PROD && window.location.hostname.endsWith('.vercel.app')) {
  const { pathname, search, hash } = window.location;
  window.location.replace('https://www.akuntansihub.my.id' + pathname + search + hash);
} else {
  startApp();
}

function startApp() {
  // Move data saved under a renamed course code to the current code before any component reads it.
  try {
    migrateLegacyCourseStorage(window.localStorage);
  } catch {
    /* storage blocked (private mode or policy): nothing to migrate */
  }

  const root = ReactDOM.createRoot(document.getElementById('root')!);

  root.render(
    <React.StrictMode>
      <AuthProvider>
        <App />
        <Analytics />
      </AuthProvider>
    </React.StrictMode>,
  );
}
