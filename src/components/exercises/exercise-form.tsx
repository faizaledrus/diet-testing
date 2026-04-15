"use client";

import { useState } from "react";
import { addExercise } from "@/actions/exercises";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ExerciseForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const result = await addExercise(formData);
    if (result?.error) setError(result.error);
    setLoading(false);
  }

  return (
    <Card>
      <CardHeader><CardTitle>Tambah Aktivitas</CardTitle></CardHeader>
      <CardContent>
        <form action={handleSubmit} className="space-y-4">
          {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">{error}</div>}
          <div className="space-y-2">
            <Label htmlFor="activity_name">Jenis Olahraga</Label>
            <Input id="activity_name" name="activity_name" required placeholder="Jogging, Renang, Push-up..." />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="duration_minutes">Durasi (menit)</Label>
              <Input id="duration_minutes" name="duration_minutes" type="number" required placeholder="30" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="calories_burned">Kalori Terbakar (kcal)</Label>
              <Input id="calories_burned" name="calories_burned" type="number" required placeholder="250" />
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
