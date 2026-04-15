"use client";

import { deleteDailyLog } from "@/actions/daily-logs";
import { Button } from "@/components/ui/button";
import type { DailyLog } from "@/types";
import { format } from "date-fns";
import { id } from "date-fns/locale";

const moodEmoji: Record<string, string> = {
  happy: "happy", neutral: "neutral", sad: "sad", tired: "tired",
};

export function DailyLogList({ logs }: { logs: DailyLog[] }) {
  if (logs.length === 0) {
    return <p className="text-muted-foreground text-sm">Belum ada catatan harian.</p>;
  }

  return (
    <div className="space-y-3">
      {logs.map((log) => (
        <div key={log.id} className="p-4 bg-white rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <p className="font-semibold">{format(new Date(log.date), "dd MMMM yyyy", { locale: id })}</p>
              {log.mood && <span className="text-sm text-muted-foreground">({moodEmoji[log.mood]})</span>}
            </div>
            <Button variant="ghost" size="sm" className="text-red-500" onClick={() => deleteDailyLog(log.id)}>Hapus</Button>
          </div>
          {log.notes && <p className="text-sm text-muted-foreground">{log.notes}</p>}
          {log.water_ml && <p className="text-xs text-blue-500 mt-1">{log.water_ml} ml air</p>}
        </div>
      ))}
    </div>
  );
}
