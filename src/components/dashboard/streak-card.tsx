import { Card, CardContent } from "@/components/ui/card";

export function StreakCard({ streak }: { streak: number }) {
  return (
    <Card className="border-2 border-primary">
      <CardContent className="pt-6 text-center">
        <p className="text-sm text-muted-foreground">Streak</p>
        <p className="text-4xl font-bold">{streak}</p>
        <p className="text-sm text-muted-foreground">hari berturut-turut 🔥</p>
      </CardContent>
    </Card>
  );
}
