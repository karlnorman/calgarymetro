// src/lib/registerUser.ts
import clientPromise from "@/lib/mongodb";
import bcrypt from "bcryptjs";

export async function registerUser(email: string, password: string) {
  const client = await clientPromise;
  const db = client.db("calgary_metro");
  const users = db.collection("users");

  const existingUser = await users.findOne({ email });
  if (existingUser) throw new Error("User already exists");

  const totalUsers = await users.countDocuments();
  const hashedPassword = await bcrypt.hash(password, 10);

  const role = totalUsers === 0 ? "admin" : "user";

  const result = await users.insertOne({
    email,
    password: hashedPassword,
    role,
    createdAt: new Date(),
  });

  return result;
}
