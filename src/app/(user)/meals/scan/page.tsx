import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MealEditForm } from "@/components/meals/meal-edit-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MealScanPage() {
  const demoAnalysis = {
    description: "Nasi Goreng Spesial",
    calories: 520,
    protein: 18,
    carbs: 72,
    fat: 16,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Scan Makanan</h1>
        <Link href="/meals"><Button variant="outline">← Kembali</Button></Link>
      </div>
      <Card>
        <CardHeader><CardTitle>📷 Scan Makanan dengan AI</CardTitle></CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm mb-4">Mode demo — hasil analisis contoh ditampilkan di bawah.</p>
          <div className="rounded-xl overflow-hidden border bg-muted p-8 text-center text-muted-foreground">
            [Demo: Preview foto makanan akan muncul di sini]
          </div>
        </CardContent>
      </Card>
      <MealEditForm initialData={demoAnalysis} />
    </div>
  );
}
