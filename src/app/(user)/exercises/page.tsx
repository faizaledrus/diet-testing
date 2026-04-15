import { createClient } from "@/lib/supabase/server";
import { ExerciseForm } from "@/components/exercises/exercise-form";
import { ExerciseList } from "@/components/exercises/exercise-list";
import type { Exercise } from "@/types";

export default async function ExercisesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data } = await supabase
    .from("exercises")
    .select("*")
    .eq("user_id", user!.id)
    .order("logged_at", { ascending: false })
    .limit(50);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Olahraga</h1>
      <ExerciseForm />
      <ExerciseList exercises={(data ?? []) as Exercise[]} />
    </div>
  );
}
