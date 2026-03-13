// app/dashboard/page.tsx
"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import StreakCard from "@/components/StreakCard";
import StudyButton from "@/components/StudyButton";
import { getStreakData, StreakData } from "@/lib/streakLogic";

export default function DashboardPage() {
  const [data, setData] = useState<StreakData>({
    streak: 0,
    total: 0,
    lastStudied: null,
    studiedToday: false,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setData(getStreakData());
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-10 flex flex-col gap-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white">
            Good {getGreeting()},{" "}
            <span className="text-amber-400">Learner!</span> 👋
          </h1>
          <p className="text-zinc-400 mt-1 text-sm">
            {mounted
              ? data.studiedToday
                ? "You've already studied today. Amazing consistency!"
                : "Ready to keep your streak alive? Mark today's session."
              : "Loading your streak data..."}
          </p>
        </div>

        {/* Stats */}
        {mounted ? (
          <StreakCard
            streak={data.streak}
            total={data.total}
            lastStudied={data.lastStudied}
          />
        ) : (
          <div className="h-64 rounded-2xl bg-zinc-900 animate-pulse" />
        )}

        {/* Divider */}
        <div className="border-t border-zinc-800" />

        {/* Study button */}
        {mounted && (
          <StudyButton studiedToday={data.studiedToday} onUpdate={setData} />
        )}

        {/* Streak tip */}
        <div className="rounded-xl bg-[#13131e] border border-zinc-800 p-5">
          <p className="text-zinc-400 text-sm leading-relaxed">
            <span className="text-amber-400 font-semibold">💡 Streak tip: </span>
            Study every day to keep your streak alive. Missed a day? Your streak
            resets to 1 — but every expert was once a beginner. Start fresh!
          </p>
        </div>
      </main>
    </div>
  );
}

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}
