import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { MealList } from "@/components/meals/meal-list";
import { MealEditForm } from "@/components/meals/meal-edit-form";
import type { Meal } from "@/types";

export default async function MealsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data, error } = await supabase
    .from("meals")
    .select("*")
    .eq("user_id", user!.id)
    .order("logged_at", { ascending: false })
    .limit(50);

  console.log("[meals] user_id:", user!.id, "data count:", data?.length, "error:", error);

  return (
    <div className="space-y-6">
      {/* Debug info - hapus setelah fix */}
      <div className="bg-yellow-50 text-xs p-3 rounded-lg font-mono">
        <p>user_id: {user!.id}</p>
        <p>meals found: {data?.length ?? 0}</p>
        {error && <p className="text-red-600">error: {error.message}</p>}
      </div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Makanan</h1>
        <Link href="/meals/scan">
          <Button className="bg-primary text-dark hover:bg-primary-dark font-semibold">📷 Scan Makanan (AI)</Button>
        </Link>
      </div>
      <MealEditForm />
      <MealList meals={(data ?? []) as Meal[]} />
    </div>
  );
}
