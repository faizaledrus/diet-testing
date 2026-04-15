"use client";

import { useState } from "react";
import { addMeal } from "@/actions/meals";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AiFoodAnalysis } from "@/types";

interface MealEditFormProps {
  initialData?: AiFoodAnalysis;
  imageUrl?: string;
  aiResponse?: Record<string, unknown>;
  onSuccess?: () => void;
}

export function MealEditForm({ initialData, imageUrl, aiResponse, onSuccess }: MealEditFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mealType, setMealType] = useState("lunch");

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    formData.set("meal_type", mealType);
    if (imageUrl) formData.set("image_url", imageUrl);
    if (aiResponse) formData.set("ai_response", JSON.stringify(aiResponse));
    const result = await addMeal(formData);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    } else {
      onSuccess?.();
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{initialData ? "Konfirmasi & Edit Hasil AI" : "Tambah Makanan Manual"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={handleSubmit} className="space-y-4">
          {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">{error}</div>}
          <div className="space-y-2">
            <Label htmlFor="description">Nama Makanan</Label>
            <Input id="description" name="description" required defaultValue={initialData?.description ?? ""} placeholder="Nasi Goreng" />
          </div>
          <div className="space-y-2">
            <Label>Tipe</Label>
            <Select value={mealType} onValueChange={(value) => { if (value) setMealType(value); }}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="breakfast">Sarapan</SelectItem>
                <SelectItem value="lunch">Makan Siang</SelectItem>
                <SelectItem value="dinner">Makan Malam</SelectItem>
                <SelectItem value="snack">Snack</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="calories">Kalori (kcal)</Label>
              <Input id="calories" name="calories" type="number" required defaultValue={initialData?.calories ?? ""} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="protein">Protein (g)</Label>
              <Input id="protein" name="protein" type="number" step="0.1" required defaultValue={initialData?.protein ?? ""} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="carbs">Karbo (g)</Label>
              <Input id="carbs" name="carbs" type="number" step="0.1" required defaultValue={initialData?.carbs ?? ""} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fat">Lemak (g)</Label>
              <Input id="fat" name="fat" type="number" step="0.1" required defaultValue={initialData?.fat ?? ""} />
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
