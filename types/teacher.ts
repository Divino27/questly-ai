export interface Teacher {
  id?: string;

  employee_id: string;
  full_name: string;
  email: string;
  phone: string;

  department: string;
  subject: string;

  qualification: string;
  experience: number;

  joining_date: string;

  status: "Active" | "Inactive";
}