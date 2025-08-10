// app/events/page.tsx

"use client";

import { useEffect, useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpIcon } from "@heroicons/react/24/outline"; // 👈 Heroicon added

export default function EventsPage() {
  const searchParams = useSearchParams();
  const scrollToUpcoming = searchParams.get("scrollToUpcoming") === "true";
  const eventRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const [scrollProgress, setScrollProgress] = useState(0);

  const [selectedMonth, setSelectedMonth] = useState("All Months");
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showTopButton, setShowTopButton] = useState(false); // 👈 Scroll-to-top state

  // Detect scroll position
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const scrolled = scrollTop / docHeight;
      setScrollProgress(scrolled);
      setShowTopButton(scrollTop > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const url =
      selectedMonth === "All Months"
        ? "/api/events"
        : `/api/events?month=${selectedMonth}`;
    setLoading(true);
    fetch(url)
      .then(async (res) => {
        if (!res.ok) {
          const error = await res.text();
          console.error("Error fetching events:", error);
          throw new Error("Failed to fetch events");
        }
        const data = await res.json();
        setEvents(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [selectedMonth]);

  const scrollToUpcomingEvent = () => {
    const now = new Date();
    const nearestEvent = events.find((event) => {
      const start = new Date(event.startDate);
      return start >= now;
    });

    if (nearestEvent && eventRefs.current[nearestEvent._id]) {
      eventRefs.current[nearestEvent._id]?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  };

  const months = [
    "All Months",
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const formatDateRange = (start: string, end: string) => {
    const startDate = new Date(start);
    const endDate = new Date(end);

    const sameMonth = startDate.getMonth() === endDate.getMonth();
    const format = { month: "short", day: "numeric" } as const;

    if (start === end) return startDate.toLocaleDateString("en-US", format);
    if (sameMonth)
      return `${startDate.toLocaleDateString(
        "en-US",
        format
      )}–${endDate.getDate()}`;
    return `${startDate.toLocaleDateString(
      "en-US",
      format
    )} – ${endDate.toLocaleDateString("en-US", format)}`;
  };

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

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * bannerImages.length);
    setBannerImage(bannerImages[randomIndex]);

    const interval = setInterval(() => {
      const nextIndex = Math.floor(Math.random() * bannerImages.length);
      setBannerImage(bannerImages[nextIndex]);
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const now = new Date();
  const oneWeekFromNow = new Date();
  oneWeekFromNow.setDate(now.getDate() + 7);

  return (
    <div className="bg-gradient-to-b from-yellow-100 to-yellow-200 text-white relative">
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
            2025 Church Calendar
          </h1>
          <p className="text-lg md:text-xl mt-2 font-normal">
            Browse all scheduled programs and activities throughout the year.
          </p>
          <button
            onClick={scrollToUpcomingEvent}
            className="relative overflow-hidden px-6 py-2 rounded-md font-semibold border border-white group mt-6"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>
            <span className="relative z-10 text-white group-hover:text-red-100 transition">
              View Current / Upcoming Church Events 📅
            </span>
          </button>
        </div>
      </div>

      {/* Sticky Filter dropdown */}
      <div className="sticky top-0 z-30 bg-yellow-100 backdrop-blur-md border-b border-gray-200 text-gray-800 p-4 text-center">
        <label htmlFor="month" className="mr-2 font-medium">
          Filter by Month:
        </label>
        <select
          id="month"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="text-black px-3 py-1 rounded-md border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-yellow-300"
        >
          {months.map((month) => (
            <option key={month} value={month}>
              {month}
            </option>
          ))}
        </select>
      </div>

      {/* Events List */}
      <div className="px-4 pb-12 max-w-3xl mx-auto">
        {loading ? (
          <div className="text-center text-gray-400">Loading events...</div>
        ) : (
          events.map((event, index) => {
            const startDate = new Date(event.startDate);
            const isSoon = startDate >= now && startDate <= oneWeekFromNow;

            return (
              <div
                key={event._id}
                ref={(el) => (eventRefs.current[event._id] = el)}
                className={`rounded-lg p-4 mb-4 shadow-md transition-opacity duration-700 ease-in-out opacity-0 animate-fadeIn ${
                  isSoon
                    ? "bg-yellow-300 border-l-4 border-yellow-500 text-black"
                    : "bg-white text-black"
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h2 className="text-xl font-bold mb-1">{event.title}</h2>
                <p className="text-sm text-gray-700 italic">
                  {formatDateRange(event.startDate, event.endDate)}
                </p>
                <p className="mt-2 text-gray-800">{event.description}</p>
              </div>
            );
          })
        )}
      </div>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showTopButton && (
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 100, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <div className="relative group">
              <button
                onClick={scrollToTop}
                className="relative w-14 h-14 flex items-center justify-center rounded-full bg-white text-deepblue shadow-xl hover:bg-yellow-300 transition duration-300 mb-20"
                aria-label="Back to Top"
              >
                <svg className="absolute top-0 left-0 w-full h-full">
                  <circle
                    cx="28"
                    cy="28"
                    r="24"
                    stroke="#facc15"
                    strokeWidth="4"
                    fill="none"
                    strokeDasharray={150}
                    strokeDashoffset={150 - scrollProgress * 150}
                    className="transition-all duration-200 ease-out"
                  />
                </svg>
                <ArrowUpIcon className="h-6 w-6 z-10" />
              </button>

              {/* Tooltip */}
              <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 text-sm bg-black text-white px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition duration-300 whitespace-nowrap z-50">
                Back to Top
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fade In Animation */}
      <style jsx>{`
        @keyframes fadeIn {
          to {
            opacity: 1;
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s forwards;
        }
      `}</style>
    </div>
  );
}
