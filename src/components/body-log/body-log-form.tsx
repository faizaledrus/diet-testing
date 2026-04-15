"use client";

import { useState } from "react";
import { addBodyLog } from "@/actions/body-logs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function BodyLogForm({ lastHeight }: { lastHeight?: number }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const result = await addBodyLog(formData);
    if (result?.error) setError(result.error);
    setLoading(false);
  }

  return (
    <Card>
      <CardHeader><CardTitle>Tambah Log Berat Badan</CardTitle></CardHeader>
      <CardContent>
        <form action={handleSubmit} className="space-y-4">
          {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">{error}</div>}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="weight_kg">Berat (kg)</Label>
              <Input id="weight_kg" name="weight_kg" type="number" step="0.1" required placeholder="78.5" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="height_cm">Tinggi (cm)</Label>
              <Input id="height_cm" name="height_cm" type="number" step="0.1" required placeholder="170" defaultValue={lastHeight ?? ""} />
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
