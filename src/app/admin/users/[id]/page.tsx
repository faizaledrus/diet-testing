import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { UserDetailTabs } from "@/components/admin/user-detail-tabs";
import { demoBodyLogs, demoMeals, demoExercises, demoDailyLogs, demoGoal, demoUsers } from "@/lib/demo-data";

export default async function AdminUserDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = demoUsers.find((u) => u.id === id) ?? demoUsers[0];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin"><Button variant="outline">← Kembali</Button></Link>
        <h1 className="text-2xl font-bold">{user.full_name}</h1>
      </div>
      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-sm text-muted-foreground">Berat Terkini</p>
              <p className="text-2xl font-bold">{user.latest_weight} kg</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Target</p>
              <p className="text-2xl font-bold">{user.target_weight} kg</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Meals</p>
              <p className="text-2xl font-bold">{demoMeals.length}</p>
            </div>
          </div>
        </CardContent>
      </Card>
      <UserDetailTabs
        bodyLogs={demoBodyLogs}
        meals={demoMeals}
        exercises={demoExercises}
        dailyLogs={demoDailyLogs}
        goal={demoGoal}
      />
    </div>
  );
}
