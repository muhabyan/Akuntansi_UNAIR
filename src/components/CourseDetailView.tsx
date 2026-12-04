import { lazy, Suspense, useEffect, useState } from 'react';
import {
  BookMarked, ExternalLink, FileQuestion,
  Layers, Lightbulb, LayoutDashboard, Target,
} from 'lucide-react';
import CourseOverviewCover from './course/CourseOverviewCover';
import CourseTabs from './course/CourseTabs';
import { getArsipFiles } from '../data/arsipRegistry';
import { materialKey, useStudyProgress } from '../hooks/useStudyProgress';
import type { Course, CourseTabId } from '../types';
import MateriList from './MateriList';

const QuizView = lazy(() => import('./QuizView'));
const FlashcardTab = lazy(() => import('./FlashcardTab'));
const BankSoalTab = lazy(() => import('./BankSoalTab'));
const ArsipViewerTab = lazy(() => import('./ArsipViewerTab'));

function TabLoader() {
  return (
    <div className="flex items-center justify-center py-20 text-gray-400">
      <div className="h-7 w-7 animate-spin rounded-full border-2 border-gray-300 border-t-blue-500 dark:border-gray-600" />
    </div>
  );
}

interface CourseDetailViewProps {
  course: Course;
  onBack: () => void;
  activeTab: CourseTabId;
  setActiveTab: (tab: CourseTabId) => void;
  onOpenReading: (tm: number) => void;
  activeQuizSetId?: string | null;
}

const TABS: { id: CourseTabId; label: string; icon: React.ReactNode }[] = [
  { id: 'tm1-7', label: 'TM 1–7', icon: <Layers size={16} /> },
  { id: 'tm8-14', label: 'TM 8–14', icon: <Layers size={16} /> },
  { id: 'flashcard', label: 'Flashcard', icon: <Lightbulb size={16} /> },
  { id: 'bank-soal', label: 'Bank Soal', icon: <FileQuestion size={16} /> },
  { id: 'quiz', label: 'Kuis / Ujian', icon: <Target size={16} /> },
  { id: 'referensi', label: 'Referensi', icon: <BookMarked size={16} /> },
];

export default function CourseDetailView({ course, onBack, activeTab, setActiveTab, onOpenReading, activeQuizSetId }: CourseDetailViewProps) {
  const [localQuizSetId, setLocalQuizSetId] = useState<string | undefined>(activeQuizSetId || undefined);
  const { countDone } = useStudyProgress();

  useEffect(() => {
    if (activeQuizSetId) setLocalQuizSetId(activeQuizSetId);
  }, [activeQuizSetId]);

  const arsipFiles = getArsipFiles(course.code);
  const visibleTabs = [...TABS];
  if (arsipFiles.length > 0) visibleTabs.push({ id: 'arsip', label: 'Arsip UAS', icon: <ExternalLink size={16} /> });

  const allMaterials = [...(course.materiTM1_7 ?? []), ...(course.materiTM8_14 ?? [])];
  const completedCount = countDone(allMaterials.map((material) => materialKey(course.code, material.tm)));
  // Mata kuliah yang materinya belum terbit: tampilkan satu keadaan kosong yang jujur, bukan kartu TM bayangan.
  if (allMaterials.length === 0) {
    return (
      <div className="course-index course-index-empty">
        <CourseOverviewCover course={course} onBack={onBack} completedCount={0} totalCount={0} />
        <section className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 px-6 py-16 text-center dark:border-gray-700">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gray-100 text-gray-400 dark:bg-gray-800"><LayoutDashboard size={28} /></div>
          <h2 className="text-lg font-bold text-gray-700 dark:text-gray-200">Materi sedang disiapkan</h2>
          <p className="mt-2 max-w-md text-sm text-gray-500 dark:text-gray-400">Materi, flashcard, kuis, dan bank soal {course.name} akan dibuka setelah selesai disusun dan diperiksa.</p>
        </section>
      </div>
    );
  }

  return (
    <div className="course-index">
      <CourseOverviewCover course={course} onBack={onBack} completedCount={completedCount} totalCount={allMaterials.length} />
      <CourseTabs tabs={visibleTabs} learningIds={['tm1-7', 'tm8-14']} activeTab={activeTab} onTabChange={setActiveTab} />
      <section className="course-index-content">
        {activeTab === 'flashcard' ? (
          <Suspense fallback={<TabLoader />}><FlashcardTab course={course} /></Suspense>
        ) : activeTab === 'tm1-7' || activeTab === 'tm8-14' ? (
          <MateriList course={course} range={activeTab} onOpenReading={onOpenReading} />
        ) : activeTab === 'quiz' ? (
          <Suspense fallback={<TabLoader />}><QuizView course={course} mode="exam" selectedSetId={localQuizSetId} onSelectedSetIdChange={setLocalQuizSetId} /></Suspense>
        ) : activeTab === 'bank-soal' ? (
          <Suspense fallback={<TabLoader />}><BankSoalTab course={course} /></Suspense>
        ) : activeTab === 'arsip' && arsipFiles.length > 0 ? (
          <Suspense fallback={<TabLoader />}><ArsipViewerTab files={arsipFiles} /></Suspense>
        ) : activeTab === 'referensi' && course.references && course.references.length > 0 ? (
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white"><BookMarked className="text-blue-500" size={20} /> Sumber & Referensi</h2>
            <p className="mb-5 mt-2 text-sm text-gray-500 dark:text-gray-400">Buku teks dan rujukan resmi sesuai RPS/silabus mata kuliah ini.</p>
            <ol className="overflow-hidden rounded-xl border border-gray-200 bg-white/75 dark:border-gray-700 dark:bg-gray-800/60">
              {course.references.map((ref, index) => (
                <li key={index} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 border-b border-gray-200 px-4 py-3.5 last:border-b-0 dark:border-gray-700">
                  <span className="font-bold tabular-nums text-blue-600 dark:text-blue-400">{String(index + 1).padStart(2, '0')}</span>
                  <p className="text-sm leading-relaxed text-gray-700 dark:text-gray-300">{ref}</p>
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gray-100 text-gray-400 dark:bg-gray-800"><LayoutDashboard size={28} /></div>
            <h3 className="text-lg font-bold text-gray-700 dark:text-gray-200">Segera Hadir</h3>
            <p className="mt-2 max-w-md text-sm text-gray-500 dark:text-gray-400">Konten untuk bagian <span className="font-semibold text-blue-600 dark:text-blue-400">{visibleTabs.find((tab) => tab.id === activeTab)?.label}</span> sedang dalam tahap penyusunan.</p>
          </div>
        )}
      </section>
    </div>
  );
}
