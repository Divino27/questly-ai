export interface Assessment {
  id?: string;

  assessment_name: string;

  board: "CBSE" | "ICSE" | "NIOS";

  grade: number;

  subject: string;

  chapter: string;

  assessment_type:
    | "Worksheet"
    | "Class Test"
    | "Unit Test"
    | "Mid Term"
    | "Final Exam";

  total_marks: number;

  duration: number;

  exam_date: string;

  instructions: string;

  status: "Draft" | "Published";
}