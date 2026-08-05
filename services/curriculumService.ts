import { supabase } from "../lib/supabase";
import { Curriculum } from "../types/curriculum";

export async function getCurriculum(): Promise<Curriculum[]> {

    const { data, error } = await supabase
        .from("curriculum")
        .select("*")
        .order("grade")
        .order("subject")
        .order("chapter");

    if (error) throw error;

    return data ?? [];
}

export async function createCurriculum(
    curriculum: Curriculum
) {

    const { data, error } = await supabase
        .from("curriculum")
        .insert(curriculum)
        .select()
        .single();

    if (error) throw error;

    return data;
}

export async function updateCurriculum(
    id: string,
    curriculum: Partial<Curriculum>
) {

    const { data, error } = await supabase
        .from("curriculum")
        .update(curriculum)
        .eq("id", id)
        .select()
        .single();

    if (error) throw error;

    return data;
}

export async function deleteCurriculum(id: string) {

    const { error } = await supabase
        .from("curriculum")
        .delete()
        .eq("id", id);

    if (error) throw error;
}