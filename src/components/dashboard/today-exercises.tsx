import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Exercise } from "@/types";

export function TodayExercises({ exercises }: { exercises: Exercise[] }) {
  const totalBurned = exercises.reduce((sum, e) => sum + e.calories_burned, 0);

  return (
    <Card>
      <CardHeader><CardTitle>🏃 Aktivitas Hari Ini</CardTitle></CardHeader>
      <CardContent>
        {exercises.length === 0 ? (
          <p className="text-muted-foreground text-sm">Belum ada olahraga hari ini.</p>
        ) : (
          <>
            <div className="space-y-2">
              {exercises.map((ex) => (
                <div key={ex.id} className="flex justify-between text-sm">
                  <span>{ex.activity_name} <span className="text-muted-foreground">({ex.duration_minutes} min)</span></span>
                  <span className="text-orange-600">-{ex.calories_burned} kcal</span>
                </div>
              ))}
            </div>
            <div className="mt-3 p-2 bg-primary-light rounded-lg text-center text-sm border border-primary">
              Total terbakar: <strong>{totalBurned} kcal</strong>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
