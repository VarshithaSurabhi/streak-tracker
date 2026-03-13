// lib/streakLogic.ts
// All data stored in browser localStorage under key "study_dates"
// Dates are stored as sorted "YYYY-MM-DD" strings.

const STORAGE_KEY = "study_dates";

export interface StreakData {
  streak: number;
  total: number;
  lastStudied: string | null;
  studiedToday: boolean;
}

/** Returns today as "YYYY-MM-DD" */
export function getTodayString(): string {
  return new Date().toISOString().split("T")[0];
}

/** Formats "YYYY-MM-DD" → "14 March 2026" */
export function formatDate(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Load sorted dates array from localStorage */
export function loadDates(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** Persist dates array to localStorage */
function saveDates(dates: string[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(dates));
}

/** Returns the previous calendar day of a "YYYY-MM-DD" string */
function prevDay(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() - 1);
  return dt.toISOString().split("T")[0];
}

/** Compute current streak from a sorted ascending list of date strings */
export function computeStreak(dates: string[]): number {
  if (dates.length === 0) return 0;
  const today = getTodayString();
  const yesterday = prevDay(today);
  const sorted = [...dates].sort().reverse(); // newest first

  // Streak only active if studied today or yesterday
  if (sorted[0] !== today && sorted[0] !== yesterday) return 0;

  let streak = 1;
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === prevDay(sorted[i - 1])) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

/** Mark today as studied. Returns success flag and message. */
export function markStudied(): { success: boolean; message: string } {
  const today = getTodayString();
  const dates = loadDates();

  if (dates.includes(today)) {
    return { success: false, message: "You have already marked today! 🎉" };
  }

  const updated = [...dates, today].sort();
  saveDates(updated);
  return { success: true, message: "Study session recorded! Keep it up 🔥" };
}

/** Get full streak stats */
export function getStreakData(): StreakData {
  const dates = loadDates();
  return {
    streak: computeStreak(dates),
    total: dates.length,
    lastStudied: dates.length > 0 ? formatDate(dates[dates.length - 1]) : null,
    studiedToday: dates.includes(getTodayString()),
  };
}

/** Get history newest-first as formatted strings */
export function getHistory(): string[] {
  return loadDates().sort().reverse().map(formatDate);
}
