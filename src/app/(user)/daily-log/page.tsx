import { createClient } from "@/lib/supabase/server";
import { DailyLogForm } from "@/components/daily-log/daily-log-form";
import { DailyLogList } from "@/components/daily-log/daily-log-list";
import type { DailyLog } from "@/types";

export default async function DailyLogPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data } = await supabase
    .from("daily_logs")
    .select("*")
    .eq("user_id", user!.id)
    .order("date", { ascending: false })
    .limit(30);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Log Harian</h1>
      <DailyLogForm />
      <DailyLogList logs={(data ?? []) as DailyLog[]} />
    </div>
  );
}
