// app/api/history/route.ts
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    note: "Data lives in browser localStorage. Use getHistory() from lib/streakLogic client-side.",
    schema: {
      history: "string[] — formatted dates, newest first",
    },
  });
}
