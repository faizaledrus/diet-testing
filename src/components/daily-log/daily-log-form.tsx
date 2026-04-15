"use client";

import { useState } from "react";
import { upsertDailyLog } from "@/actions/daily-logs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const today = new Date().toISOString().split("T")[0];

export function DailyLogForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mood, setMood] = useState("");

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    if (mood) formData.set("mood", mood);
    const result = await upsertDailyLog(formData);
    if (result?.error) setError(result.error);
    setLoading(false);
  }

  return (
    <Card>
      <CardHeader><CardTitle>Catatan Hari Ini</CardTitle></CardHeader>
      <CardContent>
        <form action={handleSubmit} className="space-y-4">
          {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">{error}</div>}
          <div className="space-y-2">
            <Label htmlFor="date">Tanggal</Label>
            <Input id="date" name="date" type="date" defaultValue={today} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="notes">Catatan</Label>
            <Textarea id="notes" name="notes" placeholder="Hari ini aku makan teratur, olahraga pagi..." rows={3} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Mood</Label>
              <Select value={mood} onValueChange={(val) => setMood(val ?? "")}>
                <SelectTrigger><SelectValue placeholder="Pilih mood" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="happy">Happy</SelectItem>
                  <SelectItem value="neutral">Neutral</SelectItem>
                  <SelectItem value="sad">Sad</SelectItem>
                  <SelectItem value="tired">Tired</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="water_ml">Air Minum (ml)</Label>
              <Input id="water_ml" name="water_ml" type="number" placeholder="2000" />
            </div>
          </div>
          <Button type="submit" className="bg-primary text-dark hover:bg-primary-dark font-semibold" disabled={loading}>
            {loading ? "Menyimpan..." : "Simpan"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
