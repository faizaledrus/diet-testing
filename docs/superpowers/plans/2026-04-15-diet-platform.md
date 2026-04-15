# DietTrack Platform Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a SaaS diet tracking platform where users log food (with AI calorie estimation), body weight, exercises, and daily notes — with an admin dashboard for nutritionists to monitor all users.

**Architecture:** Next.js 16 App Router monolith with Supabase for auth/DB/storage. Two roles (admin, user) with RLS. GPT-4o Vision for food photo analysis. shadcn/ui for components.

**Tech Stack:** Next.js 16 (App Router), TypeScript, shadcn/ui, Supabase (PostgreSQL + Auth + Storage), OpenAI GPT-4o Vision, Recharts (charts), Tailwind CSS

---

## File Map

```
src/
├── app/
│   ├── layout.tsx                          ← root layout (fonts, providers)
│   ├── page.tsx                            ← landing page
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── (user)/
│   │   ├── layout.tsx                      ← user sidebar layout
│   │   ├── dashboard/page.tsx
│   │   ├── meals/
│   │   │   ├── page.tsx                    ← meal history
│   │   │   └── scan/page.tsx               ← AI food scan
│   │   ├── exercises/page.tsx
│   │   ├── body-log/page.tsx
│   │   ├── daily-log/page.tsx
│   │   └── profile/page.tsx
│   ├── admin/
│   │   ├── layout.tsx                      ← admin layout
│   │   ├── page.tsx                        ← admin dashboard
│   │   └── users/[id]/page.tsx             ← user detail
│   └── auth/callback/route.ts              ← Supabase auth callback
├── components/
│   ├── ui/                                 ← shadcn components (auto-generated)
│   ├── user-nav.tsx                        ← user sidebar navigation
│   ├── admin-nav.tsx                       ← admin sidebar navigation
│   ├── dashboard/
│   │   ├── weight-card.tsx
│   │   ├── calorie-card.tsx
│   │   ├── streak-card.tsx
│   │   ├── weight-chart.tsx
│   │   ├── macro-bars.tsx
│   │   ├── recent-meals.tsx
│   │   └── today-exercises.tsx
│   ├── meals/
│   │   ├── meal-list.tsx
│   │   ├── meal-scan-form.tsx
│   │   └── meal-edit-form.tsx
│   ├── exercises/
│   │   ├── exercise-list.tsx
│   │   └── exercise-form.tsx
│   ├── body-log/
│   │   ├── body-log-list.tsx
│   │   ├── body-log-form.tsx
│   │   └── body-log-chart.tsx
│   ├── daily-log/
│   │   ├── daily-log-list.tsx
│   │   └── daily-log-form.tsx
│   ├── profile/
│   │   ├── profile-form.tsx
│   │   └── goal-form.tsx
│   └── admin/
│       ├── stats-cards.tsx
│       ├── user-table.tsx
│       └── user-detail-tabs.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts                       ← browser Supabase client
│   │   ├── server.ts                       ← server Supabase client
│   │   └── middleware.ts                   ← auth + role middleware
│   ├── openai.ts                           ← GPT-4o Vision helper
│   └── utils.ts                            ← cn() + helpers
├── actions/
│   ├── auth.ts
│   ├── meals.ts
│   ├── exercises.ts
│   ├── body-logs.ts
│   ├── daily-logs.ts
│   └── goals.ts
├── types/
│   └── index.ts
├── middleware.ts                            ← Next.js middleware (root)
supabase/
└── migrations/
    └── 001_initial_schema.sql              ← full DB schema + RLS
.env.local                                  ← env vars (not committed)
```

---

### Task 1: Project Setup & Configuration

**Files:**
- Create: `package.json`, `tsconfig.json`, `tailwind.config.ts`, `.env.local`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/lib/utils.ts`

- [ ] **Step 1: Initialize Next.js 16 project**

```bash
cd "c:/Users/faizal i911/OneDrive/Desktop/claude/platform-diet"
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --turbopack
```

Select defaults when prompted. This creates the base Next.js 16 project with App Router.

- [ ] **Step 2: Install dependencies**

```bash
npm install @supabase/supabase-js @supabase/ssr openai recharts date-fns
npm install -D supabase
```

- [ ] **Step 3: Initialize shadcn/ui**

```bash
npx shadcn@latest init
```

When prompted:
- Style: Default
- Base color: Neutral
- CSS variables: Yes

- [ ] **Step 4: Add shadcn components we'll need**

```bash
npx shadcn@latest add button card input label textarea select dialog table badge tabs avatar dropdown-menu sheet separator progress toast sonner
```

- [ ] **Step 5: Create `.env.local`**

Create `.env.local` in project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
OPENAI_API_KEY=your_openai_api_key
```

- [ ] **Step 6: Update `tailwind.config.ts` with custom colors**

Add to the `extend.colors` section in `tailwind.config.ts`:

```ts
// Inside theme.extend.colors:
colors: {
  primary: {
    DEFAULT: "#FFD600",
    light: "#FFF9C4",
    dark: "#F9A825",
  },
  dark: "#1a1a1a",
  accent: {
    red: "#FF6B6B",
    teal: "#4ECDC4",
  },
},
```

- [ ] **Step 7: Update global CSS**

Replace `src/app/globals.css` body styles:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: #fafafa;
  --foreground: #1a1a1a;
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-geist-sans), system-ui, sans-serif;
}
```

- [ ] **Step 8: Verify dev server starts**

```bash
npm run dev
```

Expected: Server starts on `http://localhost:3000`, default Next.js page loads.

- [ ] **Step 9: Initialize git and commit**

```bash
git init
echo "node_modules/\n.env.local\n.next/\n.superpowers/" > .gitignore
git add -A
git commit -m "chore: initialize Next.js 16 project with shadcn/ui and deps"
```

---

### Task 2: Supabase Database Schema & RLS

**Files:**
- Create: `supabase/migrations/001_initial_schema.sql`

- [ ] **Step 1: Create the migration file**

Create `supabase/migrations/001_initial_schema.sql`:

```sql
-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- Profiles table (extends auth.users)
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  role text not null default 'user' check (role in ('admin', 'user')),
  avatar_url text,
  created_at timestamptz not null default now()
);

-- Goals table
create table public.goals (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  target_weight_kg decimal not null,
  daily_calorie_target integer not null default 2000,
  daily_protein_target integer not null default 50,
  daily_carbs_target integer not null default 250,
  daily_fat_target integer not null default 65,
  deadline date,
  status text not null default 'active' check (status in ('active', 'achieved', 'abandoned')),
  created_at timestamptz not null default now()
);

-- Body logs table
create table public.body_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  weight_kg decimal not null,
  height_cm decimal not null,
  logged_at timestamptz not null default now()
);

-- Meals table
create table public.meals (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  image_url text,
  meal_type text not null check (meal_type in ('breakfast', 'lunch', 'dinner', 'snack')),
  description text not null default '',
  calories integer not null default 0,
  protein decimal not null default 0,
  carbs decimal not null default 0,
  fat decimal not null default 0,
  ai_response jsonb,
  logged_at timestamptz not null default now()
);

-- Exercises table
create table public.exercises (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  activity_name text not null,
  duration_minutes integer not null,
  calories_burned integer not null default 0,
  logged_at timestamptz not null default now()
);

-- Daily logs table
create table public.daily_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  date date not null,
  notes text not null default '',
  mood text check (mood in ('happy', 'neutral', 'sad', 'tired')),
  water_ml integer,
  logged_at timestamptz not null default now(),
  unique(user_id, date)
);

-- Indexes for common queries
create index idx_body_logs_user_date on public.body_logs(user_id, logged_at desc);
create index idx_meals_user_date on public.meals(user_id, logged_at desc);
create index idx_exercises_user_date on public.exercises(user_id, logged_at desc);
create index idx_daily_logs_user_date on public.daily_logs(user_id, date desc);
create index idx_goals_user_status on public.goals(user_id, status);

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    new.raw_user_meta_data ->> 'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Row Level Security

-- Profiles
alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Admins can view all profiles"
  on public.profiles for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Goals
alter table public.goals enable row level security;

create policy "Users can manage own goals"
  on public.goals for all
  using (auth.uid() = user_id);

create policy "Admins can view all goals"
  on public.goals for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Body logs
alter table public.body_logs enable row level security;

create policy "Users can manage own body_logs"
  on public.body_logs for all
  using (auth.uid() = user_id);

create policy "Admins can view all body_logs"
  on public.body_logs for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Meals
alter table public.meals enable row level security;

create policy "Users can manage own meals"
  on public.meals for all
  using (auth.uid() = user_id);

create policy "Admins can view all meals"
  on public.meals for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Exercises
alter table public.exercises enable row level security;

create policy "Users can manage own exercises"
  on public.exercises for all
  using (auth.uid() = user_id);

create policy "Admins can view all exercises"
  on public.exercises for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Daily logs
alter table public.daily_logs enable row level security;

create policy "Users can manage own daily_logs"
  on public.daily_logs for all
  using (auth.uid() = user_id);

create policy "Admins can view all daily_logs"
  on public.daily_logs for select
  using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Storage bucket for meal images
insert into storage.buckets (id, name, public)
values ('meal-images', 'meal-images', true)
on conflict do nothing;

create policy "Authenticated users can upload meal images"
  on storage.objects for insert
  with check (bucket_id = 'meal-images' and auth.role() = 'authenticated');

create policy "Anyone can view meal images"
  on storage.objects for select
  using (bucket_id = 'meal-images');

create policy "Users can delete own meal images"
  on storage.objects for delete
  using (bucket_id = 'meal-images' and auth.uid()::text = (storage.foldername(name))[1]);
```

