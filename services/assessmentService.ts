import { supabase } from "../lib/supabase";
import { Assessment } from "../types/assessment";

// Get all assessments
export async function getAssessments() {
  const { data, error } = await supabase
    .from("assessments")
    .select("*")
    .order("id", { ascending: false });

  if (error) throw error;

  return data;
}

// Get one assessment
export async function getAssessment(id: number) {
  const { data, error } = await supabase
    .from("assessments")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;

  return data;
}

// Create assessment
export async function createAssessment(
  assessment: Assessment
) {
  const { data, error } = await supabase
    .from("assessments")
    .insert([assessment])
    .select();

  if (error) throw error;

  return data;
}

// Update assessment
export async function updateAssessment(
  id: number,
  assessment: Partial<Assessment>
) {
  const { data, error } = await supabase
    .from("assessments")
    .update(assessment)
    .eq("id", id)
    .select();

  if (error) throw error;

  return data;
}

// Delete assessment
export async function deleteAssessment(id: number) {
  const { error } = await supabase
    .from("assessments")
    .delete()
    .eq("id", id);

  if (error) throw error;
}