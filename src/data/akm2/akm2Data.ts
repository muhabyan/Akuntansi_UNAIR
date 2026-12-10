// =============================================================
// src/data/akm2/akm2Data.ts
// Rangkuman KOMPREHENSIF AKM II (AKK202) - FEB UNAIR
// Sumber: Kieso, Weygandt & Warfield, Intermediate Accounting IFRS 5th Ed (2024),
//         PSAK 16, 13, 26, 48, 19, 57, 71, 50, 56, 15, 65.
// =============================================================
import type { Reading } from '../../types';
import { addWorkedExamples } from '../courses/workedExample';
import { akm2WorkedExamples } from './akm2WorkedExamples';
import { TM1_READING } from './modules/tm1';
import { TM2_READING } from './modules/tm2';
import { TM3_READING } from './modules/tm3';
import { TM4_READING } from './modules/tm4';
import { TM5_READING } from './modules/tm5';
import { TM6_READING } from './modules/tm6';
import { TM7_READING } from './modules/tm7';
import { TM9_READING } from './modules/tm9';
import { TM10_READING } from './modules/tm10';
import { TM11_READING } from './modules/tm11';
import { TM12_READING } from './modules/tm12';
import { TM13_READING } from './modules/tm13';
import { TM14_READING } from './modules/tm14';
import { TM15_READING } from './modules/tm15';
import { AKK202_REVIEW_UTS_READING } from './akm2ReviewReadings';

export const AKK202_READINGS = addWorkedExamples({
  1: TM1_READING,
  2: TM2_READING,
  3: TM3_READING,
  4: TM4_READING,
  5: TM5_READING,
  6: TM6_READING,
  7: TM7_READING,
  // TM8 (review UTS lama, belum kanonik) sengaja tidak dimuat; modules/tm8.ts dipertahankan untuk ditulis ulang setelah UTS.
  9: TM9_READING,
  10: TM10_READING,
  11: TM11_READING,
  12: TM12_READING,
  13: TM13_READING,
  14: TM14_READING,
  15: TM15_READING,
}, akm2WorkedExamples);

// Review UTS berdiri sendiri (tm 0) agar tidak berbagi objek maupun progress key dengan TM08.
export const AKM2_REVIEW_READINGS: Record<string, Reading> = {
  uts: AKK202_REVIEW_UTS_READING,
};
