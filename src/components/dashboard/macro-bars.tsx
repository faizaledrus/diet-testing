import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Goal } from "@/types";

interface MacroBarsProps {
  protein: number;
  carbs: number;
  fat: number;
  goal: Goal | null;
}

export function MacroBars({ protein, carbs, fat, goal }: MacroBarsProps) {
  const targets = {
    protein: goal?.daily_protein_target ?? 50,
    carbs: goal?.daily_carbs_target ?? 250,
    fat: goal?.daily_fat_target ?? 65,
  };

  const items = [
    { label: "Protein", current: protein, target: targets.protein, color: "bg-accent-red" },
    { label: "Karbo", current: carbs, target: targets.carbs, color: "bg-primary" },
    { label: "Lemak", current: fat, target: targets.fat, color: "bg-accent-teal" },
  ];

  return (
    <Card>
      <CardHeader><CardTitle>🥗 Macro Hari Ini</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        {items.map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-sm mb-1">
              <span>{item.label}</span>
              <span className="font-semibold">{Math.round(item.current)}/{item.target}g</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div className={`h-full rounded-full ${item.color}`} style={{ width: `${Math.min((item.current / item.target) * 100, 100)}%` }} />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
