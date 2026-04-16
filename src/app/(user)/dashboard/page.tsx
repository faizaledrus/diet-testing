import { WeightCard } from "@/components/dashboard/weight-card";
import { CalorieCard } from "@/components/dashboard/calorie-card";
import { StreakCard } from "@/components/dashboard/streak-card";
import { WeightChart } from "@/components/dashboard/weight-chart";
import { MacroBars } from "@/components/dashboard/macro-bars";
import { RecentMeals } from "@/components/dashboard/recent-meals";
import { TodayExercises } from "@/components/dashboard/today-exercises";
import { demoBodyLogs, demoGoal, demoMeals, demoExercises } from "@/lib/demo-data";

export default function DashboardPage() {
  const todayMeals = demoMeals.slice(0, 4);
  const recentMeals = demoMeals.slice(0, 3);
  const todayExercises = demoExercises.slice(0, 2);

  const totalCalories = todayMeals.reduce((s, m) => s + m.calories, 0);
  const totalProtein = todayMeals.reduce((s, m) => s + m.protein, 0);
  const totalCarbs = todayMeals.reduce((s, m) => s + m.carbs, 0);
  const totalFat = todayMeals.reduce((s, m) => s + m.fat, 0);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid grid-cols-3 gap-4">
        <WeightCard latestLog={demoBodyLogs[demoBodyLogs.length - 1]} goal={demoGoal} />
        <CalorieCard totalCalories={totalCalories} goal={demoGoal} />
        <StreakCard streak={7} />
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <WeightChart logs={demoBodyLogs} />
        </div>
        <MacroBars protein={totalProtein} carbs={totalCarbs} fat={totalFat} goal={demoGoal} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <RecentMeals meals={recentMeals} />
        <TodayExercises exercises={todayExercises} />
      </div>
    </div>
  );
}
