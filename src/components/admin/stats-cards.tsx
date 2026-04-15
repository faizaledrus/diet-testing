import { Card, CardContent } from "@/components/ui/card";

interface StatsCardsProps {
  totalUsers: number;
  activeToday: number;
  avgCalories: number;
}

export function StatsCards({ totalUsers, activeToday, avgCalories }: StatsCardsProps) {
  const stats = [
    { label: "Total Users", value: totalUsers },
    { label: "Aktif Hari Ini", value: activeToday },
    { label: "Avg Kalori/User", value: avgCalories.toLocaleString() },
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {stats.map((s) => (
        <Card key={s.label} className="bg-dark text-white">
          <CardContent className="pt-6 text-center">
            <p className="text-sm text-primary">{s.label}</p>
            <p className="text-4xl font-bold">{s.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
