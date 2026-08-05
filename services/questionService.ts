import { supabase } from "../lib/supabase";
import { Question } from "../types/question";

// Get all questions
export async function getQuestions() {
  const { data, error } = await supabase
    .from("questions")
    .select("*")
    .order("id", { ascending: false });

  if (error) throw error;

  return data;
}

// Get one question
export async function getQuestion(id: number) {
  const { data, error } = await supabase
    .from("questions")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;

  return data;
}

// Create question
export async function createQuestion(question: Question) {
  const { data, error } = await supabase
    .from("questions")
    .insert([question])
    .select();

  if (error) throw error;

  return data;
}

// Update question
export async function updateQuestion(
  id: number,
  question: Partial<Question>
) {
  const { data, error } = await supabase
    .from("questions")
    .update(question)
    .eq("id", id)
    .select();

  if (error) throw error;

  return data;
}

// Delete question
export async function deleteQuestion(id: number) {
  const { error } = await supabase
    .from("questions")
    .delete()
    .eq("id", id);

  if (error) throw error;
}