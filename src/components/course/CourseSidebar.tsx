import type { ReactNode } from 'react';
import type { Course } from '../../types';
import CourseTabs, { type TabType } from './CourseTabs';
import CourseOverviewCover from './CourseOverviewCover';

interface TabItem {
  id: TabType;
  label: string;
  icon: ReactNode;
  count?: number;
}

interface CourseSidebarProps {
  course: Course;
  onBack: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  completedCount: number;
  totalCount: number;
  tabs: TabItem[];
  activeTab: TabType;
  onTabChange: (id: TabType) => void;
}

export default function CourseSidebar({
  course,
  onBack,
  searchQuery,
  onSearchChange,
  completedCount,
  totalCount,
  tabs,
  activeTab,
  onTabChange,
}: CourseSidebarProps) {
  return <>
    <CourseOverviewCover course={course} onBack={onBack} completedCount={completedCount} totalCount={totalCount}
      search={{ query: searchQuery, change: onSearchChange }} />
    <CourseTabs tabs={tabs} learningIds={['pra_uts', 'pra_uas']} activeTab={activeTab} onTabChange={onTabChange} searchQuery={searchQuery} />
  </>;
}
