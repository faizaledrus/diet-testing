"use client";

import { deleteBodyLog } from "@/actions/body-logs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { BodyLog } from "@/types";
import { format } from "date-fns";
import { id } from "date-fns/locale";

export function BodyLogList({ logs }: { logs: BodyLog[] }) {
  return (
    <Card>
      <CardHeader><CardTitle>Riwayat</CardTitle></CardHeader>
      <CardContent>
        {logs.length === 0 ? (
          <p className="text-muted-foreground text-sm">Belum ada data.</p>
        ) : (
          <div className="space-y-2">
            {logs.map((log) => (
              <div key={log.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="font-semibold">{log.weight_kg} kg</p>
                  <p className="text-sm text-muted-foreground">
                    {log.height_cm} cm · {format(new Date(log.logged_at), "dd MMM yyyy, HH:mm", { locale: id })}
                  </p>
                </div>
                <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-700" onClick={() => deleteBodyLog(log.id)}>
                  Hapus
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
