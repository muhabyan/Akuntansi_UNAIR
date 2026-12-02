import type { Course } from '../../types';

const coursesWithDraftReadings = new Set([
  'AGX101', 'NOP103', 'BAI101', 'NOP104', 'SIP107', 'PHP103', 'MNM107', 'MNM106',
]);

export function courseHasDraftReadings(courseCode: string) {
  return coursesWithDraftReadings.has(courseCode);
}

export function publishedMeetingCount(course: Course) {
  if (courseHasDraftReadings(course.code)) return 0;
  return (course.materiTM1_7?.length ?? 0) + (course.materiTM8_14?.length ?? 0);
}
