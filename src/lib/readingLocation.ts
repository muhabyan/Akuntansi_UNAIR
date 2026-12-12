import { sourceNumber, teachingNumber } from './meetingNumber';
export function readingMeeting(search: string, code = ''): number | null {
  const value = new URLSearchParams(search).get('tm');
  if (!value || !/^[1-9]\d?$/.test(value)) return null;
  const meeting = Number(value);
  return meeting <= 40 ? sourceNumber(code, meeting) : null;
}

export function readingPath(courseCode: string, meeting: number) {
  return `/course/${encodeURIComponent(courseCode)}?tm=${teachingNumber(courseCode, meeting)}`;
}
