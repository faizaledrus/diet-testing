# DietTrack — Platform Diet SaaS

## Context

Platform SaaS untuk orang yang mau diet. Owner (kamu) hire ahli gizi sendiri sebagai admin. User (subscriber) bayar langganan untuk akses platform yang bantu mereka tracking diet — berat badan, foto makanan (AI-powered calorie estimation), log harian, dan aktivitas olahraga. Payment belum diimplementasi di MVP.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI**: shadcn/ui
- **Backend/DB/Auth/Storage**: Supabase
- **AI Food Scanner**: OpenAI GPT-4o Vision
- **Primary Color**: #FFD600

## Roles

| Role | Deskripsi |
|------|-----------|
| **Admin** | Owner platform + ahli gizi. Bisa lihat semua data user, statistik, dan manage users. |
| **User** | Orang diet (subscriber). Input data pribadi, log makanan, olahraga, dan lihat dashboard progress. |

## Database Schema (Supabase/PostgreSQL)

### `profiles`
Extends Supabase `auth.users`.

| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK, FK → auth.users.id |
| full_name | text | |
| role | text | 'admin' \| 'user', default 'user' |
| avatar_url | text | nullable |
| created_at | timestamptz | default now() |

### `goals`
Target diet user.

| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| user_id | uuid | FK → profiles.id |
| target_weight_kg | decimal | |
| daily_calorie_target | integer | |
| daily_protein_target | integer | grams |
| daily_carbs_target | integer | grams |
| daily_fat_target | integer | grams |
| deadline | date | nullable |
| status | text | 'active' \| 'achieved' \| 'abandoned' |
| created_at | timestamptz | default now() |

### `body_logs`
Log berat badan & tinggi.

| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| user_id | uuid | FK → profiles.id |
| weight_kg | decimal | |
| height_cm | decimal | |
| logged_at | timestamptz | default now() |

### `meals`
Foto makanan + hasil analisis AI.

| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| user_id | uuid | FK → profiles.id |
| image_url | text | Path di Supabase Storage |
| meal_type | text | 'breakfast' \| 'lunch' \| 'dinner' \| 'snack' |
| description | text | Nama/deskripsi makanan |
| calories | integer | kcal |
| protein | decimal | grams |
| carbs | decimal | grams |
| fat | decimal | grams |
| ai_response | jsonb | Raw response dari GPT-4o |
| logged_at | timestamptz | default now() |

### `exercises`
Log olahraga manual.

| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| user_id | uuid | FK → profiles.id |
| activity_name | text | Nama aktivitas (jogging, renang, dll) |
| duration_minutes | integer | |
| calories_burned | integer | kcal |
| logged_at | timestamptz | default now() |

### `daily_logs`
Catatan harian.

| Column | Type | Notes |
|--------|------|-------|
| id | uuid | PK |
| user_id | uuid | FK → profiles.id |
| date | date | unique per user per day |
| notes | text | |
| mood | text | nullable (happy/neutral/sad/tired) |
| water_ml | integer | nullable |
| logged_at | timestamptz | default now() |

### Row Level Security (RLS)
- **User**: hanya bisa CRUD data sendiri (`auth.uid() = user_id`)
- **Admin**: bisa SELECT semua data (`role = 'admin'` di profiles)

## Supabase Storage

- **Bucket**: `meal-images` (public read, authenticated write)
- Upload via client → simpan path di `meals.image_url`

## Routing & Pages

```
Public:
  /                   → Landing page
  /login              → Login (Supabase Auth)
  /register           → Register (Supabase Auth)

User (protected, role: user):
  /dashboard          → Overview lengkap
  /meals              → Riwayat makanan
  /meals/scan         → Upload foto → AI analisis kalori
  /exercises          → Log & riwayat olahraga
  /body-log           → Input berat badan + grafik progress
  /daily-log          → Catatan harian
  /profile            → Edit profil & goal setting

Admin (protected, role: admin):
  /admin              → Dashboard admin (stats + list users)
  /admin/users/[id]   → Detail per user (semua data diet-nya)
```

## AI Food Scan Flow

1. User buka `/meals/scan` → pilih foto dari gallery atau ambil foto baru
2. Foto di-upload ke Supabase Storage (`meal-images` bucket)
3. Next.js Server Action:
   - Ambil foto dari storage
   - Kirim ke OpenAI GPT-4o Vision dengan prompt: "Analisis makanan di foto ini. Estimasi nama makanan, kalori (kcal), protein (g), karbohidrat (g), dan lemak (g). Jawab dalam format JSON."
   - Parse response
