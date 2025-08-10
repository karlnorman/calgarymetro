import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import clientPromise from "@/lib/mongodb";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  if (!email || !password) {
    return NextResponse.json(
      { error: "Email and password are required." },
      { status: 400 }
    );
  }

  const client = await clientPromise;
  const db = client.db("calgary_metro");
  const users = db.collection("users");

  const existingUser = await users.findOne({ email });
  if (existingUser) {
    return NextResponse.json({ error: "User already exists" }, { status: 400 });
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const role = (await users.countDocuments()) === 0 ? "admin" : "user";

  await users.insertOne({
    email,
    password: hashedPassword,
    role,
    createdAt: new Date(),
  });

  return NextResponse.json({ success: true });
}
