import { BodyLogForm } from "@/components/body-log/body-log-form";
import { BodyLogChart } from "@/components/body-log/body-log-chart";
import { BodyLogList } from "@/components/body-log/body-log-list";
import { demoBodyLogs } from "@/lib/demo-data";

export default function BodyLogPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Berat Badan</h1>
      <BodyLogForm lastHeight={170} />
      <BodyLogChart logs={demoBodyLogs} />
      <BodyLogList logs={demoBodyLogs} />
    </div>
  );
}