- [ ] **Step 2: Run migration on Supabase**

Go to Supabase Dashboard → SQL Editor → paste the entire SQL above → Run.

Or if using Supabase CLI:
```bash
npx supabase db push
```

- [ ] **Step 3: Verify in Supabase Dashboard**

Check that all 6 tables exist with correct columns, RLS is enabled on all tables, and the `meal-images` storage bucket exists.

- [ ] **Step 4: Commit**

```bash
git add supabase/
git commit -m "feat: add database schema, RLS policies, and storage bucket"
```

---

### Task 3: TypeScript Types & Supabase Clients

**Files:**
- Create: `src/types/index.ts`, `src/lib/supabase/client.ts`, `src/lib/supabase/server.ts`, `src/lib/openai.ts`

- [ ] **Step 1: Create TypeScript types**

Create `src/types/index.ts`:

```ts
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
```

- [ ] **Step 2: Create browser Supabase client**

Create `src/lib/supabase/client.ts`:

```ts
import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
```

- [ ] **Step 3: Create server Supabase client**

Create `src/lib/supabase/server.ts`:

```ts
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Ignore - called from Server Component
          }
        },
      },
    }
  );
}
```

- [ ] **Step 4: Create OpenAI helper**

Create `src/lib/openai.ts`:

```ts
import OpenAI from "openai";
import type { AiFoodAnalysis } from "@/types";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function analyzeFoodImage(
  imageUrl: string
): Promise<AiFoodAnalysis> {
  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: `Analisis makanan di foto ini. Estimasi:
- description: nama makanan (dalam Bahasa Indonesia)
- calories: total kalori (kcal, integer)
- protein: gram protein (number)
- carbs: gram karbohidrat (number)
- fat: gram lemak (number)

Jawab HANYA dalam format JSON, tanpa markdown code block. Contoh:
{"description":"Nasi Goreng","calories":450,"protein":12,"carbs":65,"fat":15}`,
          },
          {
            type: "image_url",
            image_url: { url: imageUrl },
          },
        ],
      },
    ],
    max_tokens: 300,
  });

  const content = response.choices[0]?.message?.content ?? "{}";
  const parsed: AiFoodAnalysis = JSON.parse(content);
  return parsed;
}
```

- [ ] **Step 5: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: No errors (or only unrelated config warnings).

- [ ] **Step 6: Commit**

```bash
git add src/types/ src/lib/
git commit -m "feat: add TypeScript types, Supabase clients, and OpenAI helper"
```

---

### Task 4: Auth Middleware & Callback

**Files:**
- Create: `src/middleware.ts`, `src/lib/supabase/middleware.ts`, `src/app/auth/callback/route.ts`

- [ ] **Step 1: Create Supabase middleware helper**

Create `src/lib/supabase/middleware.ts`:

```ts
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;

  // Public routes that don't need auth
  const publicRoutes = ["/", "/login", "/register", "/auth/callback"];
  const isPublic = publicRoutes.some(
    (route) => pathname === route || pathname.startsWith("/auth/")
  );

  // Not logged in → redirect to login (unless public route)
  if (!user && !isPublic) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  // Logged in → redirect away from auth pages
  if (user && (pathname === "/login" || pathname === "/register")) {
    const url = request.nextUrl.clone();
    url.pathname = "/dashboard";
    return NextResponse.redirect(url);
  }

  // Admin route protection
  if (user && pathname.startsWith("/admin")) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profile?.role !== "admin") {
      const url = request.nextUrl.clone();
      url.pathname = "/dashboard";
      return NextResponse.redirect(url);
    }
  }

  return supabaseResponse;
}
```

- [ ] **Step 2: Create Next.js middleware**

Create `src/middleware.ts`:

```ts
import { type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  return await updateSession(request);
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
```

- [ ] **Step 3: Create auth callback route**

Create `src/app/auth/callback/route.ts`:

```ts
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/dashboard";

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`);
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth`);
}
```

- [ ] **Step 4: Verify middleware loads**

```bash
npm run dev
```

Visit `http://localhost:3000/dashboard` → should redirect to `/login`. Visit `http://localhost:3000` → should show landing page.

- [ ] **Step 5: Commit**

```bash
git add src/middleware.ts src/lib/supabase/middleware.ts src/app/auth/
git commit -m "feat: add auth middleware with role-based route protection"
```

---

### Task 5: Auth Pages (Login & Register)

**Files:**
- Create: `src/actions/auth.ts`, `src/app/(auth)/login/page.tsx`, `src/app/(auth)/register/page.tsx`

- [ ] **Step 1: Create auth server actions**

Create `src/actions/auth.ts`:

```ts
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function login(formData: FormData) {
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function register(formData: FormData) {
  const supabase = await createClient();

  const fullName = formData.get("full_name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
    },
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/login");
}
```

- [ ] **Step 2: Create login page**

Create `src/app/(auth)/login/page.tsx`:

```tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { login } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const result = await login(formData);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fafafa] px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">
            <span className="text-primary">Diet</span>Track
          </CardTitle>
          <CardDescription>Masuk ke akun kamu</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required placeholder="email@contoh.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" required placeholder="••••••••" />
            </div>
            <Button type="submit" className="w-full bg-primary text-dark hover:bg-primary-dark font-semibold" disabled={loading}>
              {loading ? "Masuk..." : "Masuk"}
            </Button>
          </form>
          <p className="text-center text-sm text-muted-foreground mt-4">
            Belum punya akun?{" "}
            <Link href="/register" className="text-primary font-semibold hover:underline">
              Daftar
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
```

- [ ] **Step 3: Create register page**

Create `src/app/(auth)/register/page.tsx`:

```tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { register } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function RegisterPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const result = await register(formData);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fafafa] px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">
            <span className="text-primary">Diet</span>Track
          </CardTitle>
          <CardDescription>Buat akun baru</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">
                {error}
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="full_name">Nama Lengkap</Label>
              <Input id="full_name" name="full_name" required placeholder="John Doe" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" required placeholder="email@contoh.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" required minLength={6} placeholder="Minimal 6 karakter" />
            </div>
            <Button type="submit" className="w-full bg-primary text-dark hover:bg-primary-dark font-semibold" disabled={loading}>
              {loading ? "Mendaftar..." : "Daftar"}
            </Button>
          </form>
          <p className="text-center text-sm text-muted-foreground mt-4">
            Sudah punya akun?{" "}
            <Link href="/login" className="text-primary font-semibold hover:underline">
              Masuk
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
```

- [ ] **Step 4: Test auth flow in browser**

```bash
npm run dev
```

1. Visit `/register` → fill form → submit → should redirect to `/dashboard` (or show Supabase confirmation email)
2. Visit `/login` → login with registered account → should redirect to `/dashboard`

- [ ] **Step 5: Commit**

```bash
git add src/actions/auth.ts src/app/(auth)/
git commit -m "feat: add login and register pages with Supabase auth"
```

---

### Task 6: User Layout with Sidebar Navigation

**Files:**
- Create: `src/components/user-nav.tsx`, `src/app/(user)/layout.tsx`

- [ ] **Step 1: Create user sidebar navigation**

Create `src/components/user-nav.tsx`:

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: "📊" },
  { href: "/meals", label: "Makanan", icon: "🍽️" },
  { href: "/exercises", label: "Olahraga", icon: "🏃" },
  { href: "/body-log", label: "Berat Badan", icon: "⚖️" },
  { href: "/daily-log", label: "Log Harian", icon: "📝" },
  { href: "/profile", label: "Profil", icon: "👤" },
];

export function UserNav() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-dark text-white flex flex-col z-50">
      <div className="p-6 border-b border-white/10">
        <h1 className="text-xl font-bold">
          <span className="text-primary">Diet</span>Track
        </h1>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors",
              pathname === item.href || pathname.startsWith(item.href + "/")
                ? "bg-primary text-dark font-semibold"
                : "text-white/70 hover:text-white hover:bg-white/10"
            )}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-white/10">
        <form action={logout}>
          <Button
            type="submit"
            variant="ghost"
            className="w-full justify-start text-white/70 hover:text-white hover:bg-white/10"
          >
            🚪 Keluar
          </Button>
        </form>
      </div>
    </aside>
  );
}
```

- [ ] **Step 2: Create user layout**

Create `src/app/(user)/layout.tsx`:

```tsx
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { UserNav } from "@/components/user-nav";

