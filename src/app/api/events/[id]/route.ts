import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";
import { ObjectId } from "mongodb";

export async function PATCH(req: NextRequest, { params }: any) {
  const token = await getToken({ req });
  if (!token || token.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const client = await clientPromise;
  const db = client.db("calgary_metro");
  const body = await req.json();

  const result = await db
    .collection("calendar-events")
    .updateOne({ _id: new ObjectId(params.id) }, { $set: body });

  return NextResponse.json(result);
}

export async function DELETE(req: NextRequest, { params }: any) {
  const token = await getToken({ req });
  if (!token || token.role !== "admin") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const client = await clientPromise;
  const db = client.db("calgary_metro");

  const result = await db
    .collection("calendar-events")
    .deleteOne({ _id: new ObjectId(params.id) });

  return NextResponse.json(result);
}
