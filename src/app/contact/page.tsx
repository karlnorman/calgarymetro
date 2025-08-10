"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";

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

export default function ContactPage() {
  const [bannerImage, setBannerImage] = useState<string>(bannerImages[0]);

  useEffect(() => {
    const changeImage = () => {
      const randomIndex = Math.floor(Math.random() * bannerImages.length);
      setBannerImage(bannerImages[randomIndex]);
    };

    changeImage();
    const interval = setInterval(changeImage, 15000);
    return () => clearInterval(interval);
  }, []);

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

          <h1 className="text-3xl md:text-5xl font-bold mt-6">Contact Us</h1>
          <p className="text-lg md:text-xl mt-2 font-normal">
            We'd love to hear from you!
          </p>
          <button
            onClick={() => {
              const el = document.getElementById("contact-section");
              if (el) {
                el.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="relative overflow-hidden px-6 py-2 rounded-md font-semibold border border-white group mt-6"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>
            <span className="relative z-10 text-white group-hover:text-red-100 transition">
              Reach Out and Connect!! ✉
            </span>
          </button>
        </div>
      </div>

      {/* Contact Form & Info */}
      <main className="min-h-screen bg-deepblue py-16 px-4 text-black">
        {/* Contact Form */}
        <div
          id="contact-section"
          className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-8"
        >
          <h2 className="text-3xl font-bold text-center mb-6">
            Send a Message
          </h2>
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                placeholder="Your full name"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Message</label>
              <textarea
                rows={5}
                placeholder="Write your message..."
                className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring focus:border-blue-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-700 text-white font-semibold py-3 rounded-md hover:bg-blue-800 transition"
            >
              Submit
            </button>
          </form>
        </div>

        {/* Contact Info */}
        <div
          id="contact"
          className="max-w-3xl mx-auto mt-16 text-center text-neutral-50"
        >
          <h3 className="text-2xl font-bold mb-4">Church Information</h3>
          <p className="mb-2">
            📍 <strong>Address:</strong> 5511 Baroc Rd NW, Calgary, AB T3A 4R1
          </p>
          <p className="mb-2">
            👤 <strong>Contact Person:</strong> Pastor Samuel Cadiz
          </p>
          <p className="mb-2">
            📞 <strong>Phone:</strong> (587) 832-4103
          </p>
          <p className="mb-4">
            📧 <strong>Email:</strong> scadiz@albertaadventist.ca
          </p>
        </div>

        {/* Google Maps */}
        <div className="max-w-4xl mx-auto mt-10 rounded-2xl overflow-hidden shadow-lg">
          <iframe
            title="Calgary Metro SDA Church Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2505.1270950161734!2d-114.1657289285954!3d51.10611519269702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x53716f2db7a6ddc3%3A0xdd7bf12aed2d8df9!2s5511%20Baroc%20Rd%20NW%2C%20Calgary%2C%20AB%20T3A%204R1%2C%20Canada!5e0!3m2!1sen!2sus!4v1753088653970!5m2!1sen!2sus"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </main>
    </div>
  );
}
