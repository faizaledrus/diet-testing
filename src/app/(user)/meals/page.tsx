import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MealList } from "@/components/meals/meal-list";
import { MealEditForm } from "@/components/meals/meal-edit-form";
import { demoMeals } from "@/lib/demo-data";

export default function MealsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Makanan</h1>
        <Link href="/meals/scan">
          <Button className="bg-primary text-dark hover:bg-primary-dark font-semibold">📷 Scan Makanan (AI)</Button>
        </Link>
      </div>
      <MealEditForm />
      <MealList meals={demoMeals} />
    </div>
  );
}
