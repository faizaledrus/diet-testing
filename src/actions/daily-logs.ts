"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { Mood } from "@/types";

export async function upsertDailyLog(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const date = formData.get("date") as string;
  const notes = formData.get("notes") as string;
  const mood = (formData.get("mood") as Mood) || null;
  const waterMl = formData.get("water_ml") ? parseInt(formData.get("water_ml") as string) : null;

  const { error } = await supabase.from("daily_logs").upsert(
    { user_id: user.id, date, notes, mood, water_ml: waterMl },
    { onConflict: "user_id,date" }
  );

  if (error) return { error: error.message };
  revalidatePath("/daily-log");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function deleteDailyLog(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("daily_logs").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/daily-log");
  return { success: true };
}
