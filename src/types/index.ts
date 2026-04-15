export type Role = "admin" | "user";
export type MealType = "breakfast" | "lunch" | "dinner" | "snack";
export type GoalStatus = "active" | "achieved" | "abandoned";
export type Mood = "happy" | "neutral" | "sad" | "tired";

export interface Profile {
  id: string;
  full_name: string;
  role: Role;
  avatar_url: string | null;
  created_at: string;
}

export interface Goal {
  id: string;
  user_id: string;
  target_weight_kg: number;
  daily_calorie_target: number;
  daily_protein_target: number;
  daily_carbs_target: number;
  daily_fat_target: number;
  deadline: string | null;
  status: GoalStatus;
  created_at: string;
}

export interface BodyLog {
  id: string;
  user_id: string;
  weight_kg: number;
  height_cm: number;
  logged_at: string;
}

export interface Meal {
  id: string;
  user_id: string;
  image_url: string | null;
  meal_type: MealType;
  description: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  ai_response: Record<string, unknown> | null;
  logged_at: string;
}

export interface Exercise {
  id: string;
  user_id: string;
  activity_name: string;
  duration_minutes: number;
  calories_burned: number;
  logged_at: string;
}

export interface DailyLog {
  id: string;
  user_id: string;
  date: string;
  notes: string;
  mood: Mood | null;
  water_ml: number | null;
  logged_at: string;
}

export interface AiFoodAnalysis {
  description: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}
