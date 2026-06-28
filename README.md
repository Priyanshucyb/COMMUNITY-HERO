# Community Hero — AI-Powered Hyperlocal Problem Solver

An AI-first civic intelligence platform where citizens report local issues (potholes, leaks, garbage, broken streetlights, etc.) with a single photo. Gemini Vision automatically categorizes the issue, drafts the complaint, predicts severity, and routes it to the right department. The community verifies reports, tracks them through resolution on a live map, and authorities manage everything from a dedicated dashboard.

Built for a civic-tech problem statement: *reporting, AI categorization, geo-mapping, community verification, real-time tracking, impact dashboards, predictive insights, and gamification.*

---

## ✨ Features

| Feature | Where |
|---|---|
| AI image-based complaint generation (Gemini Vision) | `/citizen/report` |
| Community verification (upvote to confirm a report is real) | Complaint cards, `/complaint/[id]` |
| Live interactive map, severity-colored pins, filters | `/map` |
| Full status timeline (Reported → Verified → Assigned → In Progress → Resolved) | `/complaint/[id]` |
| Citizen dashboard (stats, recent activity, my reports) | `/citizen/dashboard` |
| Authority dashboard (pending queue, high-priority, charts, table, map) | `/authority/dashboard` |
| Predictive hotspot detection (recurring issues in the same area) | `/map`, `lib/predictive.ts` |
| Gamification (points, badges, leaderboard) | `/citizen/profile` |

## 🧱 Tech Stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4, Framer Motion
- **State:** Zustand (with localStorage persistence — no backend DB needed for the demo)
- **Maps:** React-Leaflet + OpenStreetMap (no API key required)
- **Charts:** Recharts
- **AI:** Google Gemini API (`gemini-2.0-flash`, Vision)
- **Icons:** Lucide React

> **Auth note:** This build uses a mock login (pick your name + role: Citizen or Authority). There's no password and no real backend — this was an intentional scope decision for a one-day hackathon build to eliminate auth-related demo risk. Swapping in Supabase Auth later only touches `lib/store.ts`'s `login`/`logout` and the `/login` page.

## 📁 Project Structure

```
app/
  page.tsx                  → Landing page
  login/page.tsx            → Mock login (name + role)
  citizen/
    dashboard/page.tsx       → Citizen stats + recent activity
    report/page.tsx          → AI-powered report flow (the centerpiece)
    profile/page.tsx         → Points, badges, leaderboard
  authority/
    dashboard/page.tsx       → Pending queue, analytics, table, map
  map/page.tsx               → Live map with filters + hotspots
  complaint/[id]/page.tsx    → Detail page, timeline, verification
  api/analyze/route.ts       → Gemini Vision API route
components/
  Navbar.tsx, ComplaintCard.tsx, Badges.tsx, LeafletMap.tsx
  landing/LiveAnalysisDemo.tsx
lib/
  types.ts        → All TypeScript types
  mock-data.ts    → Seed complaints, departments, leaderboard
  store.ts        → Zustand store (auth + complaints state)
  ai.ts           → Client helper calling /api/analyze, with mock fallback
  predictive.ts   → Hotspot clustering algorithm
  utils.ts        → Formatting, severity/status maps
```

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Add your Gemini API key

Copy the example env file:

```bash
cp .env.local.example .env.local
```

Get a **free** key from [Google AI Studio](https://aistudio.google.com/app/apikey) and paste it in:

```
GEMINI_API_KEY=your_key_here
```

> **No key? No problem.** If the key is missing or the API call fails for any reason (rate limit, network issue, etc.), the app automatically falls back to a realistic mock AI analysis — this was built in deliberately so a demo never breaks on stage.

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Try the flow

1. Click **Sign in** → enter a name → pick **Citizen**
2. Go to **Report Issue** → upload any photo → watch the AI fields fill in
3. Submit → see it appear on the **Map** and in **Dashboard**
4. Log out, sign back in as **Authority** to see the admin view
5. As a citizen, click **Confirm Issue** on another report to simulate community verification

## ☁️ Deployment (Vercel)

1. Push this project to a GitHub repo
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo
3. Add the environment variable `GEMINI_API_KEY` in the Vercel project settings (Settings → Environment Variables)
4. Deploy — Vercel auto-detects Next.js, no config needed

## 🧠 How the AI Pipeline Works

1. Citizen uploads an image on `/citizen/report`
2. Image is sent as base64 to `app/api/analyze/route.ts`
3. The route calls **Gemini 2.0 Flash** with a vision prompt, asking for strict JSON: category, title, description, severity, priority
4. The UI reveals each field with a staggered animation (the "AI thinking" effect) for a strong demo moment
5. Department is derived from category via a lookup table (`CATEGORY_DEPARTMENT_MAP`)
6. Citizen reviews and submits — complaint is added to the Zustand store and instantly visible on the map and both dashboards

## 🔮 Predictive Insights

`lib/predictive.ts` clusters complaints of the same category within ~600m of each other. Two or more nearby reports of the same issue (e.g. two potholes on the same stretch) are flagged as a **hotspot** — surfaced on the map and in the authority dashboard as a likely underlying infrastructure problem rather than isolated incidents.

## 🏆 Gamification

- **+25 points** for filing a report
- **+5 points** for verifying someone else's report
- Badges unlock automatically (e.g. "First Report")
- Leaderboard on the Profile page ranks citizens by points

## 🛣️ Suggested Next Steps (Post-Hackathon)

- Swap mock auth for Supabase Auth (email or phone OTP)
- Persist complaints in Supabase Postgres + Storage instead of localStorage
- Push notifications for status changes
- Real GPS auto-detect on report submission (currently randomized near city center for demo)
- Department-side bulk actions and SLA tracking
