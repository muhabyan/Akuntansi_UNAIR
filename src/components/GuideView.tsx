import { ArrowRight, ArrowUpRight, ChevronDown, BookOpen, CalendarDays, ListChecks, Wrench, UserCircle } from 'lucide-react';
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { studyTools } from './StudyUtilityDock';
import '../styles/study-guide.css';
import '../styles/guide-edition.css';

const tasks = [
  { id: 'guide-read', title: 'Temukan dan baca materi', label: 'Baca materi', icon: BookOpen },
  { id: 'guide-practice', title: 'Latihan dan persiapan ujian', label: 'Latihan & ujian', icon: ListChecks },
  { id: 'guide-schedule', title: 'Atur jadwal belajar', label: 'Jadwal belajar', icon: CalendarDays },
  { id: 'guide-tools', title: 'Gunakan alat belajar', label: 'Alat belajar', icon: Wrench },
  { id: 'guide-account', title: 'Akun dan penyimpanan', label: 'Akun & penyimpanan', icon: UserCircle },
] as const;

type Task = typeof tasks[number];

const practiceSteps = ['Baca', 'Ingat', 'Uji'] as const;

/** A tiny, self-contained example. Nothing is posted to the student's progress. */
function PracticePreview() {
  const stageButtons = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [answer, setAnswer] = useState<null | 'cash' | 'income'>(null);
  const advance = (stage: number) => {
    setStep(stage);
    stageButtons.current?.querySelectorAll('button')[stage]?.focus({ preventScroll: true });
  };
  const tryAgain = () => {
    setAnswer(null);
    setFlipped(false);
    advance(0);
  };
  return <section className="guide-lesson" aria-labelledby="guide-lesson-title">
    <div className="guide-lesson-head">
      <h2 id="guide-lesson-title">Coba satu transaksi</h2>
      <div role="group" ref={stageButtons} aria-label="Tahap contoh belajar">
        {practiceSteps.map((label, index) => (
          <button key={label} type="button" aria-pressed={step === index} onClick={() => setStep(index)}>{label}</button>
        ))}
      </div>
    </div>
    <div className="guide-lesson-work" key={step}>
      {step === 0 && <>
        <svg className="guide-bill" viewBox="0 0 146 154" aria-hidden="true">
          <g transform="rotate(-8 73 77)">
            <path d="M19 25H121V142H19Z" fill="currentColor" opacity=".17"/>
            <path d="M14 16H116V136L109 131L102 136L95 131L88 136L81 131L74 136L67 131L60 136L53 131L46 136L39 131L32 136L25 131L14 136Z" fill="var(--demo-stock)" stroke="currentColor"/>
            <path d="M25 32H69M25 61H89M25 67H81M25 99H105M25 79H61M75 79H96" stroke="currentColor" strokeWidth="1.4"/>
            <path d="M25 48H105" stroke="currentColor" strokeDasharray="3 2"/>
            <text x="25" y="118" fill="currentColor" fontFamily="Georgia,serif" fontSize="17">Rp500.000</text>
            <path d="M83 26V14Q83 4 88 4Q93 4 93 14V37Q93 44 89 44Q85 44 85 37V23" fill="none" stroke="currentColor" strokeWidth="2"/>
          </g>
          <g transform="rotate(12 105 82)" fill="var(--demo-stamp)">
            <circle cx="103" cy="78" r="24" fill="var(--demo-stock)" stroke="currentColor"/>
            <circle cx="103" cy="78" r="20" fill="none" stroke="currentColor" strokeDasharray="2 2"/>
            <text x="103" y="81" fontSize="9" fontWeight="700" textAnchor="middle">JASA</text>
          </g>
        </svg>
        <div>
          <p>Hari ini kamu selesai mendesain poster senilai Rp500.000. Klien baru membayar minggu depan.</p>
          <p>Kamu sudah berhak menagih. Dalam akuntansi akrual, catat pendapatan jasa dan piutang hari ini.</p>
          <button type="button" className="guide-next" onClick={() => advance(1)}>Coba flashcard <ArrowRight size={16} aria-hidden="true" /></button>
        </div>
      </>}
      {step === 1 && <div>
        <button type="button" className="guide-flip" aria-pressed={flipped} onClick={() => setFlipped(value => !value)}>
          <span key={String(flipped)}>{flipped ? 'Piutang usaha. Klien masih harus membayar Rp500.000.' : 'Sebelum dibayar, hak untuk menagih masuk ke akun apa?'}</span>
          <small>{flipped ? 'Kembali ke pertanyaan' : 'Balik kartu untuk melihat jawaban'}</small>
        </button>
        <button type="button" className="guide-next" onClick={() => advance(2)}>Uji pemahaman <ArrowRight size={16} aria-hidden="true" /></button>
      </div>}
      {step === 2 && <div>
        <p id="guide-question">Seminggu kemudian klien melunasi tagihannya. Apa yang terjadi saat itu?</p>
        <div className="guide-answers" data-answer={answer} role="group" aria-labelledby="guide-question">
          <button type="button" aria-pressed={answer === 'income'} onClick={() => setAnswer('income')}>Pendapatan bertambah</button>
          <button type="button" aria-pressed={answer === 'cash'} onClick={() => setAnswer('cash')}>Kas naik, piutang turun</button>
        </div>
        <p role="status">{answer === 'income' ? 'Coba lagi. Pendapatan sudah dicatat saat poster selesai. Mencatatnya lagi akan menghitung jasa yang sama dua kali.' : answer === 'cash' ? 'Tepat. Debit Kas Rp500.000 dan kredit Piutang Usaha Rp500.000. Nilai total aset tetap.' : ''}</p>
        {answer && <button type="button" className="guide-next" onClick={tryAgain}>Ulangi contoh <ArrowRight size={16} aria-hidden="true" /></button>}
      </div>}
    </div>
  </section>;
}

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
  const [current, setCurrent] = useState<string>(tasks[0].id);
  useEffect(() => {
    const elements = tasks.map(task => document.getElementById(task.id));
    const linked = elements.find(el => el && '#' + el.id === window.location.hash);
    linked?.scrollIntoView({ block: 'start', behavior: 'instant' });
    let frame = 0;
    function checkPosition() {
      frame = 0;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3;
      const reached = elements.filter(el => el && el.getBoundingClientRect().top < window.innerHeight * .32);
      setCurrent(atEnd ? tasks[tasks.length - 1].id : reached[reached.length - 1]?.id ?? tasks[0].id);
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(checkPosition); }
    checkPosition();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);
  const jumpToTask = (task: Task) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const section = document.getElementById(task.id);
    if (!section) return;
    window.history.replaceState(window.history.state, '', `#${task.id}`);
    section.focus({ preventScroll: true });
    section.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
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
        <div className="guide-cover">
          <div>
            <h1>Panduan <em>belajar</em></h1>
            <p>Pelajari satu transaksi, balik kartu untuk mengingat konsepnya, lalu coba jawab satu soal.</p>
            <a className="guide-primary" href="/#course-catalog" onClick={openHomeSection('course-catalog')}>
              Buka katalog <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
          <PracticePreview />
        </div>
      </header>

      <div className="guide-directory">
        <nav className="guide-index" aria-label="Isi panduan">
          <ul>
            {tasks.map(task => {
              const Icon = task.icon;
              return <li key={task.id}>
                <a href={`#${task.id}`} aria-current={current === task.id ? 'location' : undefined} onClick={jumpToTask(task)}>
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
              {studyTools.map(({ event, label, icon: Icon, description }) => (
                <li key={event}>
                  <button type="button" onClick={() => window.dispatchEvent(new Event(event))}>
                    <Icon size={18} aria-hidden="true" /> <span>{label}<small>{description}</small></span>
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
