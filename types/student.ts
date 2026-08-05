export interface Student {
  id?: string;

  admission_no: string;

  full_name: string;

  board: string;

  grade: number;

  section: string;

  gender: string;

  dob: string;

  parent_name: string;

  parent_phone: string;

  email: string;

  status: "Active" | "Inactive";

  created_at?: string;
}