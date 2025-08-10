//src/app/api/testimonials

import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import clientPromise from "@/lib/mongodb";

const DB_NAME = "calgary_metro";
const COLLECTION = "testimonials";

// ✅ Only one GET function
export async function GET(req: NextRequest) {
  try {
    const client = await clientPromise;
    const db = client.db(DB_NAME);

    const token = await getToken({ req });
    const isAdmin = token?.role === "admin";

    const testimonials = await db
      .collection(COLLECTION)
      .find(isAdmin ? {} : { approved: true })
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json(testimonials);
  } catch (error) {
    console.error("Error fetching testimonials:", error);
    return NextResponse.json(
      { message: "Failed to fetch testimonials" },
      { status: 500 }
    );
  }
}

// ✅ Optional POST (only if needed — safe to include)
export async function POST(req: NextRequest) {
  try {
    const { quote } = await req.json();

    if (!quote || typeof quote !== "string") {
      return NextResponse.json({ error: "Quote is required" }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db(DB_NAME);

    const result = await db.collection(COLLECTION).insertOne({
      quote: quote.trim(),
      approved: false,
      createdAt: new Date(),
    });

    return NextResponse.json({ success: true, id: result.insertedId });
  } catch (error) {
    console.error("Error submitting testimonial:", error);
    return NextResponse.json({ error: "Submission failed" }, { status: 500 });
  }
}
