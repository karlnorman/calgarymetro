// src/app/api/raw-events/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions"; // Update this if your path differs
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

// 🔐 Helper: Check session and role
async function isAdmin(request: NextRequest) {
  const session = await getServerSession(authOptions);
  return session?.user?.role === "admin";
}

// GET: Public
export async function GET() {
  const client = await clientPromise;
  const db = client.db("calgary_metro");
  const events = await db.collection("events").find({}).toArray();
  return NextResponse.json(events);
}

// POST: Admin-only
export async function POST(req: NextRequest) {
  if (!(await isAdmin(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const body = await req.json();
  const client = await clientPromise;
  const db = client.db("calgary_metro");
  const result = await db.collection("events").insertOne(body);
  return NextResponse.json(result);
}

// PATCH: Admin-only — expects _id and fields to update
export async function PATCH(req: NextRequest) {
  if (!(await isAdmin(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const body = await req.json();
  const { _id, ...updates } = body;

  if (!_id) {
    return NextResponse.json({ error: "_id is required" }, { status: 400 });
  }

  const client = await clientPromise;
  const db = client.db("calgary_metro");

  const result = await db
    .collection("events")
    .updateOne({ _id: new ObjectId(_id) }, { $set: updates });

  return NextResponse.json(result);
}

// DELETE: Admin-only — expects _id in body
export async function DELETE(req: NextRequest) {
  if (!(await isAdmin(req))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const body = await req.json();
  const { _id } = body;

  if (!_id) {
    return NextResponse.json({ error: "_id is required" }, { status: 400 });
  }

  const client = await clientPromise;
  const db = client.db("calgary_metro");

  const result = await db.collection("events").deleteOne({
    _id: new ObjectId(_id),
  });

  return NextResponse.json(result);
}
