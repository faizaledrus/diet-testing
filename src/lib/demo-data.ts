import type { Profile, Goal, BodyLog, Meal, Exercise, DailyLog } from "@/types";

export const demoProfile: Profile = {
  id: "demo-user-001",
  full_name: "Demo User",
  role: "user",
  avatar_url: null,
  created_at: "2026-01-01T00:00:00Z",
};

export const demoGoal: Goal = {
  id: "goal-001",
  user_id: "demo-user-001",
  target_weight_kg: 70,
  daily_calorie_target: 1800,
  daily_protein_target: 60,
  daily_carbs_target: 200,
  daily_fat_target: 50,
  deadline: "2026-07-01",
  status: "active",
  created_at: "2026-01-01T00:00:00Z",
};

export const demoBodyLogs: BodyLog[] = [
  { id: "bl-1", user_id: "demo-user-001", weight_kg: 82, height_cm: 170, logged_at: "2026-04-01T08:00:00Z" },
  { id: "bl-2", user_id: "demo-user-001", weight_kg: 81, height_cm: 170, logged_at: "2026-04-03T08:00:00Z" },
  { id: "bl-3", user_id: "demo-user-001", weight_kg: 80.5, height_cm: 170, logged_at: "2026-04-05T08:00:00Z" },
  { id: "bl-4", user_id: "demo-user-001", weight_kg: 80, height_cm: 170, logged_at: "2026-04-07T08:00:00Z" },
  { id: "bl-5", user_id: "demo-user-001", weight_kg: 79.5, height_cm: 170, logged_at: "2026-04-09T08:00:00Z" },
  { id: "bl-6", user_id: "demo-user-001", weight_kg: 79, height_cm: 170, logged_at: "2026-04-11T08:00:00Z" },
  { id: "bl-7", user_id: "demo-user-001", weight_kg: 78, height_cm: 170, logged_at: "2026-04-14T08:00:00Z" },
];

export const demoMeals: Meal[] = [
  { id: "m-1", user_id: "demo-user-001", image_url: null, meal_type: "breakfast", description: "Oatmeal + Pisang", calories: 350, protein: 12, carbs: 55, fat: 8, ai_response: null, logged_at: "2026-04-15T07:00:00Z" },
  { id: "m-2", user_id: "demo-user-001", image_url: null, meal_type: "lunch", description: "Nasi Goreng Ayam", calories: 550, protein: 25, carbs: 70, fat: 18, ai_response: null, logged_at: "2026-04-15T12:00:00Z" },
  { id: "m-3", user_id: "demo-user-001", image_url: null, meal_type: "snack", description: "Salad Buah", calories: 180, protein: 3, carbs: 35, fat: 2, ai_response: null, logged_at: "2026-04-15T15:00:00Z" },
  { id: "m-4", user_id: "demo-user-001", image_url: null, meal_type: "dinner", description: "Ayam Bakar + Sayur", calories: 450, protein: 35, carbs: 30, fat: 15, ai_response: null, logged_at: "2026-04-15T19:00:00Z" },
  { id: "m-5", user_id: "demo-user-001", image_url: null, meal_type: "lunch", description: "Udon Tempura", calories: 550, protein: 18, carbs: 75, fat: 20, ai_response: null, logged_at: "2026-04-14T12:00:00Z" },
];

export const demoExercises: Exercise[] = [
  { id: "e-1", user_id: "demo-user-001", activity_name: "Jogging", duration_minutes: 30, calories_burned: 250, logged_at: "2026-04-15T06:00:00Z" },
  { id: "e-2", user_id: "demo-user-001", activity_name: "Push-up", duration_minutes: 15, calories_burned: 80, logged_at: "2026-04-15T06:30:00Z" },
  { id: "e-3", user_id: "demo-user-001", activity_name: "Renang", duration_minutes: 45, calories_burned: 400, logged_at: "2026-04-14T17:00:00Z" },
];

export const demoDailyLogs: DailyLog[] = [
  { id: "dl-1", user_id: "demo-user-001", date: "2026-04-15", notes: "Hari ini makan teratur, olahraga pagi jogging 30 menit. Mood bagus!", mood: "happy", water_ml: 2500, logged_at: "2026-04-15T21:00:00Z" },
  { id: "dl-2", user_id: "demo-user-001", date: "2026-04-14", notes: "Renang sore, makan udon siang. Agak capek tapi produktif.", mood: "neutral", water_ml: 2000, logged_at: "2026-04-14T21:00:00Z" },
  { id: "dl-3", user_id: "demo-user-001", date: "2026-04-13", notes: "Skip olahraga, makan agak banyak. Besok harus lebih disiplin.", mood: "sad", water_ml: 1500, logged_at: "2026-04-13T21:00:00Z" },
];

export const demoUsers = [
  { id: "demo-user-001", full_name: "Andi Pratama", latest_weight: 78, target_weight: 70, streak: 7, last_active: "Hari ini" },
  { id: "demo-user-002", full_name: "Sari Dewi", latest_weight: 65, target_weight: 58, streak: 5, last_active: "Hari ini" },
  { id: "demo-user-003", full_name: "Budi Santoso", latest_weight: 95, target_weight: 80, streak: 0, last_active: null },
  { id: "demo-user-004", full_name: "Rina Wati", latest_weight: 72, target_weight: 65, streak: 12, last_active: "Hari ini" },
];
