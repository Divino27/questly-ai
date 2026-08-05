import { supabase } from "../lib/supabase";
import { Assessment } from "../types/assessment";

// Get all assessments
export async function getAssessments(): Promise<Assessment[]> {
  const { data, error } = await supabase
    .from("assessments")
    .select("*")
    .order("id", { ascending: false });

  if (error) throw error;

  return (data as Assessment[]) ?? [];
}

// Get one assessment
export async function getAssessment(
  id: string
): Promise<Assessment | null> {
  const { data, error } = await supabase
    .from("assessments")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;

  return data as Assessment;
}

// Create assessment
export async function createAssessment(
  assessment: Assessment
): Promise<Assessment> {
  const { data, error } = await supabase
    .from("assessments")
    .insert([assessment])
    .select()
    .single();

  if (error) throw error;

  return data as Assessment;
}

// Update assessment
export async function updateAssessment(
  id: string,
  assessment: Partial<Assessment>
): Promise<Assessment> {
  const { data, error } = await supabase
    .from("assessments")
    .update(assessment)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data as Assessment;
}

// Delete assessment
export async function deleteAssessment(
  id: string
): Promise<void> {
  const { error } = await supabase
    .from("assessments")
    .delete()
    .eq("id", id);

  if (error) throw error;
}