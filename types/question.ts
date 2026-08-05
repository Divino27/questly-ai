export interface Question {
  id?: number;

  board: string;
  grade: number;

  subject: string;
  chapter: string;
  topic: string;

  question_type: string;

  question: string;

  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;

  correct_answer: string;

  marks: number;

  difficulty: string;

  bloom_level: string;

  learning_outcome: string;

  solution: string;

  explanation: string;
}