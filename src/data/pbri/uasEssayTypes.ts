export interface UasEssay {
  id: string;
  category: 'concept' | 'calculation' | 'table' | 'case';
  topic: string;
  difficulty: string;
  standard: string;
  minutes: number;
  points: number;
  question: string;
  answer: string;
  keywords: string;
  alternative: string;
  mistake: string;
  rubric: string;
  parts?: { question: string; answer: string; points: number }[];
}
