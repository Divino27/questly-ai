export interface Blueprint {
  id?: number;

  name: string;

  board: string;

  grade: number;

  subject: string;

  chapter: string;

  total_marks: number;

  // Question Distribution

  mcq_count: number;

  short_count: number;

  long_count: number;

  case_study_count: number;

  // Difficulty %

  easy_percent: number;

  medium_percent: number;

  hard_percent: number;

  // Bloom's Taxonomy %

  remember_percent: number;

  understand_percent: number;

  apply_percent: number;

  analyze_percent: number;

  evaluate_percent: number;

  create_percent: number;

  created_at?: string;
}