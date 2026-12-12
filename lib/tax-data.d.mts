export type TaxCourse = 'PJK201' | 'PJK301';
export type TaxSource = TaxCourse | 'djp';
export interface TaxItem {
  number: string;
  title: string;
  date: string;
  url: string;
}
export interface TaxResult {
  status: 'saved' | 'fresh';
  asOf: string;
  items: TaxItem[];
}
export interface TaxSnapshot {
  version: 1;
  checkedOn: string;
  sources: Record<TaxSource, TaxResult>;
}
export const TAX_SOURCES: Record<TaxSource, string>;
export const TAX_REFERENCES: Record<TaxCourse, string>;
export const baseline: TaxSnapshot;
export function jakartaDay(now?: Date): string;
export function validTaxSnapshot(value: unknown, today?: string): value is TaxSnapshot;
export function keepLatest(next: TaxSnapshot, previous: TaxSnapshot): TaxSnapshot;
