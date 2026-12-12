import { studentCopy, teachingNumber } from '../lib/meetingNumber';
import { useMemo } from 'react';
import FlashcardContent from './FlashcardContent';
import AdvancedFlashcardTab from './AdvancedFlashcardTab';
import { getFlashcards } from '../data/flashcards/registry';
import type { Course } from '../types';

export default function FlashcardTab({ course, initialPhase }: { course: Course; initialPhase?: 'uts' | 'uas' }) {
  const cards = useMemo(() => studentCopy(course.code,getFlashcards(course.code)).map(card => ({ ...card, tm: teachingNumber(course.code,card.tm) })), [course.code]);
  if (cards.length === 0) return <FlashcardContent course={course} />;
  
  return <AdvancedFlashcardTab course={course} cards={cards} initialPhase={initialPhase} />;
}
