"use client";

import { deleteMeal } from "@/actions/meals";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Meal } from "@/types";
import { format } from "date-fns";
import { id } from "date-fns/locale";

const mealTypeLabel: Record<string, string> = {
  breakfast: "Sarapan",
  lunch: "Siang",
  dinner: "Malam",
  snack: "Snack",
};

export function MealList({ meals }: { meals: Meal[] }) {
  if (meals.length === 0) {
    return <p className="text-muted-foreground text-sm">Belum ada data makanan.</p>;
  }

  return (
    <div className="space-y-3">
      {meals.map((meal) => (
        <div key={meal.id} className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm">
          <div className="flex items-center gap-4">
            {meal.image_url ? (
              <img src={meal.image_url} alt={meal.description} className="w-12 h-12 rounded-lg object-cover" />
            ) : (
              <div className="w-12 h-12 rounded-lg bg-primary-light flex items-center justify-center text-lg">🍽️</div>
            )}
            <div>
              <p className="font-semibold">{meal.description}</p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Badge variant="outline">{mealTypeLabel[meal.meal_type]}</Badge>
                <span>{format(new Date(meal.logged_at), "dd MMM, HH:mm", { locale: id })}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-bold">{meal.calories} kcal</p>
              <p className="text-xs text-muted-foreground">P:{meal.protein}g · C:{meal.carbs}g · F:{meal.fat}g</p>
            </div>
            <Button variant="ghost" size="sm" className="text-red-500" onClick={() => deleteMeal(meal.id)}>Hapus</Button>
          </div>
        </div>
      ))}
    </div>
  );
}
