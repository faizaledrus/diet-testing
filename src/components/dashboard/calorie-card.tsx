import { Card, CardContent } from "@/components/ui/card";
import type { Goal } from "@/types";

export function CalorieCard({ totalCalories, goal }: { totalCalories: number; goal: Goal | null }) {
  const target = goal?.daily_calorie_target ?? 2000;
  const pct = Math.min((totalCalories / target) * 100, 100);

  return (
    <Card className="border-2 border-primary">
      <CardContent className="pt-6 text-center">
        <p className="text-sm text-muted-foreground">Kalori Hari Ini</p>
        <p className="text-4xl font-bold">{totalCalories.toLocaleString()}</p>
        <p className="text-sm text-muted-foreground">/ {target.toLocaleString()} kcal</p>
        <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full" style={{ width: `${pct}%` }} />
        </div>
      </CardContent>
    </Card>
  );
}
