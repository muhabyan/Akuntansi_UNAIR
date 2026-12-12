import { useId, type ReactNode } from 'react';
import { CourseToolsButton } from '../StudyUtilityDock';

export type TabType = 'pra_uts' | 'pra_uas' | 'quiz' | 'flashcards' | 'bank_soal' | 'referensi' | 'arsip';

interface CourseTabsProps<Id extends string> {
  tabs: { id: Id; label: string; icon: ReactNode; count?: number }[];
  learningIds: readonly Id[];
  activeTab: Id;
  onTabChange: (id: Id) => void;
  searchQuery?: string;
}

export default function CourseTabs<Id extends string>({ tabs, learningIds, activeTab, onTabChange, searchQuery }: CourseTabsProps<Id>) {
  const selector = useId();
  const phaseName = (id: Id) => id === 'pra_uts' ? 'UTS' : id === 'pra_uas' ? 'UAS' : '';
  const groups = [
    { title: 'Materi pertemuan', tabs: tabs.filter(tab => learningIds.includes(tab.id)) },
    { title: 'Latihan dan sumber', tabs: tabs.filter(tab => !learningIds.includes(tab.id)) },
  ];
  return (
    <nav className="course-section-nav" aria-label="Navigasi ruang belajar">
      <label className="course-section-picker" htmlFor={selector}>
        <span>Bagian mata kuliah</span>
        <select id={selector} value={searchQuery ? '' : activeTab} onChange={event => {
          const selected = tabs.find(tab => tab.id === event.target.value);
          if (selected) onTabChange(selected.id);
        }}>
          {searchQuery && <option value="" disabled>Hasil pencarian</option>}
          {groups.map(group => group.tabs.length > 0 && <optgroup key={group.title} label={group.title}>
            {group.tabs.map(tab => <option key={tab.id} value={tab.id}>{phaseName(tab.id) && `${phaseName(tab.id)} · `}{tab.label}</option>)}
          </optgroup>)}
        </select>
      </label>
      <CourseToolsButton />
      <div className="course-section-links">
        {groups.map(group => group.tabs.length > 0 && <div key={group.title}>
          <p>{group.title}</p>
          {group.tabs.map(tab => <button key={tab.id} type="button" onClick={() => onTabChange(tab.id)}
            aria-current={!searchQuery && activeTab === tab.id ? 'page' : undefined}>
            {tab.icon}<span>{tab.label}</span>{phaseName(tab.id) && <small className="folio-phase">{phaseName(tab.id)}</small>}
          </button>)}
        </div>)}
      </div>
    </nav>
  );
}

