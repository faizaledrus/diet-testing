"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { analyzeFoodImage } from "@/lib/openai";
import type { AiFoodAnalysis, MealType } from "@/types";

export async function addMeal(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase.from("meals").insert({
    user_id: user.id,
    meal_type: formData.get("meal_type") as MealType,
    description: formData.get("description") as string,
    calories: parseInt(formData.get("calories") as string),
    protein: parseFloat(formData.get("protein") as string),
    carbs: parseFloat(formData.get("carbs") as string),
    fat: parseFloat(formData.get("fat") as string),
    image_url: (formData.get("image_url") as string) || null,
    ai_response: formData.get("ai_response") ? JSON.parse(formData.get("ai_response") as string) : null,
  });

  if (error) return { error: error.message };
  revalidatePath("/meals");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function deleteMeal(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("meals").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/meals");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function scanMealImage(imageUrl: string): Promise<{ data?: AiFoodAnalysis; error?: string }> {
  try {
    const analysis = await analyzeFoodImage(imageUrl);
    return { data: analysis };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Failed to analyze image" };
  }
}
