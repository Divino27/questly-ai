import { supabase } from "../lib/supabase";
import { Student } from "../types/student";

/* ---------------- GET ALL ---------------- */

export async function getStudents(): Promise<Student[]> {
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .order("full_name");

  if (error) throw error;

  return data ?? [];
}

/* ---------------- CREATE ---------------- */

export async function createStudent(student: Student) {
  const { data, error } = await supabase
    .from("students")
    .insert(student)
    .select()
    .single();

  if (error) throw error;

  return data;
}

/* ---------------- UPDATE ---------------- */

export async function updateStudent(
  id: string,
  student: Partial<Student>
) {
  const { data, error } = await supabase
    .from("students")
    .update(student)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
}

/* ---------------- DELETE ---------------- */

export async function deleteStudent(id: string) {
  const { error } = await supabase
    .from("students")
    .delete()
    .eq("id", id);

  if (error) throw error;
}

/* ---------------- SEARCH ---------------- */

export async function searchStudents(keyword: string) {
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .or(
      `full_name.ilike.%${keyword}%,admission_no.ilike.%${keyword}%,email.ilike.%${keyword}%`
    )
    .order("full_name");

  if (error) throw error;

  return data ?? [];
}