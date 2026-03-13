# ⚡ Daily Learning Streak Tracker

A clean, full-stack Next.js app that helps students maintain daily study habits by tracking their learning streak.

## 🔗 Live Demo
> Add your Vercel URL here after deploying: `https://your-project.vercel.app`

---

## 🚀 Features
- **Mark "I Studied Today"** — one click to record your session
- **Streak tracking** — see your current consecutive-day streak
- **Total days studied** — lifetime study count
- **Last studied date** — see when you last hit the books
- **Study history** — full list of all study dates, newest first
- **Duplicate prevention** — can't mark the same day twice

---

## 🛠️ Tech Stack
| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Storage | Browser `localStorage` |
| Deployment | Vercel |

---

## 📁 Project Structure
```
app/
  dashboard/        → Home page with stats & study button
  history/          → Full study history list
  api/
    study/          → POST /api/study (documented endpoint)
    streak/         → GET /api/streak (documented endpoint)
    history/        → GET /api/history (documented endpoint)
components/
  Navbar.tsx        → Top navigation bar
  StreakCard.tsx    → Stats display (streak, total, last date)
  StudyButton.tsx   → "I Studied Today" button with feedback
  HistoryList.tsx   → Ordered list of study dates
lib/
  streakLogic.ts    → All business logic + localStorage access
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn

### Run Locally
```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/streak-tracker.git
cd streak-tracker

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev

# 4. Open in browser
open http://localhost:3000
```

---

## 🧠 How Streak Logic Works

All logic lives in `lib/streakLogic.ts` and runs entirely in the browser.

### Storage
Dates are stored in `localStorage` under the key `study_dates` as a JSON array of `"YYYY-MM-DD"` strings, sorted ascending.

```json
["2026-03-10", "2026-03-11", "2026-03-12"]
```

### Streak Calculation (`computeStreak`)
1. Sort all dates newest-first
2. If the most recent date is **not today or yesterday**, streak = `0` (expired)
3. Walk backward through dates — if each date is exactly one day before the previous, increment streak
4. Stop as soon as a gap is found

**Example:**
```
Studied: 10 Mar, 11 Mar, 12 Mar → Streak = 3
Missed:  13 Mar
Studied: 14 Mar                  → Streak resets to 1
```

### Duplicate Prevention
Before saving, `markStudied()` checks if today's date is already in the array. If it is, it returns an error message and does **not** write.

### Business Rules
| Rule | Implementation |
|------|---------------|
| No duplicate entries per day | `dates.includes(today)` check |
| Streak increments only on consecutive days | Gap detection in `computeStreak` |
| Missed day resets streak | Streak walks back and stops at first gap |
| History sorted newest-first | `.sort().reverse()` before display |

---

## 🚢 Deployment (Vercel)

```bash
# 1. Push to GitHub
git init && git add . && git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/streak-tracker.git
git push -u origin main

# 2. Go to https://vercel.com
# 3. Import your GitHub repository
# 4. Click Deploy — no env vars needed!
```

> ⚠️ **Note on localStorage**: Since this app uses browser localStorage, each user's data is stored locally in their own browser. Data does not sync across devices or browsers.

---

## 📄 License
MIT
