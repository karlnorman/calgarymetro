import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

// ✅ GET: Public
export async function GET(req: NextRequest) {
  try {
    const month = req.nextUrl.searchParams.get("month");
    const client = await clientPromise;
    const db = client.db("calgary_metro");
    const collection = db.collection("calendar-events");

    const filter = month && month !== "All Months" ? { month } : {};
    const events = await collection
      .find(filter)
      .sort({ startDate: 1 })
      .toArray();

    return NextResponse.json(events);
  } catch (error: any) {
    console.error("GET error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// ✅ POST: Admin-only
export async function POST(req: NextRequest) {
  const token = await getToken({ req });

  if (!token || token.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const client = await clientPromise;
    const db = client.db("calgary_metro");

    const result = await db.collection("calendar-events").insertOne(body);
    return NextResponse.json(result);
  } catch (error: any) {
    console.error("POST error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
