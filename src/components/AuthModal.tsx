import React, { useState } from 'react';
import { supabase } from '../lib/supabase';

import { ArrowLeft, AlertCircle, CheckCircle2, ArrowRight, Eye, EyeOff, CalendarDays, BookOpen, Bookmark } from 'lucide-react';

export default function AccountPage({ onReturn }: { onReturn: () => void }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      if (!import.meta.env.VITE_SUPABASE_URL || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
        setError('Layanan akun belum terhubung di pratinjau lokal ini.');
        return;
      }
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (window.location.pathname === '/login') onReturn();
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        setSuccess('Pendaftaran berhasil! Silakan cek email Anda untuk verifikasi.');
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Gagal terhubung. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="account-page" aria-labelledby="account-title">
      <div className="account-layout">
        <div className="account-intro">
          <button type="button" className="account-back" onClick={onReturn}><ArrowLeft size={17} aria-hidden="true" /> Kembali</button>
          <div className="account-intro-copy">
            <p>Simpan progres, susun jadwal, dan lanjutkan materi kapan saja.</p>
            <div className="account-ledger" aria-hidden="true">
              <div className="account-ledger-sheet">
                <span className="account-ledger-fold">
                  <Bookmark strokeWidth={1.6} size={16} />
                </span>
                <div><BookOpen size={19} strokeWidth={1.5} /> Riwayat bacaan</div>
                <div><CalendarDays size={19} strokeWidth={1.5} /> Jadwal belajar</div>
              </div>
            </div>
          </div>
        </div>
        <div className="account-form">
          <h1 id="account-title" tabIndex={-1}>{isLogin ? 'Masuk ke akunmu' : 'Buat akun belajar'}</h1>
          <div className="account-mode" data-registration={!isLogin || undefined} role="group" aria-label="Jenis akses akun">
            {['Masuk', 'Daftar'].map((mode, index) => <button key={mode} type="button" disabled={loading}
              aria-pressed={isLogin === (index === 0)} onClick={() => {
                setIsLogin(index === 0); setError(null); setSuccess(null); setPassword(''); setShowPassword(false);
              }}>{mode}</button>)}
          </div>
          {error && (
            <div role="alert" className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg text-sm flex items-start gap-2 border border-red-100 dark:border-red-900/30">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              <p>{error}</p>
            </div>
          )}

          {success && (
            <div role="status" className="mb-4 p-3 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 rounded-lg text-sm flex items-start gap-2 border border-emerald-100 dark:border-emerald-900/30">
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
              <p>{success}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" aria-busy={loading || undefined}>
            <div>
              <label htmlFor="akuntansihub-account-email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  id="akuntansihub-account-email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder="anda@email.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="akuntansihub-account-password" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                Kata sandi
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="akuntansihub-account-password"
                  autoComplete={isLogin ? 'current-password' : 'new-password'}
                  required
                  minLength={isLogin ? undefined : 6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full px-3 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                  placeholder={isLogin ? 'Kata sandi akunmu' : 'Minimal 6 karakter'}
                />
                <button type="button" className="account-password-toggle" aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                  onClick={() => setShowPassword(visible => !visible)}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="account-submit"
            >
              {loading ? (
                <span>Memproses…</span>
              ) : (
                <>{isLogin ? 'Masuk' : 'Buat akun'} <ArrowRight size={17} aria-hidden="true" /></>
              )}
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}
