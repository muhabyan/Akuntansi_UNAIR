// src/data/pbri/pbriData.ts
// Rangkuman KOMPREHENSIF Pengauditan Berbasis Risiko I (AKA201)
// Sumber: Arens et al. (15th Canadian ed., 2021), IAASB ISA Handbook,
//         Standar Audit IAPI (SA 200, 210, 220, 230, 240, 250, 265,
//         300, 315, 320, 330, 450, 500, 505, 520, 700, 701, 705, 706),
//         Kode Etik IESBA/IAPI, COSO Internal Control (2013).
import type { Reading } from '../../types';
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
import { LEGACY_UAS } from './legacyPasca';
import { UAS_CORE } from './uasCore';
import { UAS_WORKSHOPS } from './uasWorkshops';
import { UAS_TOOLS } from './uasTools';
import { BENANG_MERAH_READING } from './prep/benangMerah';
import { PANDUAN_MENJAWAB_KASUS_READING } from './prep/panduanMenjawabKasus';
import { LATIHAN_SKENARIO_UTS_READING } from './prep/latihanSkenarioUts';
import { LATIHAN_PENYELESAIAN_MASALAH_READING } from './prep/latihanPenyelesaianMasalah';

export const AKA201_READINGS: Record<number, Reading> = {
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
};

// No 'uts' entry: the old TM8 "Simulasi UTS" card is hidden now that the Persiapan UTS pages replace it
// (TM8 itself stays in the TM 8–14 list until that half is rebuilt).
export const AKA201_REVIEW_READINGS: Record<string, Reading> = {
  uas: { ...UAS_CORE, blocks: [...UAS_CORE.blocks, ...UAS_WORKSHOPS, ...UAS_TOOLS, { kind: 'pendalaman', title: 'Arsip: review program audit sebelumnya', blocks: LEGACY_UAS.blocks }] },
  'prep:benang-merah': BENANG_MERAH_READING,
  'prep:panduan-menjawab-kasus': PANDUAN_MENJAWAB_KASUS_READING,
  'prep:latihan-skenario-uts': LATIHAN_SKENARIO_UTS_READING,
  'prep:latihan-penyelesaian-masalah': LATIHAN_PENYELESAIAN_MASALAH_READING,
};

// "Persiapan UTS" cards, in reading order: Benang Merah, Panduan Menjawab Kasus, Latihan Skenario UTS,
// Latihan Penyelesaian Masalah. The pages are layered readings (tm 91-94) kept in AKA201_REVIEW_READINGS.
export const AKA201_PREP: Array<{ key: `prep:${string}`; label: string }> = [
  { key: 'prep:benang-merah', label: 'Benang Merah' },
  { key: 'prep:panduan-menjawab-kasus', label: 'Panduan Menjawab Kasus' },
  { key: 'prep:latihan-skenario-uts', label: 'Latihan Skenario UTS' },
  { key: 'prep:latihan-penyelesaian-masalah', label: 'Latihan Penyelesaian Masalah' },
];
