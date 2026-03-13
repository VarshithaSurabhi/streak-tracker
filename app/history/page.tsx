// app/history/page.tsx
"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import HistoryList from "@/components/HistoryList";
import { getHistory } from "@/lib/streakLogic";

export default function HistoryPage() {
  const [history, setHistory] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setHistory(getHistory());
    setMounted(true);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <Navbar />
      <main className="max-w-2xl mx-auto px-4 py-10 flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Study History 📅</h1>
          <p className="text-zinc-400 mt-1 text-sm">
            All your recorded study sessions, newest first.
          </p>
        </div>

        {/* Count badge */}
        {mounted && history.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs bg-amber-500/20 text-amber-400 border border-amber-500/30 px-3 py-1 rounded-full font-medium">
              {history.length} {history.length === 1 ? "session" : "sessions"} recorded
            </span>
          </div>
        )}

        {mounted ? (
          <HistoryList history={history} />
        ) : (
          <div className="flex flex-col gap-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-14 rounded-xl bg-zinc-900 animate-pulse" />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