export default async function UserLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <UserNav />
      <main className="ml-64 p-8">{children}</main>
    </div>
  );
}
```

- [ ] **Step 3: Create placeholder dashboard page**

Create `src/app/(user)/dashboard/page.tsx`:

```tsx
export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
      <p className="text-muted-foreground">Dashboard akan diisi di task berikutnya.</p>
    </div>
  );
}
```

- [ ] **Step 4: Verify layout in browser**

```bash
npm run dev
```

Login → should see sidebar on left, "Dashboard" content on right.

- [ ] **Step 5: Commit**

```bash
git add src/components/user-nav.tsx src/app/(user)/
git commit -m "feat: add user layout with sidebar navigation"
```

---

### Task 7: Body Log Feature

**Files:**
- Create: `src/actions/body-logs.ts`, `src/components/body-log/body-log-form.tsx`, `src/components/body-log/body-log-chart.tsx`, `src/components/body-log/body-log-list.tsx`, `src/app/(user)/body-log/page.tsx`

- [ ] **Step 1: Create body log server actions**

Create `src/actions/body-logs.ts`:

```ts
"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function addBodyLog(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase.from("body_logs").insert({
    user_id: user.id,
    weight_kg: parseFloat(formData.get("weight_kg") as string),
    height_cm: parseFloat(formData.get("height_cm") as string),
  });

  if (error) return { error: error.message };

  revalidatePath("/body-log");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function deleteBodyLog(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("body_logs").delete().eq("id", id);

  if (error) return { error: error.message };

  revalidatePath("/body-log");
  revalidatePath("/dashboard");
  return { success: true };
}
```

- [ ] **Step 2: Create body log form component**

Create `src/components/body-log/body-log-form.tsx`:

```tsx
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
      <CardHeader>
        <CardTitle>Tambah Log Berat Badan</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={handleSubmit} className="space-y-4">
          {error && (
            <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">{error}</div>
          )}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="weight_kg">Berat (kg)</Label>
              <Input id="weight_kg" name="weight_kg" type="number" step="0.1" required placeholder="78.5" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="height_cm">Tinggi (cm)</Label>
              <Input
                id="height_cm"
                name="height_cm"
                type="number"
                step="0.1"
                required
                placeholder="170"
                defaultValue={lastHeight ?? ""}
              />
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
```

- [ ] **Step 3: Create body log chart component**

Create `src/components/body-log/body-log-chart.tsx`:

```tsx
"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { BodyLog } from "@/types";
import { format } from "date-fns";

