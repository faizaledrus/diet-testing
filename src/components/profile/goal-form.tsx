"use client";

import { useState } from "react";
import { upsertGoal } from "@/actions/goals";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { Goal } from "@/types";

export function GoalForm({ currentGoal }: { currentGoal: Goal | null }) {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    await upsertGoal(formData);
    setLoading(false);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Target Diet</CardTitle>
        <CardDescription>
          {currentGoal ? "Update target kamu. Target lama akan otomatis di-nonaktifkan." : "Set target diet pertama kamu."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="target_weight_kg">Target Berat (kg)</Label>
              <Input id="target_weight_kg" name="target_weight_kg" type="number" step="0.1" required defaultValue={currentGoal?.target_weight_kg ?? ""} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="deadline">Deadline (opsional)</Label>
              <Input id="deadline" name="deadline" type="date" defaultValue={currentGoal?.deadline ?? ""} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="daily_calorie_target">Kalori Harian (kcal)</Label>
              <Input id="daily_calorie_target" name="daily_calorie_target" type="number" required defaultValue={currentGoal?.daily_calorie_target ?? 2000} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="daily_protein_target">Protein Harian (g)</Label>
              <Input id="daily_protein_target" name="daily_protein_target" type="number" required defaultValue={currentGoal?.daily_protein_target ?? 50} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="daily_carbs_target">Karbo Harian (g)</Label>
              <Input id="daily_carbs_target" name="daily_carbs_target" type="number" required defaultValue={currentGoal?.daily_carbs_target ?? 250} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="daily_fat_target">Lemak Harian (g)</Label>
              <Input id="daily_fat_target" name="daily_fat_target" type="number" required defaultValue={currentGoal?.daily_fat_target ?? 65} />
            </div>
          </div>
          <Button type="submit" className="bg-primary text-dark hover:bg-primary-dark font-semibold" disabled={loading}>
            {loading ? "Menyimpan..." : "Set Target"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
