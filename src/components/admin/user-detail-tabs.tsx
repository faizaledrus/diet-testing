"use client";

import { useState } from "react";
import { BodyLogChart } from "@/components/body-log/body-log-chart";
import { BodyLogList } from "@/components/body-log/body-log-list";
import { MealList } from "@/components/meals/meal-list";
import { ExerciseList } from "@/components/exercises/exercise-list";
import { DailyLogList } from "@/components/daily-log/daily-log-list";
import type { BodyLog, Meal, Exercise, DailyLog, Goal } from "@/types";
import { cn } from "@/lib/utils";

interface UserDetailTabsProps {
  bodyLogs: BodyLog[];
  meals: Meal[];
  exercises: Exercise[];
  dailyLogs: DailyLog[];
  goal: Goal | null;
}

const tabs = [
  { id: "meals", label: "Makanan" },
  { id: "exercises", label: "Olahraga" },
  { id: "body", label: "Berat Badan" },
  { id: "daily", label: "Log Harian" },
];

export function UserDetailTabs({ bodyLogs, meals, exercises, dailyLogs, goal }: UserDetailTabsProps) {
  const [active, setActive] = useState("meals");

  return (
    <div>
      <div className="flex gap-2 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActive(tab.id)}
            className={cn(
              "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
              active === tab.id
                ? "bg-primary text-dark"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {active === "meals" && <MealList meals={meals} />}
      {active === "exercises" && <ExerciseList exercises={exercises} />}
      {active === "body" && (
        <div className="space-y-4">
          <BodyLogChart logs={bodyLogs} />
          <BodyLogList logs={bodyLogs} />
        </div>
      )}
      {active === "daily" && <DailyLogList logs={dailyLogs} />}
    </div>
  );
}
