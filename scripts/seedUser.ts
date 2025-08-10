import { MongoClient } from "mongodb";
import bcrypt from "bcryptjs";

const run = async () => {
  const mongoClient = new MongoClient(process.env.MONGODB_URI!);
  const db = mongoClient.db();
  const passwordHash = await bcrypt.hash("mypassword", 12);

  const result = await db.collection("users").insertOne({
    email: "you@example.com",
    password: passwordHash,
    role: "admin",
    name: "Test Admin",
  });

  console.log("✅ User inserted:", result.insertedId);
};
