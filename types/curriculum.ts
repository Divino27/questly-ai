export interface Curriculum {
  id?: string;

  board: "CBSE" | "ICSE" | "NIOS";

  grade: number;

  subject: string;

  term: string;

  unit: string;

  chapter: string;

  topic: string;

  learning_outcome: string;

  bloom_level:
    | "Remember"
    | "Understand"
    | "Apply"
    | "Analyze"
    | "Evaluate"
    | "Create";

  difficulty:
    | "Easy"
    | "Medium"
    | "Hard";

  competency: string;

  hours: number;

  status: "Active" | "Inactive";

  created_at?: string;
}