import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET(req: NextRequest) {
  const token = await getToken({ req });

  console.log("TOKEN:", token); // ✅ for debug

  if (!token || token.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const client = await clientPromise;
  const db = client.db("calgary_metro");
  const testimonials = await db.collection("testimonials").find().toArray();

  return NextResponse.json(testimonials);
}
