import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { UserDetailTabs } from "@/components/admin/user-detail-tabs";
import type { Profile, BodyLog, Meal, Exercise, DailyLog, Goal } from "@/types";

export default async function AdminUserDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", id)
    .single();

  if (!profile) notFound();

  const [bodyLogsRes, mealsRes, exercisesRes, dailyLogsRes, goalRes] = await Promise.all([
    supabase.from("body_logs").select("*").eq("user_id", id).order("logged_at", { ascending: false }).limit(50),
    supabase.from("meals").select("*").eq("user_id", id).order("logged_at", { ascending: false }).limit(50),
    supabase.from("exercises").select("*").eq("user_id", id).order("logged_at", { ascending: false }).limit(50),
    supabase.from("daily_logs").select("*").eq("user_id", id).order("date", { ascending: false }).limit(30),
    supabase.from("goals").select("*").eq("user_id", id).eq("status", "active").single(),
  ]);

  const p = profile as Profile;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin"><Button variant="outline">← Kembali</Button></Link>
        <h1 className="text-2xl font-bold">{p.full_name || "User"}</h1>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-sm text-muted-foreground">Berat Terkini</p>
              <p className="text-2xl font-bold">
                {(bodyLogsRes.data as BodyLog[])?.[0]?.weight_kg ?? "—"} kg
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Target</p>
              <p className="text-2xl font-bold">
                {(goalRes.data as Goal)?.target_weight_kg ?? "—"} kg
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Meals</p>
              <p className="text-2xl font-bold">{mealsRes.data?.length ?? 0}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <UserDetailTabs
        bodyLogs={(bodyLogsRes.data ?? []) as BodyLog[]}
        meals={(mealsRes.data ?? []) as Meal[]}
        exercises={(exercisesRes.data ?? []) as Exercise[]}
        dailyLogs={(dailyLogsRes.data ?? []) as DailyLog[]}
        goal={(goalRes.data as Goal) ?? null}
      />
    </div>
  );
}
