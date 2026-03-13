// components/StudyButton.tsx
"use client";

import { useState } from "react";
import { markStudied, getStreakData, StreakData } from "@/lib/streakLogic";

interface Props {
  studiedToday: boolean;
  onUpdate: (data: StreakData) => void;
}

export default function StudyButton({ studiedToday, onUpdate }: Props) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(null);
  const [done, setDone] = useState(studiedToday);

  const handleClick = async () => {
    if (done) return;
    setLoading(true);
    // Small delay for perceived feedback
    await new Promise((r) => setTimeout(r, 400));
    const result = markStudied();
    setMessage({ text: result.message, ok: result.success });
    if (result.success) {
      setDone(true);
      onUpdate(getStreakData());
    }
    setLoading(false);
    setTimeout(() => setMessage(null), 4000);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        onClick={handleClick}
        disabled={done || loading}
        className={`
          relative w-full max-w-sm py-5 px-8 rounded-2xl text-lg font-bold tracking-wide
          transition-all duration-300 select-none
          ${done
            ? "bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700"
            : loading
            ? "bg-amber-500/80 text-black cursor-wait scale-95"
            : "bg-gradient-to-r from-amber-400 to-orange-500 text-black hover:scale-105 hover:shadow-[0_0_40px_rgba(251,146,60,0.4)] active:scale-95 shadow-lg"
          }
        `}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            Recording...
          </span>
        ) : done ? (
          "✅ Already studied today!"
        ) : (
          "⚡ I Studied Today"
        )}
      </button>

      {message && (
        <div
          className={`
            text-sm px-4 py-3 rounded-xl font-medium animate-pulse
            ${message.ok
              ? "bg-green-900/40 text-green-400 border border-green-800"
              : "bg-amber-900/40 text-amber-400 border border-amber-800"
            }
          `}
        >
          {message.text}
        </div>
      )}
    </div>
  );
}
