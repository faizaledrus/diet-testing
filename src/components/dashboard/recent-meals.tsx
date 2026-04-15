import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Meal } from "@/types";

const mealTypeLabel: Record<string, string> = {
  breakfast: "Sarapan", lunch: "Siang", dinner: "Malam", snack: "Snack",
};

export function RecentMeals({ meals }: { meals: Meal[] }) {
  return (
    <Card>
      <CardHeader><CardTitle>🍽️ Makanan Terakhir</CardTitle></CardHeader>
      <CardContent>
        {meals.length === 0 ? (
          <p className="text-muted-foreground text-sm">Belum ada data.</p>
        ) : (
          <div className="space-y-3">
            {meals.map((meal) => (
              <div key={meal.id} className="flex items-center gap-3">
                {meal.image_url ? (
                  <img src={meal.image_url} alt="" className="w-10 h-10 rounded-lg object-cover" />
                ) : (
                  <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center">🍽️</div>
                )}
                <div className="flex-1">
                  <p className="text-sm font-medium">{meal.description}</p>
                  <p className="text-xs text-muted-foreground">{mealTypeLabel[meal.meal_type]}</p>
                </div>
                <p className="text-sm font-bold">{meal.calories} kcal</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
