import { DailyLogForm } from "@/components/daily-log/daily-log-form";
import { DailyLogList } from "@/components/daily-log/daily-log-list";
import { demoDailyLogs } from "@/lib/demo-data";

export default function DailyLogPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Log Harian</h1>
      <DailyLogForm />
      <DailyLogList logs={demoDailyLogs} />
    </div>
  );
}
