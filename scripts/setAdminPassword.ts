import bcrypt from "bcryptjs";
import { MongoClient } from "mongodb";

const uri = "YOUR_MONGODB_URI";
const client = new MongoClient(uri);

async function run() {
  await client.connect();
  const db = client.db("calgary_metro");
  const users = db.collection("users");

  const plainPassword = "admin123"; // Your desired password
  const hashedPassword = await bcrypt.hash(plainPassword, 10);

  await users.updateOne(
    { email: "admin@example.com" },
    { $set: { password: hashedPassword } }
  );

  console.log("Admin password updated successfully.");
  await client.close();
}

run();
