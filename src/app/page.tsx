"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import DailyVerse from "@/components/DailyVerse";
import Navbar from "@/components/Navbar";
import { useSession, signOut } from "next-auth/react";
import LiveStatusBanner from "@/components/LiveStatusBanner"; // ✅ imported

export default function Home() {
  const bannerImages = [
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

  const [bannerImage, setBannerImage] = useState(bannerImages[0]);
  const [loginMessage, setLoginMessage] = useState(false);
  const { data: session } = useSession();

  useEffect(() => {
    const flag = localStorage.getItem("loginSuccess");
    if (flag) {
      setLoginMessage(true);
      localStorage.removeItem("loginSuccess");
      setTimeout(() => setLoginMessage(false), 5000);
    }
  }, []);

  useEffect(() => {
    const changeImage = () => {
      const randomIndex = Math.floor(Math.random() * bannerImages.length);
      setBannerImage(bannerImages[randomIndex]);
    };

    changeImage();
    const interval = setInterval(changeImage, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-gradient-to-b from-yellow-100 to-yellow-200 text-white relative">
      {/* ✅ Live Status Banner (reads localStorage) */}
      <LiveStatusBanner />

      <div className="relative h-[70vh] w-full overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-[15000ms] scale-100 hover:scale-105">
          <Image
            src={bannerImage}
            alt="Church Worship"
            fill
            className="object-cover transform scale-100 animate-zoomIn"
            priority
          />
        </div>

        {/* Overlay Content */}
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center px-4">
          <div className="absolute top-10 w-full">
            <Navbar />
          </div>

          <div className="holographic-card">
            <Image
              src="/pngegg2.png"
              alt="Calgary Metro Filipino SDA Church Logo"
              width={120}
              height={120}
              priority
            />
          </div>
          <h1 className="text-3xl md:text-5xl font-bold mt-6">
            Calgary M.E.T.R.O. Filipino SDA Church
          </h1>
          <p className="text-lg md:text-xl mt-2 font-normal">
            We are reaching out to the Filipino SDA community in Calgary.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-6">
            <Link
              href="/waystogive"
              className="relative overflow-hidden px-6 py-2 rounded-md font-semibold bg-blue-700 group"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>
              <span className="relative z-10">Donate 𓆩♡𓆪</span>
            </Link>

            {!session ? (
              <>
                <Link
                  href="/signin"
                  className="relative overflow-hidden px-6 py-2 rounded-md font-semibold border border-white group"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>
                  <span className="relative z-10 text-white group-hover:text-white transition">
                    Member Login 🔐
                  </span>
                </Link>

                <Link
                  href="/signup"
                  className="relative overflow-hidden px-6 py-2 rounded-md font-semibold bg-blue-700 group"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>
                  <span className="relative z-10 text-white group-hover:text-white transition">
                    Create Account ✎
                  </span>
                </Link>
              </>
            ) : (
              <button
                onClick={() => signOut()}
                className="relative overflow-hidden px-6 py-2 rounded-md font-semibold border border-white group text-white"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>
                <span className="relative z-10 group-hover:text-white transition">
                  Logout ↩
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Daily Verse Section */}
      <section className="bg-gradient-to-b from-blue-700 to-blue-500 py-12 px-4 text-center">
        <h2 className="text-2xl font-semibold mb-4">A Bible Verse For You</h2>
        <DailyVerse />
      </section>

      {/* 🔴 Live Stream CTA Section */}
      <section className="bg-white py-6 px-6 text-center">
        <a
          href="https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Fkorlnormon%2Fvideos%2F765193672596942%2F&width=1280"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-2xl bg-gray-200 text-red-700 font-bold py-3 px-6 rounded-full shadow-lg mt-4 animate-pulse"
        >
          Join Us Live!!! 🔴
        </a>
        <h2 className="text-l font-semibold text-deepblue mt-4 mb-4 transition duration-300">
          Once live feed notification is on.
        </h2>
      </section>
    </div>
  );
}
