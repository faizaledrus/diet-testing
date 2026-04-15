"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { scanMealImage } from "@/actions/meals";
import { MealEditForm } from "./meal-edit-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AiFoodAnalysis } from "@/types";

export function MealScanForm({ userId }: { userId: string }) {
  const [uploading, setUploading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<AiFoodAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);
    setAnalysis(null);

    const supabase = createClient();
    const filePath = `${userId}/${Date.now()}-${file.name}`;

    const { error: uploadError } = await supabase.storage
      .from("meal-images")
      .upload(filePath, file);

    if (uploadError) {
      setError("Gagal upload foto: " + uploadError.message);
      setUploading(false);
      return;
    }

    const { data: urlData } = supabase.storage.from("meal-images").getPublicUrl(filePath);
    setImageUrl(urlData.publicUrl);
    setUploading(false);

    setAnalyzing(true);
    const result = await scanMealImage(urlData.publicUrl);
    if (result.error) {
      setError("AI gagal analisis: " + result.error);
    } else if (result.data) {
      setAnalysis(result.data);
    }
    setAnalyzing(false);
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader><CardTitle>📷 Scan Makanan dengan AI</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="food-photo">Pilih atau ambil foto makanan</Label>
            <Input id="food-photo" type="file" accept="image/*" capture="environment" onChange={handleFileChange} disabled={uploading || analyzing} />
          </div>
          {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">{error}</div>}
          {uploading && <p className="text-sm text-muted-foreground">Mengupload foto...</p>}
          {analyzing && <p className="text-sm text-muted-foreground">AI sedang menganalisis foto makanan kamu...</p>}
          {imageUrl && (
            <div className="rounded-xl overflow-hidden border">
              <img src={imageUrl} alt="Foto makanan" className="w-full max-h-64 object-cover" />
            </div>
          )}
        </CardContent>
      </Card>

      {analysis && imageUrl && (
        <MealEditForm initialData={analysis} imageUrl={imageUrl} aiResponse={analysis as unknown as Record<string, unknown>} />
      )}
    </div>
  );
}
