import { Card, CardContent } from "@/components/ui/card";
import type { BodyLog, Goal } from "@/types";

export function WeightCard({ latestLog, goal }: { latestLog: BodyLog | null; goal: Goal | null }) {
  const current = latestLog?.weight_kg ?? 0;
  const target = goal?.target_weight_kg ?? 0;
  const diff = target ? (current - target).toFixed(1) : null;

  return (
    <Card className="bg-primary">
      <CardContent className="pt-6 text-center">
        <p className="text-sm text-dark/70">Berat Sekarang</p>
        <p className="text-4xl font-bold text-dark">{current ? `${current} kg` : "—"}</p>
        {diff && <p className="text-sm text-dark/60">Target: {target} kg ({Number(diff) > 0 ? `-${diff}` : `+${Math.abs(Number(diff))}`} kg lagi)</p>}
      </CardContent>
    </Card>
  );
}
