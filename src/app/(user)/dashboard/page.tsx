import { createClient } from "@/lib/supabase/server";
import { WeightCard } from "@/components/dashboard/weight-card";
import { CalorieCard } from "@/components/dashboard/calorie-card";
import { StreakCard } from "@/components/dashboard/streak-card";
import { WeightChart } from "@/components/dashboard/weight-chart";
import { MacroBars } from "@/components/dashboard/macro-bars";
import { RecentMeals } from "@/components/dashboard/recent-meals";
import { TodayExercises } from "@/components/dashboard/today-exercises";
import type { BodyLog, Meal, Exercise, Goal } from "@/types";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const userId = user!.id;

  // Use Asia/Jakarta timezone for "today" calculation
  const now = new Date();
  const jakartaDate = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Jakarta" }));
  const today = jakartaDate.toISOString().split("T")[0];
  const startOfDay = `${today}T00:00:00+07:00`;
  const endOfDay = `${today}T23:59:59+07:00`;

  const [bodyLogsRes, goalRes, todayMealsRes, recentMealsRes, todayExercisesRes] = await Promise.all([
    supabase.from("body_logs").select("*").eq("user_id", userId).order("logged_at", { ascending: false }).limit(30),
    supabase.from("goals").select("*").eq("user_id", userId).eq("status", "active").single(),
    supabase.from("meals").select("*").eq("user_id", userId).gte("logged_at", startOfDay).lte("logged_at", endOfDay),
    supabase.from("meals").select("*").eq("user_id", userId).order("logged_at", { ascending: false }).limit(3),
    supabase.from("exercises").select("*").eq("user_id", userId).gte("logged_at", startOfDay).lte("logged_at", endOfDay),
  ]);

  const bodyLogs = (bodyLogsRes.data ?? []) as BodyLog[];
  const goal = (goalRes.data as Goal) ?? null;
  const todayMeals = (todayMealsRes.data ?? []) as Meal[];
  const recentMeals = (recentMealsRes.data ?? []) as Meal[];
  const todayExercises = (todayExercisesRes.data ?? []) as Exercise[];

  const totalCalories = todayMeals.reduce((s, m) => s + m.calories, 0);
  const totalProtein = todayMeals.reduce((s, m) => s + m.protein, 0);
  const totalCarbs = todayMeals.reduce((s, m) => s + m.carbs, 0);
  const totalFat = todayMeals.reduce((s, m) => s + m.fat, 0);

  // Calculate streak: count consecutive days with at least 1 log
  let streak = 0;
  for (let i = 0; i < 365; i++) {
    const date = new Date(jakartaDate);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];
    const dayStart = `${dateStr}T00:00:00+07:00`;
    const dayEnd = `${dateStr}T23:59:59+07:00`;

    const [meals, exercises, bodyLogCheck] = await Promise.all([
      supabase.from("meals").select("id", { count: "exact", head: true }).eq("user_id", userId).gte("logged_at", dayStart).lte("logged_at", dayEnd),
      supabase.from("exercises").select("id", { count: "exact", head: true }).eq("user_id", userId).gte("logged_at", dayStart).lte("logged_at", dayEnd),
      supabase.from("body_logs").select("id", { count: "exact", head: true }).eq("user_id", userId).gte("logged_at", dayStart).lte("logged_at", dayEnd),
    ]);

    const hasLog = (meals.count ?? 0) > 0 || (exercises.count ?? 0) > 0 || (bodyLogCheck.count ?? 0) > 0;
    if (hasLog) {
      streak++;
    } else {
      break;
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-3 gap-4">
        <WeightCard latestLog={bodyLogs[0] ?? null} goal={goal} />
        <CalorieCard totalCalories={totalCalories} goal={goal} />
        <StreakCard streak={streak} />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <WeightChart logs={bodyLogs} />
        </div>
        <MacroBars protein={totalProtein} carbs={totalCarbs} fat={totalFat} goal={goal} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <RecentMeals meals={recentMeals} />
        <TodayExercises exercises={todayExercises} />
      </div>
    </div>
  );
}
