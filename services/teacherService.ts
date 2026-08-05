import { supabase } from "../lib/supabase";
import { Teacher } from "../types/teacher";

const TABLE = "teachers";

export async function getTeachers() {
  const { data, error } = await supabase
    .from(TABLE)
    .select("*")
    .order("full_name");

  if (error) throw error;

  return data as Teacher[];
}

export async function createTeacher(teacher: Teacher) {
  const { error } = await supabase
    .from(TABLE)
    .insert([teacher]);

  if (error) throw error;
}

export async function updateTeacher(
  id: string,
  teacher: Teacher
) {
  const { error } = await supabase
    .from(TABLE)
    .update(teacher)
    .eq("id", id);

  if (error) throw error;
}

export async function deleteTeacher(id: string) {
  const { error } = await supabase
    .from(TABLE)
    .delete()
    .eq("id", id);

  if (error) throw error;
}