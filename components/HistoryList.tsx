// components/HistoryList.tsx
"use client";

interface Props {
  history: string[];
}

export default function HistoryList({ history }: Props) {
  if (history.length === 0) {
    return (
      <div className="text-center py-16 text-zinc-600">
        <p className="text-4xl mb-3">📚</p>
        <p className="text-lg">No study sessions yet.</p>
        <p className="text-sm mt-1">Head to the dashboard and mark your first day!</p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {history.map((date, i) => (
        <li
          key={date}
          className="flex items-center gap-4 bg-[#13131e] border border-zinc-800 rounded-xl px-5 py-4
            hover:border-amber-500/40 transition-colors"
        >
          <span className="text-amber-500 font-mono text-sm w-6 text-right text-zinc-600">
            {i + 1}
          </span>
          <span className="w-px h-5 bg-zinc-700" />
          <span className="text-white font-medium">{date}</span>
          {i === 0 && (
            <span className="ml-auto text-xs bg-amber-500/20 text-amber-400 border border-amber-500/30 px-2 py-0.5 rounded-full">
              Latest
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
