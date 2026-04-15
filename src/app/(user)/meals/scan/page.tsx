import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { MealScanForm } from "@/components/meals/meal-scan-form";

export default async function MealScanPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Scan Makanan</h1>
        <Link href="/meals"><Button variant="outline">← Kembali</Button></Link>
      </div>
      <MealScanForm userId={user!.id} />
    </div>
  );
}
