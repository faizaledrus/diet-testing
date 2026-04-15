"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { BodyLog } from "@/types";
import { format } from "date-fns";

export function BodyLogChart({ logs }: { logs: BodyLog[] }) {
  const data = [...logs]
    .sort((a, b) => new Date(a.logged_at).getTime() - new Date(b.logged_at).getTime())
    .map((log) => ({ date: format(new Date(log.logged_at), "dd MMM"), weight: log.weight_kg }));

  if (data.length === 0) {
    return (
      <Card>
        <CardHeader><CardTitle>Progress Berat Badan</CardTitle></CardHeader>
        <CardContent><p className="text-muted-foreground text-sm">Belum ada data. Mulai log berat badan kamu!</p></CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader><CardTitle>Progress Berat Badan</CardTitle></CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" fontSize={12} />
            <YAxis domain={["auto", "auto"]} fontSize={12} />
            <Tooltip />
            <Line type="monotone" dataKey="weight" stroke="#FFD600" strokeWidth={2} dot={{ fill: "#FFD600" }} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
