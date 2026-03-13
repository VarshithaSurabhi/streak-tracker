// components/StreakCard.tsx
"use client";

interface Props {
  streak: number;
  total: number;
  lastStudied: string | null;
}

export default function StreakCard({ streak, total, lastStudied }: Props) {
  const flameSize = Math.min(streak * 4, 48); // grows with streak, capped
  const flames = streak > 0 ? "🔥" : "✨";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {/* Streak card — hero */}
      <div className="sm:col-span-3 relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-500 via-amber-500 to-yellow-400 p-px">
        <div className="rounded-2xl bg-[#0f0f17] p-8 flex flex-col items-center text-center gap-2">
          <p className="text-zinc-400 text-sm font-medium tracking-widest uppercase">
            Current Streak
          </p>
          <div className="flex items-end gap-3 mt-2">
            <span
              className="font-mono font-bold text-white leading-none"
              style={{ fontSize: `clamp(4rem, 12vw, 7rem)` }}
            >
              {streak}
            </span>
            <span className="text-5xl mb-2">{flames}</span>
          </div>
          <p className="text-zinc-400 text-base">
            {streak === 1 ? "day" : "days"} in a row
          </p>
          {streak === 0 && (
            <p className="text-zinc-500 text-sm mt-1">
              Study today to start your streak!
            </p>
          )}
        </div>
      </div>

      {/* Total days */}
      <div className="rounded-2xl bg-[#13131e] border border-zinc-800 p-6 flex flex-col gap-1">
        <p className="text-zinc-500 text-xs tracking-widest uppercase font-medium">
          Total Days
        </p>
        <p className="text-white text-4xl font-bold font-mono mt-1">{total}</p>
        <p className="text-zinc-500 text-sm">days studied</p>
      </div>

      {/* Last studied */}
      <div className="sm:col-span-2 rounded-2xl bg-[#13131e] border border-zinc-800 p-6 flex flex-col gap-1">
        <p className="text-zinc-500 text-xs tracking-widest uppercase font-medium">
          Last Studied
        </p>
        <p className="text-white text-2xl font-semibold mt-1">
          {lastStudied ?? "Never"}
        </p>
        {lastStudied && (
          <p className="text-zinc-500 text-sm">Keep the momentum going!</p>
        )}
      </div>
    </div>
  );
}
