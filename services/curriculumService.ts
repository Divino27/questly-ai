import { supabase } from "../lib/supabase";
import { Curriculum } from "../types/curriculum";

const TABLE = "curriculum";

export async function getCurriculum() {
  const { data, error } = await supabase
    .from(TABLE)
    .select("*")
    .order("grade")
    .order("subject");

  if (error) throw error;

  return data as Curriculum[];
}

export async function createCurriculum(
  curriculum: Curriculum
) {
  const { error } = await supabase
    .from(TABLE)
    .insert([curriculum]);

  if (error) throw error;
}

export async function updateCurriculum(
  id: string,
  curriculum: Curriculum
) {
  const { error } = await supabase
    .from(TABLE)
    .update(curriculum)
    .eq("id", id);

  if (error) throw error;
}

export async function deleteCurriculum(
  id: string
) {
  const { error } = await supabase
    .from(TABLE)
    .delete()
    .eq("id", id);

  if (error) throw error;
}