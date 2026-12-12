// Source files, bookmarks in the journal and progress keys use the original RPS week.
// New public URLs and study labels always use the 14 teaching sessions.
const weekBased = new Set(['MNU108','MNU307','PJK301','MNK102','AKA201','AKK202']);
export function teachingNumber(code: string, source: number) {
  return weekBased.has(code) && source >= 9 && source <= 15 ? source - 1 : source;
}
export function sourceNumber(code: string, ordinal: number) {
  if (weekBased.has(code) && ordinal >= 8 && ordinal <= 14) return ordinal + 1;
  return ordinal;
}
export function meetingText(code: string, text: string) {
  if (!weekBased.has(code)) return text;
  // Only explicit meeting labels. Never renumber chapters, dates, standards, IDs or numeric examples.
  return text.replace(/\b(TM|pertemuan)(\s*)(0?9|1[0-5]|[1-7])\b(?:(\s*[-–—]\s*)(0?9|1[0-5])\b)?/gi,
    (_, prefix, gap, first, sep, last) =>
      prefix + gap + teachingNumber(code, Number(first)) + (sep ? sep + teachingNumber(code, Number(last)) : ''));
}
const opaque = new Set(['id','key','url','href','src','svg','html','ref','source','formula','latex','code','anchor','sourceRef']);
export function studentCopy<T>(code: string, value: T): T {
  if (!weekBased.has(code)) return value;
  function translate(item: unknown): unknown {
    if (typeof item === 'string') return meetingText(code, item);
    if (!item || typeof item !== 'object') return item;
    if (Array.isArray(item)) return item.map(translate);
    return Object.fromEntries(Object.entries(item).map(([key, prop]) => [key, opaque.has(key) ? prop : translate(prop)]));
  }
  return translate(value) as T;
}
