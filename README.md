# 💪 FitLog

A dark, no-nonsense gym companion. Browse a library of lifts, lock your favourites into today's plan, save others for later, and log every set you finish.

🔗 **Live Site:** https://fit-log-inky-iota.vercel.app
📦 **Repository:** https://github.com/Ashik756/fit-log

---

## 🛠️ Technologies Used

- **Next.js 16** (App Router)
- **React** + **TypeScript**
- **Tailwind CSS**
- **Context API** for plan and saved state
- **react-toastify** for toast notifications
- **lucide-react** for icons

---

## ✨ Key Features

1. **Workout Library:** 12 lifts fetched from an API and shown as cards in a responsive grid (3 columns on large screens).
2. **Workout Details:** a two-column page with a specs table (equipment, difficulty, sets, reps, duration, calories, rating) and step-by-step instructions.
3. **Today's Plan and Saved:** add a lift to today's plan (maximum five) or save it for later, with a toast message for every action.
4. **My Plan Dashboard:** live Exercises, Minutes and Calories totals for the active tab, switchable between Today's Plan and Saved.
5. **Sort, Mark as Done and Remove:** sort by duration, calories or rating, mark a lift as done, or remove it from the list.
6. **Live Navbar Counters:** the Plan and Saved badges update instantly and link to the My Plan page.
7. **Fully Responsive:** works on mobile, tablet and desktop, with a full-screen mobile menu, loading states, and a custom 404 page.

---

## 🚀 Getting Started

```bash
git clone https://github.com/your-username/fitlog.git
cd fitlog
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔌 API

- All workouts: `https://api.abcz.workers.dev/api/fitlog`
- Single workout: `https://api.abcz.workers.dev/api/fitlog/:id`