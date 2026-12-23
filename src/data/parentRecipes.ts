// Recipes shared by parents, saved in Supabase (table "recipes", see supabase/recipes.sql).
// Same structure as data/community.ts.
import { supabase } from "../lib/supabase";
import type { User } from "./auth";
import type { MealType, Recipe } from "./recipes";

export type NewRecipe = {
  title: string;
  description: string;
  fromAge: string;
  meal: MealType;
  minutes: number;
  servings: string;
  ingredients: string[];
  steps: string[];
  tips: string[];
  allergens: string[];
};

function toRecipe(row: any): Recipe {
  return {
    id: String(row.id),
    authorName: row.author_name,
    isMine: row.is_mine === true,
    title: row.title,
    description: row.description,
    fromAge: row.from_age,
    meal: row.meal,
    minutes: row.minutes,
    servings: row.servings,
    ingredients: row.ingredients,
    steps: row.steps,
    tips: row.tips,
    allergens: row.allergens,
    photo: row.image_url,
    photoAuthor: "",
    photoPage: "",
  };
}

function toRow(recipe: NewRecipe) {
  return {
    title: recipe.title,
    description: recipe.description,
    from_age: recipe.fromAge,
    meal: recipe.meal,
    minutes: recipe.minutes,
    servings: recipe.servings,
    ingredients: recipe.ingredients,
    steps: recipe.steps,
    tips: recipe.tips,
    allergens: recipe.allergens,
  };
}

async function uploadImage(file: File, userId: string): Promise<string> {
  const extension = file.name.split(".").pop();
  const path = userId + "/" + Date.now() + "." + extension;

  const { error } = await supabase.storage.from("recipe-images").upload(path, file);
  if (error) throw error;

  const { data } = supabase.storage.from("recipe-images").getPublicUrl(path);
  return data.publicUrl;
}

async function removeImage(imageUrl: string | null) {
  if (imageUrl === null || !imageUrl.includes("/recipe-images/")) {
    return;
  }
  const path = imageUrl.split("/recipe-images/")[1];
  await supabase.storage.from("recipe-images").remove([path]);
}

export async function getParentRecipes(): Promise<Recipe[]> {
  const { data, error } = await supabase.from("recipe_feed").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data.map(toRecipe);
}

export async function getParentRecipe(id: number): Promise<Recipe | null> {
  const { data, error } = await supabase.from("recipe_feed").select("*").eq("id", id).maybeSingle();
  if (error) throw error;
  if (data === null) {
    return null;
  }
  return toRecipe(data);
}

export async function addRecipe(recipe: NewRecipe, imageFile: File | null, user: User): Promise<string> {
  let imageUrl = null;
  if (imageFile !== null) {
    imageUrl = await uploadImage(imageFile, user.id);
  }

  const { data, error } = await supabase
    .from("recipes")
    .insert({ ...toRow(recipe), author_name: user.name, image_url: imageUrl })
    .select("id")
    .single();
  if (error) throw error;
  return String(data.id);
}

export async function updateRecipe(
  oldRecipe: Recipe,
  recipe: NewRecipe,
  imageUrl: string | null,
  imageFile: File | null,
  user: User
) {
  let newImageUrl = imageUrl;
  if (imageFile !== null) {
    newImageUrl = await uploadImage(imageFile, user.id);
  }

  const { error } = await supabase
    .from("recipes")
    .update({ ...toRow(recipe), image_url: newImageUrl })
    .eq("id", Number(oldRecipe.id));
  if (error) throw error;

  if (oldRecipe.photo !== newImageUrl) {
    await removeImage(oldRecipe.photo);
  }
}

export async function deleteRecipe(recipe: Recipe) {
  const { error } = await supabase.from("recipes").delete().eq("id", Number(recipe.id));
  if (error) throw error;
  await removeImage(recipe.photo);
}
