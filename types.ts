
export interface Flashcard {
  id: number;
  question: string;
  answer: string;
  category: string;
}

export interface Question {
  id: number;
  statement: string;
  options: {
    label: string;
    text: string;
  }[];
  correctOption: string;
  explanation: string;
}

export interface GlossaryItem {
  term: string;
  definition: string;
}

export type TabType = 'guide' | 'flashcards' | 'quiz' | 'glossary';
