"use client";

import { deleteExercise } from "@/actions/exercises";
import { Button } from "@/components/ui/button";
import type { Exercise } from "@/types";
import { format } from "date-fns";
import { id } from "date-fns/locale";

export function ExerciseList({ exercises }: { exercises: Exercise[] }) {
  if (exercises.length === 0) {
    return <p className="text-muted-foreground text-sm">Belum ada data olahraga.</p>;
  }

  return (
    <div className="space-y-3">
      {exercises.map((ex) => (
        <div key={ex.id} className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm">
          <div>
            <p className="font-semibold">{ex.activity_name}</p>
            <p className="text-sm text-muted-foreground">
              {ex.duration_minutes} menit · {format(new Date(ex.logged_at), "dd MMM, HH:mm", { locale: id })}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <p className="font-bold text-orange-600">-{ex.calories_burned} kcal</p>
            <Button variant="ghost" size="sm" className="text-red-500" onClick={() => deleteExercise(ex.id)}>Hapus</Button>
          </div>
        </div>
      ))}
    </div>
  );
}