export function BodyLogChart({ logs }: { logs: BodyLog[] }) {
  const data = [...logs]
    .sort((a, b) => new Date(a.logged_at).getTime() - new Date(b.logged_at).getTime())
    .map((log) => ({
      date: format(new Date(log.logged_at), "dd MMM"),
      weight: log.weight_kg,
    }));

  if (data.length === 0) {
    return (
      <Card>
        <CardHeader><CardTitle>Progress Berat Badan</CardTitle></CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm">Belum ada data. Mulai log berat badan kamu!</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader><CardTitle>Progress Berat Badan</CardTitle></CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" fontSize={12} />
            <YAxis domain={["auto", "auto"]} fontSize={12} />
            <Tooltip />
            <Line type="monotone" dataKey="weight" stroke="#FFD600" strokeWidth={2} dot={{ fill: "#FFD600" }} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
```

- [ ] **Step 4: Create body log list component**

Create `src/components/body-log/body-log-list.tsx`:

```tsx
"use client";

import { deleteBodyLog } from "@/actions/body-logs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { BodyLog } from "@/types";
import { format } from "date-fns";
import { id } from "date-fns/locale";

export function BodyLogList({ logs }: { logs: BodyLog[] }) {
  return (
    <Card>
      <CardHeader><CardTitle>Riwayat</CardTitle></CardHeader>
      <CardContent>
        {logs.length === 0 ? (
          <p className="text-muted-foreground text-sm">Belum ada data.</p>
        ) : (
          <div className="space-y-2">
            {logs.map((log) => (
              <div key={log.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                <div>
                  <p className="font-semibold">{log.weight_kg} kg</p>
                  <p className="text-sm text-muted-foreground">
                    {log.height_cm} cm · {format(new Date(log.logged_at), "dd MMM yyyy, HH:mm", { locale: id })}
                  </p>
                </div>
                <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-700" onClick={() => deleteBodyLog(log.id)}>
                  Hapus
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
```

- [ ] **Step 5: Create body log page**

Create `src/app/(user)/body-log/page.tsx`:

```tsx
import { createClient } from "@/lib/supabase/server";
import { BodyLogForm } from "@/components/body-log/body-log-form";
import { BodyLogChart } from "@/components/body-log/body-log-chart";
import { BodyLogList } from "@/components/body-log/body-log-list";
import type { BodyLog } from "@/types";

export default async function BodyLogPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: logs } = await supabase
    .from("body_logs")
    .select("*")
    .eq("user_id", user!.id)
    .order("logged_at", { ascending: false })
    .limit(50);

  const bodyLogs = (logs ?? []) as BodyLog[];
  const lastHeight = bodyLogs[0]?.height_cm;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Berat Badan</h1>
      <BodyLogForm lastHeight={lastHeight} />
      <BodyLogChart logs={bodyLogs} />
      <BodyLogList logs={bodyLogs} />
    </div>
  );
}
```

- [ ] **Step 6: Test in browser**

Visit `/body-log` → add a weight entry → verify it shows in chart and list → delete it → verify removed.

- [ ] **Step 7: Commit**

```bash
git add src/actions/body-logs.ts src/components/body-log/ src/app/(user)/body-log/
git commit -m "feat: add body log with form, chart, and history"
```

---

### Task 8: Meals Feature (List + Manual Add)

**Files:**
- Create: `src/actions/meals.ts`, `src/components/meals/meal-list.tsx`, `src/components/meals/meal-edit-form.tsx`, `src/app/(user)/meals/page.tsx`

- [ ] **Step 1: Create meals server actions**

Create `src/actions/meals.ts`:

```ts
"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { analyzeFoodImage } from "@/lib/openai";
import type { AiFoodAnalysis, MealType } from "@/types";

export async function addMeal(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase.from("meals").insert({
    user_id: user.id,
    meal_type: formData.get("meal_type") as MealType,
    description: formData.get("description") as string,
    calories: parseInt(formData.get("calories") as string),
    protein: parseFloat(formData.get("protein") as string),
    carbs: parseFloat(formData.get("carbs") as string),
    fat: parseFloat(formData.get("fat") as string),
    image_url: (formData.get("image_url") as string) || null,
    ai_response: formData.get("ai_response")
      ? JSON.parse(formData.get("ai_response") as string)
      : null,
  });

  if (error) return { error: error.message };

  revalidatePath("/meals");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function deleteMeal(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("meals").delete().eq("id", id);

  if (error) return { error: error.message };

  revalidatePath("/meals");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function scanMealImage(imageUrl: string): Promise<{ data?: AiFoodAnalysis; error?: string }> {
  try {
    const analysis = await analyzeFoodImage(imageUrl);
    return { data: analysis };
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Failed to analyze image" };
  }
}
```

- [ ] **Step 2: Create meal edit/add form**

Create `src/components/meals/meal-edit-form.tsx`:

```tsx
"use client";

import { useState } from "react";
import { addMeal } from "@/actions/meals";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AiFoodAnalysis } from "@/types";

interface MealEditFormProps {
  initialData?: AiFoodAnalysis;
  imageUrl?: string;
  aiResponse?: Record<string, unknown>;
  onSuccess?: () => void;
}

export function MealEditForm({ initialData, imageUrl, aiResponse, onSuccess }: MealEditFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mealType, setMealType] = useState("lunch");

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    formData.set("meal_type", mealType);
    if (imageUrl) formData.set("image_url", imageUrl);
    if (aiResponse) formData.set("ai_response", JSON.stringify(aiResponse));
    const result = await addMeal(formData);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    } else {
      onSuccess?.();
      setLoading(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{initialData ? "Konfirmasi & Edit Hasil AI" : "Tambah Makanan Manual"}</CardTitle>
      </CardHeader>
      <CardContent>
        <form action={handleSubmit} className="space-y-4">
          {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">{error}</div>}
          <div className="space-y-2">
            <Label htmlFor="description">Nama Makanan</Label>
            <Input id="description" name="description" required defaultValue={initialData?.description ?? ""} placeholder="Nasi Goreng" />
          </div>
          <div className="space-y-2">
            <Label>Tipe</Label>
            <Select value={mealType} onValueChange={setMealType}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="breakfast">Sarapan</SelectItem>
                <SelectItem value="lunch">Makan Siang</SelectItem>
                <SelectItem value="dinner">Makan Malam</SelectItem>
                <SelectItem value="snack">Snack</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="calories">Kalori (kcal)</Label>
              <Input id="calories" name="calories" type="number" required defaultValue={initialData?.calories ?? ""} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="protein">Protein (g)</Label>
              <Input id="protein" name="protein" type="number" step="0.1" required defaultValue={initialData?.protein ?? ""} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="carbs">Karbo (g)</Label>
              <Input id="carbs" name="carbs" type="number" step="0.1" required defaultValue={initialData?.carbs ?? ""} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fat">Lemak (g)</Label>
              <Input id="fat" name="fat" type="number" step="0.1" required defaultValue={initialData?.fat ?? ""} />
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
```

- [ ] **Step 3: Create meal list component**

Create `src/components/meals/meal-list.tsx`:

```tsx
"use client";

import { deleteMeal } from "@/actions/meals";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Meal } from "@/types";
import { format } from "date-fns";
import { id } from "date-fns/locale";

const mealTypeLabel: Record<string, string> = {
  breakfast: "Sarapan",
  lunch: "Siang",
  dinner: "Malam",
  snack: "Snack",
};

export function MealList({ meals }: { meals: Meal[] }) {
  if (meals.length === 0) {
    return <p className="text-muted-foreground text-sm">Belum ada data makanan.</p>;
  }

  return (
    <div className="space-y-3">
      {meals.map((meal) => (
        <div key={meal.id} className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm">
          <div className="flex items-center gap-4">
            {meal.image_url ? (
              <img src={meal.image_url} alt={meal.description} className="w-12 h-12 rounded-lg object-cover" />
            ) : (
              <div className="w-12 h-12 rounded-lg bg-primary-light flex items-center justify-center text-lg">🍽️</div>
            )}
            <div>
              <p className="font-semibold">{meal.description}</p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Badge variant="outline">{mealTypeLabel[meal.meal_type]}</Badge>
                <span>{format(new Date(meal.logged_at), "dd MMM, HH:mm", { locale: id })}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="font-bold">{meal.calories} kcal</p>
              <p className="text-xs text-muted-foreground">
                P:{meal.protein}g · C:{meal.carbs}g · F:{meal.fat}g
              </p>
            </div>
            <Button variant="ghost" size="sm" className="text-red-500" onClick={() => deleteMeal(meal.id)}>
              Hapus
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
```

- [ ] **Step 4: Create meals page**

Create `src/app/(user)/meals/page.tsx`:

```tsx
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { MealList } from "@/components/meals/meal-list";
import { MealEditForm } from "@/components/meals/meal-edit-form";
import type { Meal } from "@/types";

export default async function MealsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data } = await supabase
    .from("meals")
    .select("*")
    .eq("user_id", user!.id)
    .order("logged_at", { ascending: false })
    .limit(50);

  const meals = (data ?? []) as Meal[];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Makanan</h1>
        <Link href="/meals/scan">
          <Button className="bg-primary text-dark hover:bg-primary-dark font-semibold">
            📷 Scan Makanan (AI)
          </Button>
        </Link>
      </div>
      <MealEditForm />
      <MealList meals={meals} />
    </div>
  );
}
```

- [ ] **Step 5: Test in browser**

Visit `/meals` → add a meal manually → verify it appears in list → delete it.

- [ ] **Step 6: Commit**

```bash
git add src/actions/meals.ts src/components/meals/ src/app/(user)/meals/page.tsx
git commit -m "feat: add meals list with manual entry and CRUD"
```

---

### Task 9: AI Meal Scan Page

**Files:**
- Create: `src/components/meals/meal-scan-form.tsx`, `src/app/(user)/meals/scan/page.tsx`

- [ ] **Step 1: Create meal scan form component**

Create `src/components/meals/meal-scan-form.tsx`:

```tsx
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { scanMealImage } from "@/actions/meals";
import { MealEditForm } from "./meal-edit-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { AiFoodAnalysis } from "@/types";

export function MealScanForm({ userId }: { userId: string }) {
  const [uploading, setUploading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<AiFoodAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);
    setAnalysis(null);

    const supabase = createClient();
    const filePath = `${userId}/${Date.now()}-${file.name}`;

    const { error: uploadError } = await supabase.storage
      .from("meal-images")
      .upload(filePath, file);

    if (uploadError) {
      setError("Gagal upload foto: " + uploadError.message);
      setUploading(false);
      return;
    }

    const { data: urlData } = supabase.storage
      .from("meal-images")
      .getPublicUrl(filePath);

    setImageUrl(urlData.publicUrl);
    setUploading(false);

    // Start AI analysis
    setAnalyzing(true);
    const result = await scanMealImage(urlData.publicUrl);
    if (result.error) {
      setError("AI gagal analisis: " + result.error);
    } else if (result.data) {
      setAnalysis(result.data);
    }
    setAnalyzing(false);
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>📷 Scan Makanan dengan AI</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="food-photo">Pilih atau ambil foto makanan</Label>
            <Input
              id="food-photo"
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileChange}
              disabled={uploading || analyzing}
            />
          </div>

          {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">{error}</div>}

          {uploading && <p className="text-sm text-muted-foreground">Mengupload foto...</p>}
          {analyzing && <p className="text-sm text-muted-foreground">AI sedang menganalisis foto makanan kamu...</p>}

          {imageUrl && (
            <div className="rounded-xl overflow-hidden border">
              <img src={imageUrl} alt="Foto makanan" className="w-full max-h-64 object-cover" />
            </div>
          )}
        </CardContent>
      </Card>

      {analysis && imageUrl && (
        <MealEditForm
          initialData={analysis}
          imageUrl={imageUrl}
          aiResponse={analysis as unknown as Record<string, unknown>}
        />
      )}
    </div>
  );
}
```

- [ ] **Step 2: Create scan page**

Create `src/app/(user)/meals/scan/page.tsx`:

```tsx
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { MealScanForm } from "@/components/meals/meal-scan-form";

export default async function MealScanPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Scan Makanan</h1>
        <Link href="/meals">
          <Button variant="outline">← Kembali</Button>
        </Link>
      </div>
      <MealScanForm userId={user!.id} />
    </div>
  );
}
```

- [ ] **Step 3: Test in browser**

Visit `/meals/scan` → upload a food photo → wait for AI analysis → edit if needed → save → verify in `/meals` list.

- [ ] **Step 4: Commit**

```bash
git add src/components/meals/meal-scan-form.tsx src/app/(user)/meals/scan/
git commit -m "feat: add AI food scan with GPT-4o Vision"
```

---

### Task 10: Exercises Feature

**Files:**
- Create: `src/actions/exercises.ts`, `src/components/exercises/exercise-form.tsx`, `src/components/exercises/exercise-list.tsx`, `src/app/(user)/exercises/page.tsx`

- [ ] **Step 1: Create exercise server actions**

Create `src/actions/exercises.ts`:

```ts
"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function addExercise(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase.from("exercises").insert({
    user_id: user.id,
    activity_name: formData.get("activity_name") as string,
    duration_minutes: parseInt(formData.get("duration_minutes") as string),
    calories_burned: parseInt(formData.get("calories_burned") as string),
  });

  if (error) return { error: error.message };

  revalidatePath("/exercises");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function deleteExercise(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("exercises").delete().eq("id", id);

  if (error) return { error: error.message };

  revalidatePath("/exercises");
  revalidatePath("/dashboard");
  return { success: true };
}
```

- [ ] **Step 2: Create exercise form**

Create `src/components/exercises/exercise-form.tsx`:

```tsx
"use client";

import { useState } from "react";
import { addExercise } from "@/actions/exercises";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ExerciseForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    const result = await addExercise(formData);
    if (result?.error) setError(result.error);
    setLoading(false);
  }

  return (
    <Card>
      <CardHeader><CardTitle>Tambah Aktivitas</CardTitle></CardHeader>
      <CardContent>
        <form action={handleSubmit} className="space-y-4">
          {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">{error}</div>}
          <div className="space-y-2">
            <Label htmlFor="activity_name">Jenis Olahraga</Label>
            <Input id="activity_name" name="activity_name" required placeholder="Jogging, Renang, Push-up..." />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="duration_minutes">Durasi (menit)</Label>
              <Input id="duration_minutes" name="duration_minutes" type="number" required placeholder="30" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="calories_burned">Kalori Terbakar (kcal)</Label>
              <Input id="calories_burned" name="calories_burned" type="number" required placeholder="250" />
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
```

- [ ] **Step 3: Create exercise list**

Create `src/components/exercises/exercise-list.tsx`:

```tsx
"use client";

import { deleteExercise } from "@/actions/exercises";
import { Button } from "@/components/ui/button";
import type { Exercise } from "@/types";
import { format } from "date-fns";
import { id } from "date-fns/locale";

export function ExerciseList({ exercises }: { exercises: Exercise[] }) {
  if (exercises.length === 0) {
    return <p className="text-muted-foreground text-sm">Belum ada data olahraga.</p>;
  }

  return (
    <div className="space-y-3">
      {exercises.map((ex) => (
        <div key={ex.id} className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm">
          <div>
            <p className="font-semibold">{ex.activity_name}</p>
            <p className="text-sm text-muted-foreground">
              {ex.duration_minutes} menit · {format(new Date(ex.logged_at), "dd MMM, HH:mm", { locale: id })}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <p className="font-bold text-orange-600">-{ex.calories_burned} kcal</p>
            <Button variant="ghost" size="sm" className="text-red-500" onClick={() => deleteExercise(ex.id)}>
              Hapus
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
```

- [ ] **Step 4: Create exercises page**

Create `src/app/(user)/exercises/page.tsx`:

```tsx
import { createClient } from "@/lib/supabase/server";
import { ExerciseForm } from "@/components/exercises/exercise-form";
import { ExerciseList } from "@/components/exercises/exercise-list";
import type { Exercise } from "@/types";

export default async function ExercisesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data } = await supabase
    .from("exercises")
    .select("*")
    .eq("user_id", user!.id)
    .order("logged_at", { ascending: false })
    .limit(50);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Olahraga</h1>
      <ExerciseForm />
      <ExerciseList exercises={(data ?? []) as Exercise[]} />
    </div>
  );
}
```

- [ ] **Step 5: Test in browser and commit**

Visit `/exercises` → add exercise → verify list → delete.

```bash
git add src/actions/exercises.ts src/components/exercises/ src/app/(user)/exercises/
git commit -m "feat: add exercise logging with form and history"
```

---

### Task 11: Daily Log Feature

**Files:**
- Create: `src/actions/daily-logs.ts`, `src/components/daily-log/daily-log-form.tsx`, `src/components/daily-log/daily-log-list.tsx`, `src/app/(user)/daily-log/page.tsx`

- [ ] **Step 1: Create daily log server actions**

Create `src/actions/daily-logs.ts`:

```ts
"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { Mood } from "@/types";

export async function upsertDailyLog(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return { error: "Not authenticated" };

  const date = formData.get("date") as string;
  const notes = formData.get("notes") as string;
  const mood = (formData.get("mood") as Mood) || null;
  const waterMl = formData.get("water_ml") ? parseInt(formData.get("water_ml") as string) : null;

  const { error } = await supabase.from("daily_logs").upsert(
    { user_id: user.id, date, notes, mood, water_ml: waterMl },
    { onConflict: "user_id,date" }
  );

  if (error) return { error: error.message };

  revalidatePath("/daily-log");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function deleteDailyLog(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("daily_logs").delete().eq("id", id);

  if (error) return { error: error.message };

  revalidatePath("/daily-log");
  return { success: true };
}
```

- [ ] **Step 2: Create daily log form**

Create `src/components/daily-log/daily-log-form.tsx`:

```tsx
"use client";

import { useState } from "react";
import { upsertDailyLog } from "@/actions/daily-logs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const today = new Date().toISOString().split("T")[0];

export function DailyLogForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mood, setMood] = useState("");

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError(null);
    if (mood) formData.set("mood", mood);
    const result = await upsertDailyLog(formData);
    if (result?.error) setError(result.error);
    setLoading(false);
  }

  return (
    <Card>
      <CardHeader><CardTitle>Catatan Hari Ini</CardTitle></CardHeader>
      <CardContent>
        <form action={handleSubmit} className="space-y-4">
          {error && <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg">{error}</div>}
          <div className="space-y-2">
            <Label htmlFor="date">Tanggal</Label>
            <Input id="date" name="date" type="date" defaultValue={today} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="notes">Catatan</Label>
            <Textarea id="notes" name="notes" placeholder="Hari ini aku makan teratur, olahraga pagi..." rows={3} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Mood</Label>
              <Select value={mood} onValueChange={setMood}>
                <SelectTrigger><SelectValue placeholder="Pilih mood" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="happy">😊 Happy</SelectItem>
                  <SelectItem value="neutral">😐 Neutral</SelectItem>
                  <SelectItem value="sad">😢 Sad</SelectItem>
                  <SelectItem value="tired">😴 Tired</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="water_ml">Air Minum (ml)</Label>
              <Input id="water_ml" name="water_ml" type="number" placeholder="2000" />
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
```

- [ ] **Step 3: Create daily log list**

Create `src/components/daily-log/daily-log-list.tsx`:

```tsx
"use client";

import { deleteDailyLog } from "@/actions/daily-logs";
import { Button } from "@/components/ui/button";
import type { DailyLog } from "@/types";
import { format } from "date-fns";
import { id } from "date-fns/locale";

const moodEmoji: Record<string, string> = {
  happy: "😊",
  neutral: "😐",
  sad: "😢",
  tired: "😴",
};

export function DailyLogList({ logs }: { logs: DailyLog[] }) {
  if (logs.length === 0) {
    return <p className="text-muted-foreground text-sm">Belum ada catatan harian.</p>;
  }

  return (
    <div className="space-y-3">
      {logs.map((log) => (
        <div key={log.id} className="p-4 bg-white rounded-xl shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <p className="font-semibold">{format(new Date(log.date), "dd MMMM yyyy", { locale: id })}</p>
              {log.mood && <span>{moodEmoji[log.mood]}</span>}
            </div>
            <Button variant="ghost" size="sm" className="text-red-500" onClick={() => deleteDailyLog(log.id)}>
              Hapus
            </Button>
          </div>
          {log.notes && <p className="text-sm text-muted-foreground">{log.notes}</p>}
          {log.water_ml && <p className="text-xs text-blue-500 mt-1">💧 {log.water_ml} ml</p>}
        </div>
      ))}
    </div>
  );
}
```

- [ ] **Step 4: Create daily log page**

Create `src/app/(user)/daily-log/page.tsx`:

```tsx
import { createClient } from "@/lib/supabase/server";
import { DailyLogForm } from "@/components/daily-log/daily-log-form";
import { DailyLogList } from "@/components/daily-log/daily-log-list";
import type { DailyLog } from "@/types";

export default async function DailyLogPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data } = await supabase
    .from("daily_logs")
    .select("*")
    .eq("user_id", user!.id)
    .order("date", { ascending: false })
    .limit(30);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Log Harian</h1>
      <DailyLogForm />
      <DailyLogList logs={(data ?? []) as DailyLog[]} />
    </div>
  );
}
```

- [ ] **Step 5: Test in browser and commit**

Visit `/daily-log` → add entry → verify list → delete.

```bash
git add src/actions/daily-logs.ts src/components/daily-log/ src/app/(user)/daily-log/
git commit -m "feat: add daily log with mood and water tracking"
```

---

### Task 12: Profile & Goals Page

**Files:**
- Create: `src/actions/goals.ts`, `src/components/profile/profile-form.tsx`, `src/components/profile/goal-form.tsx`, `src/app/(user)/profile/page.tsx`

- [ ] **Step 1: Create goals server actions**

Create `src/actions/goals.ts`:

```ts
"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function updateProfile(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase
    .from("profiles")
    .update({ full_name: formData.get("full_name") as string })
    .eq("id", user.id);

  if (error) return { error: error.message };

  revalidatePath("/profile");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function upsertGoal(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) return { error: "Not authenticated" };

  // Deactivate existing active goals
  await supabase
    .from("goals")
    .update({ status: "abandoned" })
    .eq("user_id", user.id)
    .eq("status", "active");

  const { error } = await supabase.from("goals").insert({
    user_id: user.id,
    target_weight_kg: parseFloat(formData.get("target_weight_kg") as string),
    daily_calorie_target: parseInt(formData.get("daily_calorie_target") as string),
    daily_protein_target: parseInt(formData.get("daily_protein_target") as string),
    daily_carbs_target: parseInt(formData.get("daily_carbs_target") as string),
    daily_fat_target: parseInt(formData.get("daily_fat_target") as string),
    deadline: (formData.get("deadline") as string) || null,
  });

  if (error) return { error: error.message };

  revalidatePath("/profile");
  revalidatePath("/dashboard");
  return { success: true };
}
```

- [ ] **Step 2: Create profile form**

Create `src/components/profile/profile-form.tsx`:

```tsx
"use client";

import { useState } from "react";
import { updateProfile } from "@/actions/goals";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Profile } from "@/types";

export function ProfileForm({ profile }: { profile: Profile }) {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    await updateProfile(formData);
    setLoading(false);
  }

  return (
    <Card>
      <CardHeader><CardTitle>Profil</CardTitle></CardHeader>
      <CardContent>
        <form action={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="full_name">Nama Lengkap</Label>
            <Input id="full_name" name="full_name" defaultValue={profile.full_name} required />
          </div>
          <Button type="submit" className="bg-primary text-dark hover:bg-primary-dark font-semibold" disabled={loading}>
            {loading ? "Menyimpan..." : "Simpan"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
```

- [ ] **Step 3: Create goal form**

Create `src/components/profile/goal-form.tsx`:

```tsx
"use client";

import { useState } from "react";
import { upsertGoal } from "@/actions/goals";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import type { Goal } from "@/types";

export function GoalForm({ currentGoal }: { currentGoal: Goal | null }) {
  const [loading, setLoading] = useState(false);

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    await upsertGoal(formData);
    setLoading(false);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Target Diet</CardTitle>
        <CardDescription>
          {currentGoal ? "Update target kamu. Target lama akan otomatis di-nonaktifkan." : "Set target diet pertama kamu."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="target_weight_kg">Target Berat (kg)</Label>
              <Input id="target_weight_kg" name="target_weight_kg" type="number" step="0.1" required defaultValue={currentGoal?.target_weight_kg ?? ""} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="deadline">Deadline (opsional)</Label>
              <Input id="deadline" name="deadline" type="date" defaultValue={currentGoal?.deadline ?? ""} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="daily_calorie_target">Kalori Harian (kcal)</Label>
              <Input id="daily_calorie_target" name="daily_calorie_target" type="number" required defaultValue={currentGoal?.daily_calorie_target ?? 2000} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="daily_protein_target">Protein Harian (g)</Label>
              <Input id="daily_protein_target" name="daily_protein_target" type="number" required defaultValue={currentGoal?.daily_protein_target ?? 50} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="daily_carbs_target">Karbo Harian (g)</Label>
              <Input id="daily_carbs_target" name="daily_carbs_target" type="number" required defaultValue={currentGoal?.daily_carbs_target ?? 250} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="daily_fat_target">Lemak Harian (g)</Label>
              <Input id="daily_fat_target" name="daily_fat_target" type="number" required defaultValue={currentGoal?.daily_fat_target ?? 65} />
            </div>
          </div>
          <Button type="submit" className="bg-primary text-dark hover:bg-primary-dark font-semibold" disabled={loading}>
            {loading ? "Menyimpan..." : "Set Target"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
```

- [ ] **Step 4: Create profile page**

Create `src/app/(user)/profile/page.tsx`:

```tsx
import { createClient } from "@/lib/supabase/server";
import { ProfileForm } from "@/components/profile/profile-form";
import { GoalForm } from "@/components/profile/goal-form";
import type { Profile, Goal } from "@/types";

export default async function ProfilePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user!.id)
    .single();

  const { data: goal } = await supabase
    .from("goals")
    .select("*")
    .eq("user_id", user!.id)
    .eq("status", "active")
    .single();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Profil & Target</h1>
      <ProfileForm profile={profile as Profile} />
      <GoalForm currentGoal={(goal as Goal) ?? null} />
    </div>
  );
}
```

- [ ] **Step 5: Test in browser and commit**

Visit `/profile` → update name → set goal → verify both saved.

```bash
git add src/actions/goals.ts src/components/profile/ src/app/(user)/profile/
git commit -m "feat: add profile editing and goal setting"
```

---

### Task 13: User Dashboard

**Files:**
- Create: `src/components/dashboard/weight-card.tsx`, `src/components/dashboard/calorie-card.tsx`, `src/components/dashboard/streak-card.tsx`, `src/components/dashboard/weight-chart.tsx`, `src/components/dashboard/macro-bars.tsx`, `src/components/dashboard/recent-meals.tsx`, `src/components/dashboard/today-exercises.tsx`
- Modify: `src/app/(user)/dashboard/page.tsx`

- [ ] **Step 1: Create weight card**

Create `src/components/dashboard/weight-card.tsx`:

```tsx
import { Card, CardContent } from "@/components/ui/card";
import type { BodyLog, Goal } from "@/types";

export function WeightCard({ latestLog, goal }: { latestLog: BodyLog | null; goal: Goal | null }) {
  const current = latestLog?.weight_kg ?? 0;
  const target = goal?.target_weight_kg ?? 0;
  const diff = target ? (current - target).toFixed(1) : null;

  return (
    <Card className="bg-primary">
      <CardContent className="pt-6 text-center">
        <p className="text-sm text-dark/70">Berat Sekarang</p>
        <p className="text-4xl font-bold text-dark">{current ? `${current} kg` : "—"}</p>
        {diff && <p className="text-sm text-dark/60">Target: {target} kg ({Number(diff) > 0 ? `-${diff}` : `+${Math.abs(Number(diff))}`} kg lagi)</p>}
      </CardContent>
    </Card>
  );
}
```

- [ ] **Step 2: Create calorie card**

Create `src/components/dashboard/calorie-card.tsx`:

```tsx
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { Goal } from "@/types";

export function CalorieCard({ totalCalories, goal }: { totalCalories: number; goal: Goal | null }) {
  const target = goal?.daily_calorie_target ?? 2000;
  const pct = Math.min((totalCalories / target) * 100, 100);

  return (
    <Card className="border-2 border-primary">
      <CardContent className="pt-6 text-center">
        <p className="text-sm text-muted-foreground">Kalori Hari Ini</p>
        <p className="text-4xl font-bold">{totalCalories.toLocaleString()}</p>
        <p className="text-sm text-muted-foreground">/ {target.toLocaleString()} kcal</p>
        <Progress value={pct} className="mt-3 h-2" />
      </CardContent>
    </Card>
  );
}
```

- [ ] **Step 3: Create streak card**

Create `src/components/dashboard/streak-card.tsx`:

```tsx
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
```

- [ ] **Step 4: Create weight chart**

Create `src/components/dashboard/weight-chart.tsx`:

```tsx
"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { BodyLog } from "@/types";
import { format } from "date-fns";

export function WeightChart({ logs }: { logs: BodyLog[] }) {
  const data = [...logs]
    .sort((a, b) => new Date(a.logged_at).getTime() - new Date(b.logged_at).getTime())
    .map((l) => ({ date: format(new Date(l.logged_at), "dd MMM"), weight: l.weight_kg }));

  return (
    <Card>
      <CardHeader><CardTitle>📈 Progress Berat Badan</CardTitle></CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <p className="text-muted-foreground text-sm">Belum ada data.</p>
        ) : (
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" fontSize={12} />
              <YAxis domain={["auto", "auto"]} fontSize={12} />
              <Tooltip />
              <Line type="monotone" dataKey="weight" stroke="#FFD600" strokeWidth={2} dot={{ fill: "#FFD600" }} />
            </LineChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}
```

- [ ] **Step 5: Create macro bars**

Create `src/components/dashboard/macro-bars.tsx`:

```tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { Goal } from "@/types";

interface MacroBarsProps {
  protein: number;
  carbs: number;
  fat: number;
  goal: Goal | null;
}

export function MacroBars({ protein, carbs, fat, goal }: MacroBarsProps) {
  const targets = {
    protein: goal?.daily_protein_target ?? 50,
    carbs: goal?.daily_carbs_target ?? 250,
    fat: goal?.daily_fat_target ?? 65,
  };

  const items = [
    { label: "Protein", current: protein, target: targets.protein, color: "bg-accent-red" },
    { label: "Karbo", current: carbs, target: targets.carbs, color: "bg-primary" },
    { label: "Lemak", current: fat, target: targets.fat, color: "bg-accent-teal" },
  ];

  return (
    <Card>
      <CardHeader><CardTitle>🥗 Macro Hari Ini</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        {items.map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-sm mb-1">
              <span>{item.label}</span>
              <span className="font-semibold">{Math.round(item.current)}/{item.target}g</span>
            </div>
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${item.color}`}
                style={{ width: `${Math.min((item.current / item.target) * 100, 100)}%` }}
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
```

- [ ] **Step 6: Create recent meals**

Create `src/components/dashboard/recent-meals.tsx`:

```tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Meal } from "@/types";

const mealTypeLabel: Record<string, string> = {
  breakfast: "Sarapan",
  lunch: "Siang",
  dinner: "Malam",
  snack: "Snack",
};

export function RecentMeals({ meals }: { meals: Meal[] }) {
  return (
    <Card>
      <CardHeader><CardTitle>🍽️ Makanan Terakhir</CardTitle></CardHeader>
      <CardContent>
        {meals.length === 0 ? (
          <p className="text-muted-foreground text-sm">Belum ada data.</p>
        ) : (
          <div className="space-y-3">
            {meals.map((meal) => (
              <div key={meal.id} className="flex items-center gap-3">
                {meal.image_url ? (
                  <img src={meal.image_url} alt="" className="w-10 h-10 rounded-lg object-cover" />
                ) : (
                  <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center">🍽️</div>
                )}
                <div className="flex-1">
                  <p className="text-sm font-medium">{meal.description}</p>
                  <p className="text-xs text-muted-foreground">{mealTypeLabel[meal.meal_type]}</p>
                </div>
                <p className="text-sm font-bold">{meal.calories} kcal</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
```

- [ ] **Step 7: Create today exercises**

Create `src/components/dashboard/today-exercises.tsx`:

```tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Exercise } from "@/types";

export function TodayExercises({ exercises }: { exercises: Exercise[] }) {
  const totalBurned = exercises.reduce((sum, e) => sum + e.calories_burned, 0);

  return (
    <Card>
      <CardHeader><CardTitle>🏃 Aktivitas Hari Ini</CardTitle></CardHeader>
      <CardContent>
        {exercises.length === 0 ? (
          <p className="text-muted-foreground text-sm">Belum ada olahraga hari ini.</p>
        ) : (
          <>
            <div className="space-y-2">
              {exercises.map((ex) => (
                <div key={ex.id} className="flex justify-between text-sm">
                  <span>{ex.activity_name} <span className="text-muted-foreground">({ex.duration_minutes} min)</span></span>
                  <span className="text-orange-600">-{ex.calories_burned} kcal</span>
                </div>
              ))}
            </div>
            <div className="mt-3 p-2 bg-primary-light rounded-lg text-center text-sm border border-primary">
              Total terbakar: <strong>{totalBurned} kcal</strong>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
```

- [ ] **Step 8: Update dashboard page with all widgets**

Replace `src/app/(user)/dashboard/page.tsx`:

```tsx
import { createClient } from "@/lib/supabase/server";
import { WeightCard } from "@/components/dashboard/weight-card";
import { CalorieCard } from "@/components/dashboard/calorie-card";
import { StreakCard } from "@/components/dashboard/streak-card";
import { WeightChart } from "@/components/dashboard/weight-chart";
import { MacroBars } from "@/components/dashboard/macro-bars";
import { RecentMeals } from "@/components/dashboard/recent-meals";
import { TodayExercises } from "@/components/dashboard/today-exercises";
import type { BodyLog, Meal, Exercise, Goal } from "@/types";

async function calculateStreak(supabase: ReturnType<Awaited<ReturnType<typeof createClient>> extends infer T ? () => T : never> extends () => infer R ? R : never, userId: string): Promise<number> {
  // Get distinct dates where user has any log (meals, exercises, or body_logs)
  const today = new Date();
  let streak = 0;

  for (let i = 0; i < 365; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];
    const startOfDay = `${dateStr}T00:00:00`;
    const endOfDay = `${dateStr}T23:59:59`;

    const [meals, exercises, bodyLogs] = await Promise.all([
      supabase.from("meals").select("id", { count: "exact", head: true }).eq("user_id", userId).gte("logged_at", startOfDay).lte("logged_at", endOfDay),
      supabase.from("exercises").select("id", { count: "exact", head: true }).eq("user_id", userId).gte("logged_at", startOfDay).lte("logged_at", endOfDay),
      supabase.from("body_logs").select("id", { count: "exact", head: true }).eq("user_id", userId).gte("logged_at", startOfDay).lte("logged_at", endOfDay),
    ]);

    const hasLog = (meals.count ?? 0) > 0 || (exercises.count ?? 0) > 0 || (bodyLogs.count ?? 0) > 0;
    if (hasLog) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const userId = user!.id;

  const today = new Date().toISOString().split("T")[0];
  const startOfDay = `${today}T00:00:00`;
  const endOfDay = `${today}T23:59:59`;

  // Fetch all data in parallel
  const [bodyLogsRes, goalRes, todayMealsRes, recentMealsRes, todayExercisesRes, streak] = await Promise.all([
    supabase.from("body_logs").select("*").eq("user_id", userId).order("logged_at", { ascending: false }).limit(30),
    supabase.from("goals").select("*").eq("user_id", userId).eq("status", "active").single(),
    supabase.from("meals").select("*").eq("user_id", userId).gte("logged_at", startOfDay).lte("logged_at", endOfDay),
    supabase.from("meals").select("*").eq("user_id", userId).order("logged_at", { ascending: false }).limit(3),
    supabase.from("exercises").select("*").eq("user_id", userId).gte("logged_at", startOfDay).lte("logged_at", endOfDay),
    calculateStreak(supabase, userId),
  ]);

  const bodyLogs = (bodyLogsRes.data ?? []) as BodyLog[];
  const goal = (goalRes.data as Goal) ?? null;
  const todayMeals = (todayMealsRes.data ?? []) as Meal[];
  const recentMeals = (recentMealsRes.data ?? []) as Meal[];
  const todayExercises = (todayExercisesRes.data ?? []) as Exercise[];

  const totalCalories = todayMeals.reduce((s, m) => s + m.calories, 0);
  const totalProtein = todayMeals.reduce((s, m) => s + m.protein, 0);
  const totalCarbs = todayMeals.reduce((s, m) => s + m.carbs, 0);
  const totalFat = todayMeals.reduce((s, m) => s + m.fat, 0);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      {/* Top row: 3 stat cards */}
      <div className="grid grid-cols-3 gap-4">
        <WeightCard latestLog={bodyLogs[0] ?? null} goal={goal} />
        <CalorieCard totalCalories={totalCalories} goal={goal} />
        <StreakCard streak={streak} />
      </div>

      {/* Middle row: chart + macros */}
      <div className="grid grid-cols-3 gap-4">
        <div className="col-span-2">
          <WeightChart logs={bodyLogs} />
        </div>
        <MacroBars protein={totalProtein} carbs={totalCarbs} fat={totalFat} goal={goal} />
      </div>

      {/* Bottom row: recent meals + exercises */}
      <div className="grid grid-cols-2 gap-4">
        <RecentMeals meals={recentMeals} />
        <TodayExercises exercises={todayExercises} />
      </div>
    </div>
  );
}
```

- [ ] **Step 9: Test in browser**

Visit `/dashboard` → verify all widgets render with data (or empty state messages).

- [ ] **Step 10: Commit**

```bash
git add src/components/dashboard/ src/app/(user)/dashboard/
git commit -m "feat: add user dashboard with all widgets"
```

---

### Task 14: Admin Layout & Dashboard

**Files:**
- Create: `src/components/admin-nav.tsx`, `src/app/admin/layout.tsx`, `src/components/admin/stats-cards.tsx`, `src/components/admin/user-table.tsx`, `src/app/admin/page.tsx`

- [ ] **Step 1: Create admin navigation**

Create `src/components/admin-nav.tsx`:

```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logout } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: "📊" },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-dark text-white flex flex-col z-50">
      <div className="p-6 border-b border-white/10">
        <h1 className="text-xl font-bold">
          <span className="text-primary">Diet</span>Track
          <span className="text-xs ml-2 bg-primary text-dark px-2 py-0.5 rounded">Admin</span>
        </h1>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors",
              pathname === item.href
                ? "bg-primary text-dark font-semibold"
                : "text-white/70 hover:text-white hover:bg-white/10"
            )}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-white/10">
        <form action={logout}>
          <Button type="submit" variant="ghost" className="w-full justify-start text-white/70 hover:text-white hover:bg-white/10">
            🚪 Keluar
          </Button>
        </form>
      </div>
    </aside>
  );
}
```

- [ ] **Step 2: Create admin layout**

Create `src/app/admin/layout.tsx`:

```tsx
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { AdminNav } from "@/components/admin-nav";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin") redirect("/dashboard");

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <AdminNav />
      <main className="ml-64 p-8">{children}</main>
    </div>
  );
}
```

- [ ] **Step 3: Create admin stats cards**

Create `src/components/admin/stats-cards.tsx`:

```tsx
import { Card, CardContent } from "@/components/ui/card";

interface StatsCardsProps {
  totalUsers: number;
  activeToday: number;
  avgCalories: number;
}

export function StatsCards({ totalUsers, activeToday, avgCalories }: StatsCardsProps) {
  const stats = [
    { label: "Total Users", value: totalUsers, color: "bg-dark text-white" },
    { label: "Aktif Hari Ini", value: activeToday, color: "bg-dark text-white" },
    { label: "Avg Kalori/User", value: avgCalories.toLocaleString(), color: "bg-dark text-white" },
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {stats.map((s) => (
        <Card key={s.label} className={s.color}>
          <CardContent className="pt-6 text-center">
            <p className="text-sm text-primary">{s.label}</p>
            <p className="text-4xl font-bold">{s.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
```

- [ ] **Step 4: Create user table**

Create `src/components/admin/user-table.tsx`:

```tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface UserRow {
  id: string;
  full_name: string;
  latest_weight: number | null;
  target_weight: number | null;
  streak: number;
  last_active: string | null;
}

export function UserTable({ users }: { users: UserRow[] }) {
  const [search, setSearch] = useState("");

  const filtered = users.filter((u) =>
    u.full_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-lg">👥 Daftar User</h3>
        <Input
          placeholder="Cari user..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-64 border-2 border-primary"
        />
      </div>
      <Table>
        <TableHeader>
          <TableRow className="border-b-2 border-primary">
            <TableHead>Nama</TableHead>
            <TableHead>Berat</TableHead>
            <TableHead>Target</TableHead>
            <TableHead>Streak</TableHead>
            <TableHead>Last Active</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map((u) => (
            <TableRow key={u.id}>
              <TableCell>
                <Link href={`/admin/users/${u.id}`} className="font-medium underline decoration-primary hover:text-primary">
                  {u.full_name || "No name"}
                </Link>
              </TableCell>
              <TableCell>{u.latest_weight ? `${u.latest_weight} kg` : "—"}</TableCell>
              <TableCell>{u.target_weight ? `${u.target_weight} kg` : "—"}</TableCell>
              <TableCell>🔥 {u.streak}</TableCell>
              <TableCell>
                {u.last_active ? (
                  <Badge variant="outline" className="bg-green-50 text-green-700">{u.last_active}</Badge>
                ) : (
                  <Badge variant="outline" className="bg-orange-50 text-orange-700">Belum aktif</Badge>
                )}
              </TableCell>
            </TableRow>
          ))}
          {filtered.length === 0 && (
            <TableRow>
              <TableCell colSpan={5} className="text-center text-muted-foreground">Tidak ada user ditemukan.</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
```

- [ ] **Step 5: Create admin dashboard page**

Create `src/app/admin/page.tsx`:

```tsx
import { createClient } from "@/lib/supabase/server";
import { StatsCards } from "@/components/admin/stats-cards";
import { UserTable } from "@/components/admin/user-table";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const today = new Date().toISOString().split("T")[0];
  const startOfDay = `${today}T00:00:00`;

  // Get all user profiles (non-admin)
  const { data: profiles } = await supabase
    .from("profiles")
    .select("*")
    .eq("role", "user")
    .order("created_at", { ascending: false });

  const allUsers = profiles ?? [];

  // Build user rows with stats
  const userRows = await Promise.all(
    allUsers.map(async (profile) => {
      const [latestBody, goal, todayMeals] = await Promise.all([
        supabase.from("body_logs").select("weight_kg").eq("user_id", profile.id).order("logged_at", { ascending: false }).limit(1).single(),
        supabase.from("goals").select("target_weight_kg").eq("user_id", profile.id).eq("status", "active").single(),
        supabase.from("meals").select("id", { count: "exact", head: true }).eq("user_id", profile.id).gte("logged_at", startOfDay),
      ]);

      return {
        id: profile.id,
        full_name: profile.full_name,
        latest_weight: latestBody.data?.weight_kg ?? null,
        target_weight: goal.data?.target_weight_kg ?? null,
        streak: 0, // simplified for admin view
        last_active: (todayMeals.count ?? 0) > 0 ? "Hari ini" : null,
      };
    })
  );

  // Calculate stats
  const totalUsers = allUsers.length;
  const activeToday = userRows.filter((u) => u.last_active).length;

  // Avg calories
  const { data: todayAllMeals } = await supabase
    .from("meals")
    .select("calories")
    .gte("logged_at", startOfDay);

  const totalCalories = (todayAllMeals ?? []).reduce((s, m) => s + m.calories, 0);
  const avgCalories = activeToday > 0 ? Math.round(totalCalories / activeToday) : 0;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <StatsCards totalUsers={totalUsers} activeToday={activeToday} avgCalories={avgCalories} />
      <UserTable users={userRows} />
    </div>
  );
}
```

- [ ] **Step 6: Test in browser**

Set a user's role to `admin` in Supabase Dashboard (update profiles table). Login → visit `/admin` → verify stats and user table.

- [ ] **Step 7: Commit**

```bash
git add src/components/admin-nav.tsx src/app/admin/ src/components/admin/
git commit -m "feat: add admin layout, dashboard stats, and user table"
```

---

### Task 15: Admin User Detail Page

**Files:**
- Create: `src/components/admin/user-detail-tabs.tsx`, `src/app/admin/users/[id]/page.tsx`

- [ ] **Step 1: Create user detail tabs component**

Create `src/components/admin/user-detail-tabs.tsx`:

```tsx
"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BodyLogChart } from "@/components/body-log/body-log-chart";
import { BodyLogList } from "@/components/body-log/body-log-list";
import { MealList } from "@/components/meals/meal-list";
import { ExerciseList } from "@/components/exercises/exercise-list";
import { DailyLogList } from "@/components/daily-log/daily-log-list";
import type { BodyLog, Meal, Exercise, DailyLog, Goal } from "@/types";

interface UserDetailTabsProps {
  bodyLogs: BodyLog[];
  meals: Meal[];
  exercises: Exercise[];
  dailyLogs: DailyLog[];
  goal: Goal | null;
}

export function UserDetailTabs({ bodyLogs, meals, exercises, dailyLogs, goal }: UserDetailTabsProps) {
  return (
    <Tabs defaultValue="meals">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="meals">Makanan</TabsTrigger>
        <TabsTrigger value="exercises">Olahraga</TabsTrigger>
        <TabsTrigger value="body">Berat Badan</TabsTrigger>
        <TabsTrigger value="daily">Log Harian</TabsTrigger>
      </TabsList>
      <TabsContent value="meals" className="mt-4">
        <MealList meals={meals} />
      </TabsContent>
      <TabsContent value="exercises" className="mt-4">
        <ExerciseList exercises={exercises} />
      </TabsContent>
      <TabsContent value="body" className="mt-4 space-y-4">
        <BodyLogChart logs={bodyLogs} />
        <BodyLogList logs={bodyLogs} />
      </TabsContent>
      <TabsContent value="daily" className="mt-4">
        <DailyLogList logs={dailyLogs} />
      </TabsContent>
    </Tabs>
  );
}
```

- [ ] **Step 2: Create user detail page**

Create `src/app/admin/users/[id]/page.tsx`:

```tsx
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { UserDetailTabs } from "@/components/admin/user-detail-tabs";
import type { Profile, BodyLog, Meal, Exercise, DailyLog, Goal } from "@/types";

export default async function AdminUserDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", id)
    .single();

  if (!profile) notFound();

  const [bodyLogsRes, mealsRes, exercisesRes, dailyLogsRes, goalRes] = await Promise.all([
    supabase.from("body_logs").select("*").eq("user_id", id).order("logged_at", { ascending: false }).limit(50),
    supabase.from("meals").select("*").eq("user_id", id).order("logged_at", { ascending: false }).limit(50),
    supabase.from("exercises").select("*").eq("user_id", id).order("logged_at", { ascending: false }).limit(50),
    supabase.from("daily_logs").select("*").eq("user_id", id).order("date", { ascending: false }).limit(30),
    supabase.from("goals").select("*").eq("user_id", id).eq("status", "active").single(),
  ]);

  const p = profile as Profile;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin"><Button variant="outline">← Kembali</Button></Link>
        <h1 className="text-2xl font-bold">{p.full_name || "User"}</h1>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-sm text-muted-foreground">Berat Terkini</p>
              <p className="text-2xl font-bold">
                {(bodyLogsRes.data as BodyLog[])?.[0]?.weight_kg ?? "—"} kg
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Target</p>
              <p className="text-2xl font-bold">
                {(goalRes.data as Goal)?.target_weight_kg ?? "—"} kg
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Meals</p>
              <p className="text-2xl font-bold">{mealsRes.data?.length ?? 0}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <UserDetailTabs
        bodyLogs={(bodyLogsRes.data ?? []) as BodyLog[]}
        meals={(mealsRes.data ?? []) as Meal[]}
        exercises={(exercisesRes.data ?? []) as Exercise[]}
        dailyLogs={(dailyLogsRes.data ?? []) as DailyLog[]}
        goal={(goalRes.data as Goal) ?? null}
      />
    </div>
  );
}
```

- [ ] **Step 3: Test in browser**

Visit `/admin` → click on a user name → verify all tabs show user data.

- [ ] **Step 4: Commit**

```bash
git add src/components/admin/user-detail-tabs.tsx src/app/admin/users/
git commit -m "feat: add admin user detail page with tabbed data view"
```

---

### Task 16: Landing Page

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Create landing page**

Replace `src/app/page.tsx`:

```tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-dark text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between p-6 max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold">
          <span className="text-primary">Diet</span>Track
        </h1>
        <div className="flex gap-3">
          <Link href="/login">
            <Button variant="ghost" className="text-white hover:text-primary">Masuk</Button>
          </Link>
          <Link href="/register">
            <Button className="bg-primary text-dark hover:bg-primary-dark font-semibold">Daftar Gratis</Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <h2 className="text-5xl font-bold mb-6">
          Pantau diet kamu dengan <span className="text-primary">AI</span>
        </h2>
        <p className="text-xl text-white/70 max-w-2xl mx-auto mb-8">
          Foto makanan kamu, biar AI yang hitung kalorinya. Track berat badan,
          olahraga, dan progress diet kamu — semua di satu tempat.
        </p>
        <Link href="/register">
          <Button size="lg" className="bg-primary text-dark hover:bg-primary-dark font-semibold text-lg px-8 py-6">
            Mulai Sekarang →
          </Button>
        </Link>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-3 gap-8">
          {[
            { icon: "📷", title: "AI Food Scanner", desc: "Foto makanan, AI langsung estimasi kalori, protein, karbo, dan lemak." },
            { icon: "📊", title: "Dashboard Lengkap", desc: "Pantau berat badan, kalori harian, macro, streak, dan progress kamu." },
            { icon: "🏃", title: "Log Aktivitas", desc: "Catat olahraga dan lihat berapa kalori yang kamu bakar hari ini." },
          ].map((f) => (
            <div key={f.title} className="bg-white/5 rounded-2xl p-8 text-center">
              <div className="text-4xl mb-4">{f.icon}</div>
              <h3 className="text-xl font-bold mb-2">{f.title}</h3>
              <p className="text-white/60">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-white/40 text-sm">
        © 2026 DietTrack. All rights reserved.
      </footer>
    </div>
  );
}
```

- [ ] **Step 2: Test in browser**

Visit `/` → verify landing page renders, "Masuk" and "Daftar" links work.

- [ ] **Step 3: Commit**

```bash
git add src/app/page.tsx
git commit -m "feat: add landing page with hero and feature highlights"
```

---

### Task 17: Final Verification

- [ ] **Step 1: Full auth flow**

Register a new user → login → verify redirect to dashboard.

- [ ] **Step 2: Body log flow**

Go to `/body-log` → add weight → check chart updates → check dashboard weight card.

- [ ] **Step 3: Meal scan flow**

Go to `/meals/scan` → upload food photo → verify AI analysis → edit if needed → save → check in `/meals` list → check dashboard calorie card.

- [ ] **Step 4: Exercise flow**

Go to `/exercises` → add exercise → verify in list → check dashboard exercise widget.

- [ ] **Step 5: Daily log flow**

Go to `/daily-log` → add entry with mood + water → verify in list.

- [ ] **Step 6: Goals flow**

Go to `/profile` → set goal → check dashboard shows progress against target.

- [ ] **Step 7: Admin flow**

Set a user's role to `admin` in Supabase → login → visit `/admin` → verify stats → click user → verify detail tabs.

- [ ] **Step 8: RLS verification**

Login as user A → note their data. Login as user B → verify they cannot see user A's data.

- [ ] **Step 9: Responsive spot check**

Open browser devtools → toggle mobile viewport → verify pages are usable (sidebar may overlap — acceptable for MVP).

- [ ] **Step 10: Final commit**

```bash
git add -A
git commit -m "chore: final cleanup and verification"
```
