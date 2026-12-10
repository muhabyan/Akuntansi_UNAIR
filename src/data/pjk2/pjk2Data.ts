// src/data/pjk2/pjk2Data.ts
// Rangkuman KOMPREHENSIF Perpajakan II (PJK301)
// Sumber: UU HPP No. 7/2021, UU PPh No. 36/2008, UU PPN No. 42/2009,
//         PP 58/2023 & PMK 168/2023 (TER PPh 21), PMK 66/2023 (Pajak Natura),
//         PMK 172/2023 (Transfer Pricing & ALP), PP 55/2022 (PPh Final UMKM),
//         PP 9/2022 (Jasa Konstruksi), PER-03/PJ/2022 (e-Faktur).
import type { Reading } from '../../types';
import { addWorkedExamples } from '../courses/workedExample';
import { pjk2WorkedExamples } from './pjk2WorkedExamples';
import { TM1_READING } from './modules/tm1';
import { TM2_READING } from './modules/tm2';
import { TM3_READING } from './modules/tm3';
import { TM4_READING } from './modules/tm4';
import { TM5_READING } from './modules/tm5';
import { TM6_READING } from './modules/tm6';
import { TM7_READING } from './modules/tm7';
import { TM8_READING } from './modules/tm8';
import { TM9_READING } from './modules/tm9';
import { TM10_READING } from './modules/tm10';
import { TM11_READING } from './modules/tm11';
import { TM12_READING } from './modules/tm12';
import { TM13_READING } from './modules/tm13';
import { TM14_READING } from './modules/tm14';
import { TM15_READING } from './modules/tm15';
import { PJK301_UAS_REVIEW } from './modules/reviewUas';

export const PJK301_READINGS = addWorkedExamples({
  1: TM1_READING,
  2: TM2_READING,
  3: TM3_READING,
  4: TM4_READING,
  5: TM5_READING,
  6: TM6_READING,
  7: TM7_READING,
  8: TM8_READING,
  9: TM9_READING,
  10: TM10_READING,
  11: TM11_READING,
  12: TM12_READING,
  13: TM13_READING,
  14: TM14_READING,
  15: TM15_READING,
}, pjk2WorkedExamples);

export const PJK301_REVIEW_READINGS: Record<string, Reading> = {
  uts: TM8_READING,
  uas: PJK301_UAS_REVIEW,
};
