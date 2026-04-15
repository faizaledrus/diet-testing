import { createClient } from "@/lib/supabase/server";
import { ProfileForm } from "@/components/profile/profile-form";
import { GoalForm } from "@/components/profile/goal-form";
import type { Profile, Goal } from "@/types";

export default async function ProfilePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user!.id)
    .single();

  const { data: goal } = await supabase
    .from("goals")
    .select("*")
    .eq("user_id", user!.id)
    .eq("status", "active")
    .single();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Profil & Target</h1>
      <ProfileForm profile={profile as Profile} />
      <GoalForm currentGoal={(goal as Goal) ?? null} />
    </div>
  );
}
