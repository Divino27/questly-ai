export interface Assessment {
  id?: number;

  title: string;
  board: string;
  grade: number;
  subject: string;

  duration: number;
  instructions: string;

  total_marks: number;

  created_at?: string;
}