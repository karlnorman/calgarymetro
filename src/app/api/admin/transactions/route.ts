// app/api/admin/transactions/route.ts
import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET(req: NextRequest) {
  const token = await getToken({ req });

  if (!token || token.role !== "admin") {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const client = await clientPromise;
  const db = client.db("calgary_metro");

  const page = parseInt(req.nextUrl.searchParams.get("page") || "1");
  const limit = 10;
  const skip = (page - 1) * limit;

  const transactions = await db
    .collection("transactions")
    .find({})
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 })
    .toArray();

  return NextResponse.json({ transactions });
}
