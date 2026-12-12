import { usesSemesterThreePractice } from '../../lib/semesterThreePractice';

// Compact lesson and exam selectors for courses with meeting-level questions.
// Keep this separate from the reader's semester-specific content flags.
const additionalDecks = new Set(['MNU108', 'MNK102', 'MNU307', 'AKA201', 'AKK203', 'AKK106']);

export function offersMeetingPractice(code: string) {
  return usesSemesterThreePractice(code) || additionalDecks.has(code);
}
