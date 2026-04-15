import { createClient } from "@/lib/supabase/server";
import { BodyLogForm } from "@/components/body-log/body-log-form";
import { BodyLogChart } from "@/components/body-log/body-log-chart";
import { BodyLogList } from "@/components/body-log/body-log-list";
import type { BodyLog } from "@/types";

export default async function BodyLogPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: logs } = await supabase
    .from("body_logs")
    .select("*")
    .eq("user_id", user!.id)
    .order("logged_at", { ascending: false })
    .limit(50);

  const bodyLogs = (logs ?? []) as BodyLog[];
  const lastHeight = bodyLogs[0]?.height_cm;

  
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Berat Badan</h1>
      <BodyLogForm lastHeight={lastHeight} />
      <BodyLogChart logs={bodyLogs} />
      <BodyLogList logs={bodyLogs} />
    </div>
  );
}
