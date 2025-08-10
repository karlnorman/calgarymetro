//app/testimonials/page.tsx

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";

const bannerImages: string[] = [
  "/banner_hero_images/hero01.jpeg",
  "/banner_hero_images/hero02.jpeg",
  "/banner_hero_images/hero03.jpeg",
  "/banner_hero_images/hero04.jpeg",
  "/banner_hero_images/hero05.jpeg",
  "/banner_hero_images/hero06.jpeg",
  "/banner_hero_images/hero07.jpeg",
  "/banner_hero_images/hero08.jpeg",
  "/banner_hero_images/hero09.jpeg",
  "/banner_hero_images/hero10.jpeg",
  "/banner_hero_images/hero11.jpeg",
  "/banner_hero_images/hero12.jpeg",
  "/banner_hero_images/hero13.jpeg",
  "/banner_hero_images/hero14.jpg",
  "/banner_hero_images/hero15.jpg",
  "/banner_hero_images/hero16.jpg",
];

interface Testimonial {
  _id: string;
  quote: string;
  name?: string;
  image?: string;
  approved: boolean;
  createdAt: string;
}

export default function TestimonialsPage() {
  const { data: session } = useSession();
  const [bannerImage, setBannerImage] = useState<string>(bannerImages[0]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [quote, setQuote] = useState("");

  useEffect(() => {
    const changeImage = () => {
      const randomIndex = Math.floor(Math.random() * bannerImages.length);
      setBannerImage(bannerImages[randomIndex]);
    };

    changeImage();
    const interval = setInterval(changeImage, 15000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await fetch("/api/testimonials");
        const data = await res.json();
        setTestimonials(data); // ✅ already filtered by server if public
      } catch (err) {
        console.error("Failed to fetch testimonials:", err);
      }
    };
    fetchTestimonials();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        quote,
        approved: false, // ✅ default value to require admin approval
      }),
    });
    setQuote("");
  };

  return (
    <div className="bg-black text-white">
      {/* Hero Banner */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-[15000ms] scale-100 hover:scale-105">
          <Image
            src={bannerImage}
            alt="Church Banner"
            fill
            className="object-cover transform scale-100 animate-zoomIn"
            priority
          />
        </div>

        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center px-4">
          <div className="absolute top-10 w-full">
            <Navbar />
          </div>

          <div className="holographic-card">
            <Image
              src="/pngegg2.png"
              alt="Church Logo"
              width={120}
              height={120}
              priority
            />
          </div>

          <h1 className="text-3xl md:text-5xl font-bold mt-6">
            Testimonies of Faith
          </h1>
          <p className="text-lg md:text-xl mt-2 font-normal">
            Stories of transformation, healing, and hope from our church family.
          </p>

          <button
            onClick={() => {
              const el = document.getElementById("about-section");
              if (el) {
                el.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="relative overflow-hidden px-6 py-2 rounded-md font-semibold border border-white group mt-6"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>
            <span className="relative z-10 text-white group-hover:text-red-100 transition">
              Heartfelt praises and gratitude. ⋆˚✿˖°
            </span>
          </button>
        </div>
      </div>

      {/* Testimonial Carousel */}
      <div className="bg-[#f8e37a] text-black py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-white rounded-lg shadow-md border border-gray-200 text-center p-6 flex flex-col items-center"
            >
              <Image
                src={t.image || "/pngegg1.png"}
                alt={t.name || "Testifier"}
                width={90}
                height={90}
                className="rounded-full mb-4 object-cover"
              />
              <p className="italic text-gray-700">"{t.quote}"</p>
              <p className="font-semibold mt-4">
                {(t.name?.trim() || "Anonymous").replace(/\b\w/g, (l) =>
                  l.toUpperCase()
                )}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="bg-[#f8e37a] text-black py-12 px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            Share Your Testimony
          </h2>

          {!session ? (
            <>
              <p className="mb-6 text-lg max-w-2xl mx-auto">
                Has God moved in your life through our church? We'd love to hear
                your story. Please log in to submit your testimony and inspire
                others.
              </p>
              <a
                href="/api/auth/signin"
                className="inline-block bg-black text-white px-6 py-3 rounded-full font-medium hover:bg-gray-800 transition"
              >
                🙏 Log In to Share Your Testimony
              </a>
            </>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="max-w-xl mx-auto flex flex-col items-center space-y-4"
            >
              <textarea
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                rows={4}
                required
                placeholder="Share your story here..."
                className="w-full p-4 border rounded-lg text-black"
              />
              <button
                type="submit"
                className="bg-black text-white px-6 py-2 rounded-md hover:bg-gray-800 transition"
              >
                ✨ Submit Testimony
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
