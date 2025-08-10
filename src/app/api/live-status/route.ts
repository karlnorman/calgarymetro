// src/app/api/live-status/route.ts
import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  return NextResponse.json({ live: false }); // 👈 Static value
}

export async function POST(req: Request) {
  return NextResponse.json({ success: true }); // 👈 Always succeed
}
