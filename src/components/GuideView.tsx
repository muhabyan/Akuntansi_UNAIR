import { ArrowRight, ArrowUpRight, ChevronDown, BookOpen, CalendarDays, ListChecks, Wrench, UserCircle } from 'lucide-react';
import type { MouseEvent, ReactNode } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { studyTools } from './StudyUtilityDock';
import '../styles/study-guide.css';

const icons = [BookOpen, ListChecks, CalendarDays, Wrench, UserCircle];
const tasks = [
  { id: 'guide-read', title: 'Temukan dan baca materi' },
  { id: 'guide-practice', title: 'Latihan dan persiapan ujian' },
  { id: 'guide-schedule', title: 'Atur jadwal belajar' },
  { id: 'guide-tools', title: 'Gunakan alat belajar' },
  { id: 'guide-account', title: 'Akun dan penyimpanan' },
] as const;

function TaskSection({ task, children }: { task: typeof tasks[number]; children: ReactNode }) {
  return (
    <section className="guide-task" id={task.id} tabIndex={-1} aria-labelledby={`${task.id}-title`}>
      <h2 id={`${task.id}-title`}>{task.title}</h2>
      {children}
    </section>
  );
}

export default function GuideView({ onHome }: { onHome: () => void }) {
  const { user, signIn } = useAuth();

  const openHomeSection = (anchor: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onHome();
    requestAnimationFrame(() => {
      if (window.location.pathname !== '/') return;
      const destination = new URL(window.location.href);
      destination.hash = anchor;
      window.history.replaceState(window.history.state, '', destination);
      const section = document.getElementById(anchor);
      section?.scrollIntoView({ block: 'start', behavior: 'instant' });
      if (anchor === 'course-catalog') window.dispatchEvent(new HashChangeEvent('hashchange'));
      const focus = section?.hasAttribute('tabindex') ? section : section?.querySelector<HTMLElement>('a, button');
      focus?.focus({ preventScroll: true });
    });
  };

  return (
    <div className="study-guide">
      <header className="guide-opening">
        <div className="guide-intro-grid"><div>
          <h1>Panduan belajar</h1>
          <p>Pilih yang ingin kamu kerjakan. Setiap panduan membawamu langsung ke fitur yang kamu perlukan.</p>
          <a className="guide-primary" href="/#course-catalog" onClick={openHomeSection('course-catalog')}>
            Buka katalog <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
          <nav className="guide-start" aria-label="Mulai dari sini">
            {tasks.slice(0,3).map(({ id, title }, index) => {
              const Icon = icons[index];
              return <a key={id} href={`#${id}`}><Icon size={20} aria-hidden="true" />{title}<ArrowUpRight size={17} aria-hidden="true" /></a>;
            })}
          </nav>
        </div>
      </header>

      <div className="guide-directory">
        <nav className="guide-index" aria-label="Isi panduan">
          <p>Pilih kegiatan</p>
          <ul>
            {tasks.map((task, index) => {
              const Icon = icons[index];
              return <li key={task.id}><a href={`#${task.id}`}><Icon size={18} aria-hidden="true" />{task.title}</a></li>;
            })}
          </ul>
        </nav>

        <div className="guide-tasks">
          <TaskSection task={tasks[0]}>
            <ol>
              <li>Pilih semester di katalog, lalu buka mata kuliah. Kalau sudah tahu judul atau kodenya, gunakan pencarian di navigasi.</li>
              <li>Pilih pertemuan untuk membaca. Gunakan daftar isi untuk lompat ke bagian tertentu dan <strong>Zen Mode</strong> saat ingin membaca dengan tampilan yang lebih tenang.</li>
              <li>Buka <strong>Lanjutkan belajar</strong> di beranda untuk kembali ke materi yang terakhir kamu baca.</li>
            </ol>
            <a className="guide-action" href="/#continue-learning" onClick={openHomeSection('continue-learning')}>
              Buka Lanjutkan belajar <ArrowRight size={16} aria-hidden="true" />
            </a>
          </TaskSection>

          <TaskSection task={tasks[1]}>
            <p>Di halaman mata kuliah, pilih <strong>Flashcard</strong> untuk mengulang konsep, <strong>Bank Soal</strong> untuk berlatih per topik, atau <strong>Kuis</strong> untuk menguji pemahaman. Pilihan bergantung pada materi yang sudah tersedia.</p>
            <a className="guide-action" href="/#course-catalog" onClick={openHomeSection('course-catalog')}>
              Pilih mata kuliah <ArrowRight size={16} aria-hidden="true" />
            </a>
          </TaskSection>

          <TaskSection task={tasks[2]}>
            <p>Setelah masuk, buka <strong>Jadwal belajar</strong> di beranda. Pilih tanggal, waktu, mata kuliah, lalu materi atau latihan yang ingin dikerjakan. Kamu bisa membuka aktivitas langsung dari jadwal dan menandainya selesai.</p>
            {user ? (
              <a className="guide-action" href="/#home-study-schedule" onClick={openHomeSection('home-study-schedule')}>
                Buka jadwal belajar <ArrowRight size={16} aria-hidden="true" />
              </a>
            ) : (
              <button className="guide-action" type="button" onClick={signIn}>
                Masuk untuk mengatur jadwal <ArrowRight size={16} aria-hidden="true" />
              </button>
            )}
          </TaskSection>

          <TaskSection task={tasks[3]}>
            <ul className="guide-tools">
              {studyTools.map(({ event, label, icon: Icon }) => (
                <li key={event}>
                  <button type="button" onClick={() => window.dispatchEvent(new Event(event))}>
                    <Icon size={18} aria-hidden="true" /> {label}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
            <p>Gunakan <strong>Pomodoro</strong> untuk sesi fokus dan jeda. Di <strong>AI Tutor</strong>, pilih penyedia dan masukkan API key milikmu. Periksa cuplikan materi sebelum mengirimnya ke penyedia dan tinjau usulan tindakan sebelum dijalankan.</p>
            <p>Masuk untuk mengirim pesan di <strong>Kelas Global</strong>. Untuk melaporkan kesalahan pada bacaan, buka formulir feedback dari pertemuan yang bersangkutan.</p>
          </TaskSection>

          <TaskSection task={tasks[4]}>
            <div className="guide-faq">
              <details>
                <summary>Fitur mana yang memerlukan akun?<ChevronDown size={17} aria-hidden="true" /></summary>
                <p>Kamu bisa mencari dan membaca materi tanpa akun. Jadwal belajar, sinkronisasi progres selesai, dan mengirim pesan di Kelas Global memerlukan akun.</p>
              </details>
              <details>
                <summary>Apa yang tersimpan di browser?<ChevronDown size={17} aria-hidden="true" /></summary>
                <p>Riwayat bacaan, draf latihan, tema, serta beberapa pengaturan alat tersimpan di browser yang kamu gunakan. Riwayat itu bisa hilang saat data situs dibersihkan.</p>
              </details>
              <details>
                <summary>Kenapa materi belum bisa dibuka?<ChevronDown size={17} aria-hidden="true" /></summary>
                <p>Kalau berstatus belum tersedia, materi belum diterbitkan. Jika bacaan yang tersedia mengalami kendala, gunakan formulir feedback dan sertakan nama mata kuliah serta nomor pertemuan.</p>
              </details>
            </div>
          </TaskSection>
        </div>
      </div>
    </div>
  );
}
