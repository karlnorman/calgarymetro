import { MongoClient } from "mongodb";
import { config } from "dotenv";
config({ path: ".env.local" });

dotenv.config();

const uri = process.env.MONGODB_URI!;
const client = new MongoClient(uri);
const db = client.db("calgary_metro");

const testimonials = [
  {
    name: "Sister Abigail",
    quote:
      "This church helped me find peace and purpose during one of the darkest times in my life. The warmth of the people and the truth of the Word truly transformed me.",
    image: "/people/testimonial1.jpg",
  },
  {
    name: "Brother Joshua",
    quote:
      "The youth ministry brought my family closer to God. I’m grateful for the mentors who guided me spiritually and emotionally.",
    image: "/people/testimonial2.jpg",
  },
  {
    name: "Elder Monica",
    quote:
      "Serving at Calgary M.E.T.R.O. has been a blessing. It’s more than a church—it’s a family of faith, love, and service.",
    image: "/people/testimonial3.jpg",
  },
];

async function seed() {
  try {
    await client.connect();
    const db = client.db("calgary_metro");
    const collection = db.collection("testimonials");

    await collection.deleteMany({});
    const result = await collection.insertMany(testimonials);

    console.log(`Inserted ${result.insertedCount} testimonials`);
  } catch (error) {
    console.error("Seed failed:", error);
  } finally {
    await client.close();
  }
}

seed();
