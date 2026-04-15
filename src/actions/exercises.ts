"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function addExercise(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase.from("exercises").insert({
    user_id: user.id,
    activity_name: formData.get("activity_name") as string,
    duration_minutes: parseInt(formData.get("duration_minutes") as string),
    calories_burned: parseInt(formData.get("calories_burned") as string),
  });

  if (error) return { error: error.message };
  revalidatePath("/exercises");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function deleteExercise(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("exercises").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/exercises");
  revalidatePath("/dashboard");
  return { success: true };
}
