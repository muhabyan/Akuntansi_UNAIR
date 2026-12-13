import { ArrowRight, ArrowUpRight, ChevronDown, BookOpen, CalendarDays, ListChecks, Wrench, UserCircle } from 'lucide-react';
import { type MouseEvent, type ReactNode } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { studyTools } from './StudyUtilityDock';
import '../styles/study-guide.css';

const tasks = [
  { id: 'guide-read', title: 'Temukan dan baca materi', label: 'Baca materi', icon: BookOpen },
  { id: 'guide-practice', title: 'Latihan dan persiapan ujian', label: 'Latihan & ujian', icon: ListChecks },
  { id: 'guide-schedule', title: 'Atur jadwal belajar', label: 'Jadwal belajar', icon: CalendarDays },
  { id: 'guide-tools', title: 'Gunakan alat belajar', label: 'Alat belajar', icon: Wrench },
  { id: 'guide-account', title: 'Akun dan penyimpanan', label: 'Akun & penyimpanan', icon: UserCircle },
] as const;

type Task = typeof tasks[number];

function TaskSection({ task, children }: { task: Task; children: ReactNode }) {
  return (
    <section className="guide-task" id={task.id} tabIndex={-1} aria-labelledby={`${task.id}-title`}>
      <h2 id={`${task.id}-title`}>{task.title}</h2>
      {children}
    </section>
  );
}

export default function GuideView({ onHome }: { onHome: () => void }) {
  const { user, signIn } = useAuth();
  const jumpToTask = (task: Task) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const section = document.getElementById(task.id);
    if (!section) return;
    window.history.replaceState(window.history.state, '', `#${task.id}`);
    section.focus({ preventScroll: true });
    section.scrollIntoView({ block: 'start', behavior: 'instant' });
  };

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
        <div>
          <h1>Panduan belajar</h1>
          <p>Pilih mata kuliah, baca per pertemuan, lalu gunakan latihan untuk mengecek pemahaman.</p>
          <a className="guide-primary" href="/#course-catalog" onClick={openHomeSection('course-catalog')}>
            Buka katalog <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </header>

      <div className="guide-directory">
        <nav className="guide-index" aria-label="Isi panduan">
          <ul>
            {tasks.map(task => {
              const Icon = task.icon;
              return <li key={task.id}>
                <a href={`#${task.id}`} onClick={jumpToTask(task)}>
                  <Icon size={19} strokeWidth={1.7} aria-hidden="true" />{task.label}
                </a>
              </li>;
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
            <dl className="guide-practice-options">
              <div><dt>Flashcard</dt><dd>Ingat istilah atau rumus sebelum membalik kartu.</dd></div>
              <div><dt>Bank Soal</dt><dd>Kerjakan soal dari topik tertentu, lalu periksa pembahasannya.</dd></div>
              <div><dt>Kuis</dt><dd>Uji pemahaman dari beberapa topik sekaligus.</dd></div>
            </dl>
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
