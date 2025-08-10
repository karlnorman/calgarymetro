import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

const DB_NAME = "calgary_metro";

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const token = await getToken({ req });
  if (!token || token.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const client = await clientPromise;
  const db = client.db(DB_NAME);
  const result = await db
    .collection("testimonials")
    .updateOne({ _id: new ObjectId(params.id) }, { $set: { approved: true } });

  return NextResponse.json({ success: result.modifiedCount === 1 });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const token = await getToken({ req });
  if (!token || token.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  }

  const client = await clientPromise;
  const db = client.db(DB_NAME);
  const result = await db
    .collection("testimonials")
    .deleteOne({ _id: new ObjectId(params.id) });

  return NextResponse.json({ success: result.deletedCount === 1 });
}
