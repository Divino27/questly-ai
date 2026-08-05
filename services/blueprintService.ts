import { supabase } from "../lib/supabase";
import { Blueprint } from "../types/blueprint";

// Get all blueprints
export async function getBlueprints() {
  const { data, error } = await supabase
    .from("blueprints")
    .select("*")
    .order("id", { ascending: false });

  if (error) throw error;
  return data;
}

// Get single blueprint
export async function getBlueprint(id: number) {
  const { data, error } = await supabase
    .from("blueprints")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;
  return data;
}

// Create blueprint
export async function createBlueprint(blueprint: Blueprint) {
  const { data, error } = await supabase
    .from("blueprints")
    .insert([blueprint])
    .select();

  if (error) throw error;
  return data;
}

// Update blueprint
export async function updateBlueprint(
  id: number,
  blueprint: Partial<Blueprint>
) {
  const { data, error } = await supabase
    .from("blueprints")
    .update(blueprint)
    .eq("id", id)
    .select();

  if (error) throw error;
  return data;
}

// Delete blueprint
export async function deleteBlueprint(id: number) {
  const { error } = await supabase
    .from("blueprints")
    .delete()
    .eq("id", id);

  if (error) throw error;
}

// Duplicate blueprint
export async function duplicateBlueprint(id: number) {
  const bp = await getBlueprint(id);

  if (!bp) return;

  delete bp.id;
  bp.name = `${bp.name} (Copy)`;

  return createBlueprint(bp);
}