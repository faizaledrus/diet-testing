import { createClient } from "@/lib/supabase/server";
import { StatsCards } from "@/components/admin/stats-cards";
import { UserTable } from "@/components/admin/user-table";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const today = new Date().toISOString().split("T")[0];
  const startOfDay = `${today}T00:00:00`;

  const { data: profiles } = await supabase
    .from("profiles")
    .select("*")
    .eq("role", "user")
    .order("created_at", { ascending: false });

  const allUsers = profiles ?? [];

  const userRows = await Promise.all(
    allUsers.map(async (profile) => {
      const [latestBody, goal, todayMeals] = await Promise.all([
        supabase.from("body_logs").select("weight_kg").eq("user_id", profile.id).order("logged_at", { ascending: false }).limit(1).single(),
        supabase.from("goals").select("target_weight_kg").eq("user_id", profile.id).eq("status", "active").single(),
        supabase.from("meals").select("id", { count: "exact", head: true }).eq("user_id", profile.id).gte("logged_at", startOfDay),
      ]);

      return {
        id: profile.id,
        full_name: profile.full_name,
        latest_weight: latestBody.data?.weight_kg ?? null,
        target_weight: goal.data?.target_weight_kg ?? null,
        streak: 0,
        last_active: (todayMeals.count ?? 0) > 0 ? "Hari ini" : null,
      };
    })
  );

  const totalUsers = allUsers.length;
  const activeToday = userRows.filter((u) => u.last_active).length;

  const { data: todayAllMeals } = await supabase
    .from("meals")
    .select("calories")
    .gte("logged_at", startOfDay);

  const totalCalories = (todayAllMeals ?? []).reduce((s: number, m: { calories: number }) => s + m.calories, 0);
  const avgCalories = activeToday > 0 ? Math.round(totalCalories / activeToday) : 0;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <StatsCards totalUsers={totalUsers} activeToday={activeToday} avgCalories={avgCalories} />
      <UserTable users={userRows} />
    </div>
  );
}
