// app/api/streak/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    note: "Data lives in browser localStorage. Use getStreakData() from lib/streakLogic client-side.",
    schema: {
      streak: "number — current streak count",
      total: "number — total days studied",
      lastStudied: "string | null — formatted date of last study",
      studiedToday: "boolean — whether user studied today",
    },
  });
}