4. Hasil ditampilkan ke user — user bisa **edit estimasi** sebelum save
5. Data disimpan ke tabel `meals` (termasuk raw AI response di `ai_response`)

## User Dashboard Widgets

| Widget | Konten |
|--------|--------|
| **Berat Sekarang** | Card highlight: berat terkini, target, sisa kg |
| **Kalori Hari Ini** | Progress bar kalori masuk vs target harian |
| **Streak** | Jumlah hari berturut-turut user logging (minimal 1 meal OR 1 exercise OR 1 body log per hari = 1 streak day) |
| **Progress Berat Badan** | Line/bar chart berat badan over time |
| **Macro Hari Ini** | Progress bars: protein, karbo, lemak vs target |
| **Makanan Terakhir** | 3 meal entries terakhir (thumbnail + kalori) |
| **Aktivitas Hari Ini** | List olahraga hari ini + total kalori terbakar |

## Admin Dashboard

| Komponen | Konten |
|----------|--------|
| **Stat Cards** | Total users, aktif hari ini, avg kalori/user |
| **User Table** | Searchable table: nama, berat, target, streak, last active |
| **User Detail** | Klik user → lihat semua data diet user tsb (body logs, meals, exercises, daily logs, goals) |

## Color Scheme

| Token | Value | Usage |
|-------|-------|-------|
| Primary | #FFD600 | Buttons, highlights, active states, progress bars |
| Dark | #1a1a1a | Text, navbar, admin stat cards |
| Background | #fafafa | Page background |
| Card | #ffffff | Card backgrounds |
| Card shadow | rgba(0,0,0,0.08) | Subtle card elevation |
| Accent Red | #FF6B6B | Protein progress bar |
| Accent Teal | #4ECDC4 | Fat progress bar |
| Accent Yellow Light | #FFF9C4 | Subtle yellow backgrounds |
| Success | #2e7d32 / #E8F5E9 | Active status badges |
| Warning | #e65100 / #FFF3E0 | Inactive/alert badges |

## Folder Structure (Next.js 16 App Router)

```
src/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── (user)/
│   │   ├── layout.tsx              ← user layout with sidebar nav
│   │   ├── dashboard/page.tsx
│   │   ├── meals/
│   │   │   ├── page.tsx
│   │   │   └── scan/page.tsx
│   │   ├── exercises/page.tsx
│   │   ├── body-log/page.tsx
│   │   ├── daily-log/page.tsx
│   │   └── profile/page.tsx
│   ├── admin/
│   │   ├── layout.tsx              ← admin layout with admin nav
│   │   ├── page.tsx                ← admin dashboard
│   │   └── users/
│   │       └── [id]/page.tsx       ← user detail
│   ├── layout.tsx                  ← root layout
│   └── page.tsx                    ← landing page
├── components/
│   ├── ui/                         ← shadcn components
│   ├── dashboard/                  ← dashboard widgets
│   ├── meals/                      ← meal-related components
│   ├── exercises/                  ← exercise components
│   └── admin/                      ← admin components
├── lib/
│   ├── supabase/
│   │   ├── client.ts               ← browser client
│   │   ├── server.ts               ← server client
│   │   └── middleware.ts            ← auth middleware
│   ├── openai.ts                   ← GPT-4o Vision integration
│   └── utils.ts
├── actions/                        ← Server Actions
│   ├── meals.ts
│   ├── exercises.ts
│   ├── body-logs.ts
│   ├── daily-logs.ts
│   ├── goals.ts
│   └── auth.ts
└── types/
    └── index.ts                    ← TypeScript types
```

## Auth Flow

1. Register: email + password via Supabase Auth → trigger creates `profiles` row (via DB trigger or Server Action)
2. Login: Supabase Auth → session stored in cookie
3. Middleware: check session on every protected route, redirect to /login if not authenticated
4. Admin check: middleware checks `profiles.role` for `/admin/*` routes

## Verification Plan

1. **Auth**: Register user → login → verify session → logout → verify redirect
2. **Body Log**: Input berat → verify tersimpan → cek grafik update
3. **Meal Scan**: Upload foto → verify AI response → edit kalori → save → verify di riwayat
4. **Exercise**: Input aktivitas → verify tersimpan → cek total kalori terbakar
5. **Daily Log**: Input catatan → verify tersimpan
6. **Goals**: Set target → verify tampil di dashboard progress
7. **Dashboard**: Verify semua widget menampilkan data yang benar
8. **Admin**: Login sebagai admin → verify list users → klik user → verify detail
9. **RLS**: Verify user A tidak bisa akses data user B
10. **Responsive**: Test di mobile viewport
