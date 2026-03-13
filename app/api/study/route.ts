// app/api/study/route.ts
// NOTE: Since this app uses browser localStorage, actual data writes happen
// client-side via lib/streakLogic.ts. This endpoint documents the contract.
import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      note: "This app uses localStorage. Call markStudied() from lib/streakLogic on the client.",
      endpoints: {
        "POST /api/study": "Mark today as studied (client-side via localStorage)",
        "GET /api/streak": "Get streak stats (client-side via localStorage)",
        "GET /api/history": "Get study history (client-side via localStorage)",
      },
    },
    { status: 200 }
  );
}
