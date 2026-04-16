import { ExerciseForm } from "@/components/exercises/exercise-form";
import { ExerciseList } from "@/components/exercises/exercise-list";
import { demoExercises } from "@/lib/demo-data";

export default function ExercisesPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Olahraga</h1>
      <ExerciseForm />
      <ExerciseList exercises={demoExercises} />
    </div>
  );
}
