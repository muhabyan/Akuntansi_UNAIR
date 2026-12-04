import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, ArrowLeft, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { HomeWordmark } from './brand/HomeWordmarks';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

const oauthKey = 'akuntansihub:google-sign-in';
const accountEndpoint = import.meta.env.VITE_SUPABASE_URL;
const publicKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

async function googleAvailable() {
  if (!import.meta.env.DEV) {
    try {
      const response = await fetch('/api/auth-providers', { signal: AbortSignal.timeout(4500) });
      if (response.ok) {
        const { google } = await response.json();
        if (typeof google === 'boolean') return google;
      }
    } catch { /* Try the auth service directly if the same-origin check is unavailable. */ }
  }
  const response = await fetch(new URL('/auth/v1/settings', accountEndpoint), {
    headers: { apikey: publicKey },
    signal: AbortSignal.timeout(4500),
  });
  if (!response.ok) throw new Error('Layanan akun sedang tidak dapat dijangkau.');
  const { external } = await response.json();
  if (typeof external?.google !== 'boolean') throw new Error('Status login Google belum bisa diperiksa.');
  return external.google;
}

function GoogleMark() {
  return <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.1v5.1h6.6c3.9-3.6 6.1-8.7 6.1-14.9Z" />
    <path fill="#34A853" d="M24 44c5.5 0 10.2-1.8 13.6-4.6L31 34.3a12.5 12.5 0 0 1-18.6-6.6H5.6v5.2A20 20 0 0 0 24 44Z" />
    <path fill="#FBBC05" d="M12.4 27.7a12 12 0 0 1 0-7.4v-5.2H5.6a20 20 0 0 0 0 17.8l6.8-5.2Z" />
    <path fill="#EA4335" d="M24 11.8c3 0 5.6 1 7.7 3l5.7-5.7A19.2 19.2 0 0 0 24 4 20 20 0 0 0 5.6 15.1l6.8 5.2A12 12 0 0 1 24 11.8Z" />
  </svg>;
}

export default function AccountPage({ onReturn }: { onReturn: () => void }) {
  const { user } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState<'email' | 'google' | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionStorage.getItem(oauthKey)) return;
    const { pathname, search, hash } = window.location;
    const query = new URLSearchParams(search);
    const fragment = new URLSearchParams(hash.slice(1));
    if (query.has('error') || fragment.has('error')) {
      for (const key of ['error', 'error_code', 'error_description']) query.delete(key);
      const remaining = query.toString();
      window.history.replaceState(window.history.state, '', pathname + (remaining ? '?' + remaining : ''));
      sessionStorage.removeItem(oauthKey);
      setError('Masuk dengan Google terhenti. Coba lagi atau masuk dengan email.');
    } else if (user) {
      sessionStorage.removeItem(oauthKey);
      onReturn();
    }
  }, [user, onReturn]);

  async function signInWithGoogle() {
    setError(null);
    setSuccess(null);
    setBusy('google');
    try {
      if (!accountEndpoint || !publicKey) throw new Error('Layanan akun belum terhubung di lingkungan ini.');
      if (!await googleAvailable()) throw new Error('Login Google belum aktif untuk AkuntansiHub. Masuk dengan email sementara ini.');
      const redirectTo = new URL('/login', window.location.origin).href;
      const { data, error: oauthError } = await supabase.auth.signInWithOAuth({
        provider: 'google', options: { redirectTo, skipBrowserRedirect: true },
      });
      if (oauthError || !data.url) throw new Error('Google belum bisa dibuka. Coba lagi.');
      sessionStorage.setItem(oauthKey, '1');
      window.location.assign(data.url);
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : 'Gagal terhubung ke Google.');
      setBusy(null);
    }
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy('email');
    setError(null);
    setSuccess(null);
    try {
      if (!accountEndpoint || !publicKey) throw new Error('Layanan akun belum terhubung di lingkungan ini.');
      if (isLogin) {
        const result = await supabase.auth.signInWithPassword({ email, password });
        if (result.error) throw result.error;
        onReturn();
      } else {
        const result = await supabase.auth.signUp({ email, password });
        if (result.error) throw result.error;
        if (result.data.session) onReturn();
        else setSuccess('Cek email untuk mengaktifkan akunmu.');
      }
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : 'Gagal terhubung. Coba lagi.');
    } finally {
      setBusy(null);
    }
  }

  return (
    <section className="account-page" aria-labelledby="account-title">
      <div className="account-layout">
        <aside className="account-intro">
          <HomeWordmark />
          <svg className="account-wave" viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path className="account-wave-back" d="M-100 95C135 208 382 114 652-30V530C342 405 209 640-100 458Z" />
            <path className="account-wave-front" d="M-102 262C92 51 262 420 660 134V666H-102Z" />
            <path className="account-wave-rim" d="M-102 262C92 51 262 420 660 134" />
          </svg>
          <p>Ruang belajar<br />Akuntansi UNAIR.</p>
        </aside>
        <div className="account-form">
          <button type="button" className="account-back" onClick={onReturn}><ArrowLeft size={17} aria-hidden="true" /> Kembali</button>
          <h1 id="account-title" tabIndex={-1}>{isLogin ? 'Masuk ke akunmu' : 'Buat akun belajar'}</h1>
          <p className="account-subtitle">{isLogin ? 'Lanjutkan materi dari terakhir kamu baca.' : 'Simpan progres dan jadwal belajar dalam satu akun.'}</p>
          <button type="button" className="account-google" onClick={() => void signInWithGoogle()} disabled={busy !== null}>
            <GoogleMark /> {busy === 'google' ? 'Menghubungkan ke Google…' : 'Lanjutkan dengan Google'}
          </button>
          <div className="account-divider">atau gunakan email</div>
          {error && <p role="alert" className="account-message" data-error><AlertCircle size={16} aria-hidden="true" />{error}</p>}
          {success && <p role="status" className="account-message">{success}</p>}
          <form onSubmit={handleSubmit} className="space-y-4" aria-busy={busy !== null || undefined}>
            <div>
              <label htmlFor="akuntansihub-account-email">Email</label>
              <input id="akuntansihub-account-email" type="email" autoComplete="email" required value={email} onChange={event => setEmail(event.target.value)} placeholder="nama@email.com" />
            </div>
            <div>
              <label htmlFor="akuntansihub-account-password">Kata sandi</label>
              <div className="relative">
                <input id="akuntansihub-account-password" type={showPassword ? 'text' : 'password'} autoComplete={isLogin ? 'current-password' : 'new-password'} required minLength={isLogin ? undefined : 6} value={password} onChange={event => setPassword(event.target.value)} placeholder={isLogin ? 'Kata sandi akunmu' : 'Minimal 6 karakter'} />
                <button type="button" className="account-password-toggle" aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'} onClick={() => setShowPassword(visible => !visible)}>
                  {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={busy !== null} className="account-submit">
              {busy === 'email' ? 'Memproses…' : isLogin ? 'Masuk' : 'Buat akun'} <ArrowRight size={17} aria-hidden="true" />
            </button>
          </form>
          <p className="account-switch">{isLogin ? 'Belum punya akun?' : 'Sudah punya akun?'}{' '}
            <button type="button" disabled={busy !== null} onClick={() => {
              setIsLogin(login => !login); setError(null); setSuccess(null); setPassword(''); setShowPassword(false);
            }}>{isLogin ? 'Daftar' : 'Masuk'}</button>
          </p>
        </div>
      </div>
    </section>
  );
}
