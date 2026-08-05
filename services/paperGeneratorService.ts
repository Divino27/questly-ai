import { supabase } from "../lib/supabase";

export interface GeneratePaperFilters {
  board: string;
  grade: number;
  subject: string;
  chapter?: string;
}

function shuffle<T>(array: T[]): T[] {
  return [...array].sort(() => Math.random() - 0.5);
}

function pickRandom<T>(array: T[], count: number): T[] {
  return shuffle(array).slice(0, count);
}

export async function generatePaper(
  filters: GeneratePaperFilters,
  blueprint: any
) {
  let query = supabase
    .from("questions")
    .select("*")
    .eq("board", filters.board)
    .eq("grade", filters.grade)
    .eq("subject", filters.subject);

  if (filters.chapter) {
    query = query.eq("chapter", filters.chapter);
  }

  const { data, error } = await query;

  if (error) throw error;

  const questions = data || [];

  const mcqs = questions.filter(
    (q) => q.question_type === "MCQ"
  );

  const shorts = questions.filter(
    (q) => q.question_type === "Short Answer"
  );

  const longs = questions.filter(
    (q) => q.question_type === "Long Answer"
  );

  const caseStudies = questions.filter(
    (q) => q.question_type === "Case Study"
  );

  const selected = [

    ...pickRandom(mcqs, blueprint.mcq_count),

    ...pickRandom(shorts, blueprint.short_count),

    ...pickRandom(longs, blueprint.long_count),

    ...pickRandom(
      caseStudies,
      blueprint.case_study_count
    ),

  ];

  const totalMarks = selected.reduce(
    (sum, q) => sum + q.marks,
    0
  );

  return {

    questions: selected,

    totalMarks,

  };
}