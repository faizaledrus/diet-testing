"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function addBodyLog(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase.from("body_logs").insert({
    user_id: user.id,
    weight_kg: parseFloat(formData.get("weight_kg") as string),
    height_cm: parseFloat(formData.get("height_cm") as string),
  });

  if (error) return { error: error.message };
  revalidatePath("/body-log");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function deleteBodyLog(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("body_logs").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/body-log");
  revalidatePath("/dashboard");
  return { success: true };
}
