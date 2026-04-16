import { StatsCards } from "@/components/admin/stats-cards";
import { UserTable } from "@/components/admin/user-table";
import { demoUsers } from "@/lib/demo-data";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <StatsCards totalUsers={4} activeToday={3} avgCalories={1650} />
      <UserTable users={demoUsers} />
    </div>
  );
}
