const featuredCourses = new Set(['PJK301', 'SII306', 'AKK202']);

export function usesSemesterThreePractice(code: string) {
  return featuredCourses.has(code);
}
