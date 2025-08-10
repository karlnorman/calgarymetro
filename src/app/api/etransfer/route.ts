// app/api/etransfer/route.ts
import { NextResponse } from "next/server";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI!;
const client = new MongoClient(uri);
const dbName = "calgary_metro";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    await client.connect();
    const db = client.db(dbName);
    const collection = db.collection("etransfer_registrations");

    const result = await collection.insertOne(body);
    return NextResponse.json({
      message: "Registration submitted",
      id: result.insertedId,
    });
  } catch (error) {
    console.error("Submission failed:", error);
    return NextResponse.json({ message: "Submission failed" }, { status: 500 });
  } finally {
    await client.close();
  }
}
