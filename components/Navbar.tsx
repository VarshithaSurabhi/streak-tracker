// components/Navbar.tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const path = usePathname();

  return (
    <nav className="border-b border-zinc-800 bg-[#0a0a0f]/80 backdrop-blur sticky top-0 z-50">
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2">
          <span className="text-xl">⚡</span>
          <span className="font-bold text-white text-sm tracking-wide">StreakTracker</span>
        </Link>
        <div className="flex gap-1">
          {[
            { label: "Dashboard", href: "/dashboard" },
            { label: "History", href: "/history" },
          ].map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                path === href
                  ? "bg-amber-500/20 text-amber-400"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
