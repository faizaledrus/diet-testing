"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function updateProfile(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase
    .from("profiles")
    .update({ full_name: formData.get("full_name") as string })
    .eq("id", user.id);

  if (error) return { error: error.message };
  revalidatePath("/profile");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function upsertGoal(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  await supabase
    .from("goals")
    .update({ status: "abandoned" })
    .eq("user_id", user.id)
    .eq("status", "active");

  const { error } = await supabase.from("goals").insert({
    user_id: user.id,
    target_weight_kg: parseFloat(formData.get("target_weight_kg") as string),
    daily_calorie_target: parseInt(formData.get("daily_calorie_target") as string),
    daily_protein_target: parseInt(formData.get("daily_protein_target") as string),
    daily_carbs_target: parseInt(formData.get("daily_carbs_target") as string),
    daily_fat_target: parseInt(formData.get("daily_fat_target") as string),
    deadline: (formData.get("deadline") as string) || null,
  });

  if (error) return { error: error.message };
  revalidatePath("/profile");
  revalidatePath("/dashboard");
  return { success: true };
}
