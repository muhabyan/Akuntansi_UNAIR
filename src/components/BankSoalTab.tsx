import { studentCopy } from '../lib/meetingNumber';
// Wrapper lazy: bank soal esai/kasus. AKBI dan AKM I memakai paket praktik UTS/UAS terpisah.
import EssayBank from './EssayBank';
import { useState } from 'react';
import { getBankSoal, getBankSoalSets } from '../data/banksoal/nonPte';
import { hasQuiz } from '../data/quizzes';
import QuizView from './QuizView';
import type { Course } from '../types';
import { offersMeetingPractice } from './course/practiceEdition';
import '../styles/semester-three-practice.css';

export default function BankSoalTab({ course, initialPhase }: { course: Course; initialPhase?: 'uts' | 'uas' }) {
  const [phase, setPhase] = useState(initialPhase ?? 'all');
  const [practiceKind, setPracticeKind] = useState<'cases' | 'choice'>('cases');
  if (course.code === 'AKM201' || course.code === 'AKK201' || course.code === 'PJK201') {
    const sets = getBankSoalSets(course.code);
    const total = sets.reduce((sum, set) => sum + set.items.length, 0);

    if (total === 0) {
      return <div className="text-center py-16 text-slate-500 animate-fade-in-up">Bank soal praktik belum tersedia.</div>;
    }

    return (
      <div className="space-y-12">
        <div className="rounded-lg border border-line border-l-[3px] border-l-accent bg-surface p-4 text-sm leading-7 text-secondary">
          <p className="font-bold text-ink">{course.code === 'AKM201' ? 'Bank Soal AKBI khusus esai praktik.' : course.code === 'AKK201' ? 'Bank Soal AKM I berbasis praktik financial accounting.' : 'Bank Soal Perpajakan I Pra-UAS.'}</p>
          <p>{course.code === 'PJK201' ? 'Paket bank soal disusun dari materi kompilasi TM 8-14. Simulator UAS terpisah mengadaptasi pola latihan kating, tetapi substansi, angka, dan kuncinya telah diselaraskan dengan materi serta regulasi aktif.' : 'Bagian ini dipisah menjadi UTS untuk TM 1-7 dan UAS untuk TM 8-14. Fokusnya laporan, jurnal, schedule, hitungan, dan kasus; latihan ringkas interaktif berada di tab Kuis Interaktif.'}</p>
        </div>
        {sets.map((set) => (
          <EssayBank key={set.id} title={set.label} items={set.items} />
        ))}
      </div>
    );
  }

  const bank = getBankSoal(course.code);
  const mcq = hasQuiz(course.code);
  const phases = getBankSoalSets(course.code).filter(set => (set.id === 'uts' || set.id === 'uas') && set.items.length);
  const selected = phases.find(set => set.id === phase);
  if (!mcq && bank.length === 0) {
    return <div className="text-center py-16 text-slate-500 animate-fade-in-up">Bank soal untuk mata kuliah ini belum tersedia.</div>;
  }
  if ((offersMeetingPractice(course.code) || course.code === 'MAS122' || course.code === 'MNU101') && mcq && bank.length > 0) {
    return (
      <div className="semester-practice semester-bank space-y-5">
        <div className="practice-toggle" role="group" aria-label="Jenis latihan">
          <button type="button" aria-pressed={practiceKind === 'cases'} onClick={() => setPracticeKind('cases')}>
            {course.code === 'MAS122' ? 'Hitungan dan kasus' : 'Esai dan kasus'}
          </button>
          <button type="button" aria-pressed={practiceKind === 'choice'} onClick={() => setPracticeKind('choice')}>Pilihan dan isian</button>
        </div>
        <div hidden={practiceKind !== 'cases'}>
          {phases.length > 1 && <label className="practice-field mb-4">
            <span>Paket kasus</span>
            <select value={selected?.id ?? 'all'} onChange={event => setPhase(event.target.value)}>
              <option value="all">Semua kasus ({bank.length})</option>
              {phases.map(set => <option key={set.id} value={set.id}>Pra-{set.id.toUpperCase()} ({set.items.length})</option>)}
            </select>
          </label>}
          <EssayBank key={selected?.id ?? 'all'} items={studentCopy(course.code,selected?.items ?? bank)} compact />
        </div>
        <div hidden={practiceKind !== 'choice'}><QuizView course={course} mode="practice" initialSetId={initialPhase} /></div>
      </div>
    );
  }
  return (
    <div className="space-y-12">
      {mcq && <QuizView course={course} mode="practice" />}
      {bank.length > 0 && <EssayBank items={bank} />}
    </div>
  );
}
