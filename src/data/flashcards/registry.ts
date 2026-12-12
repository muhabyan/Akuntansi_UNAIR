import type { AdvancedStudyCard } from '../../types';
import { AKK106_FC } from './akk106';
import { AKK201_FC } from './akk201';
import { AKM201_FC } from './akm201';
import { MNU101_FC } from './mnu101';
import { AKA103_FC } from './aka103';
import { MAS122_FC } from './mas122';
import { PJK201_FC } from './pjk201';
import { SII306_FC } from './sii306';
import { EKT109_FLASHCARDS } from './ekt109';

// Semester 3
import { MNM101_FC } from './mnm101';
import { AKK202_FC } from './akk202';
import { AKM202_FC } from './akm202';
import { AKS201_FC } from './aks201';
import { PJK301_FC } from './pjk301';
import { MNK201_FC } from './mnk201';
import { AKA201_FC } from './aka201';
import { MNU307_FC } from './mnu307';

import { AGX101_FC } from './agx101';
import { NOP103_FC } from './nop103';
import { BAI101_FC } from './bai101';
import { NOP104_FC } from './nop104';
import { SIP107_FC } from './sip107';
import { PHP103_FC } from './php103';
import { MNM107_FC } from './mnm107';
import { MNM106_FC } from './mnm106';

const FLASHCARD_REGISTRY: Record<string, AdvancedStudyCard[]> = {
  AKK106: AKK106_FC,
  AGX101: AGX101_FC as AdvancedStudyCard[],
  NOP103: NOP103_FC as AdvancedStudyCard[],
  BAI101: BAI101_FC as AdvancedStudyCard[],
  NOP104: NOP104_FC as AdvancedStudyCard[],
  SIP107: SIP107_FC as AdvancedStudyCard[],
  PHP103: PHP103_FC as AdvancedStudyCard[],
  MNM107: MNM107_FC as AdvancedStudyCard[],
  MNM106: MNM106_FC as AdvancedStudyCard[],
  AKK201: AKK201_FC as AdvancedStudyCard[],
  AKM201: AKM201_FC as AdvancedStudyCard[],
  MNU101: MNU101_FC as AdvancedStudyCard[],
  AKA103: AKA103_FC as AdvancedStudyCard[],
  MAS122: MAS122_FC as AdvancedStudyCard[],
  PJK201: PJK201_FC as AdvancedStudyCard[],
  SII306: SII306_FC as AdvancedStudyCard[],
  EKT109: EKT109_FLASHCARDS as unknown as AdvancedStudyCard[],
  // Semester 3
  MNU108: MNM101_FC as AdvancedStudyCard[],
  MNM101: MNM101_FC as AdvancedStudyCard[],
  MNM201: MNM101_FC as AdvancedStudyCard[],
  AKK202: AKK202_FC as AdvancedStudyCard[],
  AKM301: AKM202_FC as AdvancedStudyCard[],
  AKM202: AKM202_FC as AdvancedStudyCard[],
  AKK203: AKS201_FC as AdvancedStudyCard[],
  AKS201: AKS201_FC as AdvancedStudyCard[],
  PJK301: PJK301_FC as AdvancedStudyCard[],
  MNK102: MNK201_FC as AdvancedStudyCard[],
  MNK201: MNK201_FC as AdvancedStudyCard[],
  AKA201: AKA201_FC as AdvancedStudyCard[],
  MNU307: MNU307_FC as AdvancedStudyCard[],
};

export function getFlashcards(code: string): AdvancedStudyCard[] {
  return FLASHCARD_REGISTRY[code] ?? [];
}
