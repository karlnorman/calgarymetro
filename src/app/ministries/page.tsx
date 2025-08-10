"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpIcon } from "@heroicons/react/24/outline";
import { Download } from "lucide-react";
import "@/styles/ministries.css";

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

const ministries = [
  {
    name: "Prayer Ministries",
    img: "/ministries/prayerministry.jpeg",
    url: "https://www.revivalandreformation.org/",
  },
  {
    name: "Men's Ministries",
    img: "/ministries/menadventist.jpeg",
    url: "https://www.emale.org/",
  },
  {
    name: "Women's Ministry",
    img: "ministries/womenministry.jpeg",
    url: "https://women.adventist.org/",
  },
  {
    name: "METRO Pathfinder Club",
    tagline: "Club Ministries",
    img: "ministries/pathfinder.svg",
    desc: [
      "The METRO Pathfinder Club is a dynamic youth organization affiliated with the Seventh-day Adventist Church, open to all young people regardless of their religious background. Our club offers a diverse range of activities designed to develop leadership skills and foster a sense of community pride.",

      "Members participate in camping trips and learn essential survival skills, engage in community outreach initiatives like food drives and visits to the elderly, and receive interactive training in various areas, including arts, nature conservation, and vocational skills. With dedicated staff providing personal care and encouragement, participants can earn awards for successfully completing training modules, making the METRO Pathfinder Club an enriching experience for all youth.",
    ],
    url: "https://clubministries.albertaadventist.ca/pathfinders/",
    reg: "https://docs.google.com/forms/d/e/1FAIpQLSejGmozI5SKC-hNPmGXqSriJPmafFv9l9GHZ7BNP7jRsKzR-A/viewform?usp=dialog",
    med: "https://s3.us-east-2.wasabisys.com/assets.adventistconnect.org/calgary0/6115a0a2d15ff860a7b9483c.pdf?response-content-type=application%2Fpdf&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=CHEAZ6H9VUZV6DM6BPQE%2F20250727%2Fus-east-2%2Fs3%2Faws4_request&X-Amz-Date=20250727T223658Z&X-Amz-SignedHeaders=host&X-Amz-Expires=14400&X-Amz-Signature=2af604d56a2719f7872b87901baafc06572adb729ba6fa904556522aa4de2b49",
  },
  {
    name: "Fireflies Adventurer Club",
    tagline: "Club Ministries",
    img: "ministries/fireflies.svg",
    desc: [
      "The Fireflies Adventurer Club is a vibrant ministry of the Seventh-day Adventist Church, welcoming families with children in Preschool through Grade 4. This program is designed to support parents in guiding their children as they grow into devoted followers of Christ in today’s world.",

      "Through engaging activities and a structured curriculum, the Fireflies Adventurer Club helps children commit their hearts to Jesus while fostering a positive attitude toward Christian living. Participants develop essential habits and skills to live for Christ, learn good sportsmanship, and enhance their ability to connect with others. The program also empowers parents and caregivers to become confident co-laborers in their children's spiritual journeys, all while discovering their God-given abilities and understanding what makes families strong.",
    ],
    reg: "https://docs.google.com/forms/d/e/1FAIpQLSfwaBIqcT3a9OB709vvwYuK_KHdhs2aMaLKra8pY_3K1M7FTQ/viewform?usp=dialog",
    url: "https://www.clubministries.org/adventurers/",
  },
  {
    name: "Alibata Masterguide in Training Club",
    tagline: "Club Ministries",
    img: "/ministries/alibata.svg",
    desc: [
      "The Alibata Master Guide Club is dedicated to connecting individuals with God through the exploration of His creation, specifically tailored for youth and young adults aged 16 and older. Our program emphasizes outdoor activities and is rooted in the Master Guide curriculum, inspiring members to appreciate and engage with nature.",

      "Our vision is to foster a deep connection with God through the beauty of the outdoors. We aim to motivate participants to enjoy God's creation by equipping them with the skills needed to lead successful outdoor expeditions in unique locations. Through our activities, members will connect with God and others, discover the wonders of nature, practice camping skills, enhance their resilience, and take a refreshing break from daily routines. Join us in experiencing the transformative power of the great outdoors!",
    ],
    reg: "https://drive.google.com/file/d/1oKdHCoXVmTg69OGO_k2X1E8f72E6RQTq/view?usp=drive_link",
    url: "https://www.clubministries.org/masterguides/",
    liability:
      "https://drive.google.com/file/d/1DcxVZkHd7wORagSiADUjioDT7RCuhJ11/view?usp=drive_link",
  },
  {
    name: "Youth and Young Adult Ministries",
    img: "ministries/young2.jpeg",
    url: "https://www.albertaadventist.ca/administration-departments/departments-ministries/youthandyoungadults",
  },
  {
    name: "Family Ministries",
    img: "/ministries/family.jpg",
  },
  {
    name: "Children's Ministries",
    img: "/ministries/childrens.png",
    url: "https://bibleschools.com/en/1181",
  },
  {
    name: "Sabbath School/Personal Ministries",
    img: "/ministries/evangelism.jpeg",
  },
  {
    name: "Health Ministries",
    img: "/ministries/health.jpg",
  },
  {
    name: "Music Ministries",
    img: "/ministries/music.jpg",
  },
  {
    name: "Adventist Community Services",
    img: "/pngegg1.png",
  },
];

export default function MinistriesPage() {
  const [bannerImage, setBannerImage] = useState<string>(bannerImages[0]);
  const [selectedMinistry, setSelectedMinistry] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const changeImage = () => {
      const randomIndex = Math.floor(Math.random() * bannerImages.length);
      setBannerImage(bannerImages[randomIndex]);
    };
    changeImage();
    const interval = setInterval(changeImage, 25000);
    return () => clearInterval(interval);
  }, []);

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

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-black text-white">
      {/* Hero Banner */}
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
              alt="Church Logo"
              width={120}
              height={120}
              priority
            />
          </div>

          <h1 className="text-3xl md:text-5xl font-bold mt-6">
            Our Ministries
          </h1>
          <p className="text-lg md:text-xl mt-2 font-normal">
            "Serving others is serving God."
          </p>
          <button
            onClick={() => {
              const el = document.getElementById("ministries-section");
              if (el) {
                el.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="relative overflow-hidden px-6 py-2 rounded-md font-semibold border border-white group mt-6"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>
            <span className="relative z-10 text-white group-hover:text-red-100 transition">
              Be a Part of Something Greater! ✨
            </span>
          </button>
        </div>
      </div>

      {/* Ministries Grid */}
      <main
        id="ministries-section"
        className="min-h-screen bg-[#f8e37a] py-16 px-4 text-black"
      >
        <h2 className="text-4xl font-bold text-center mb-12">
          Let's Get Involved
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-20 place-items-center max-w-6xl mx-auto">
          {ministries.map((ministry, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedMinistry(ministry)}
              className="text-center hover:scale-105 transition-transform duration-300 cursor-pointer"
            >
              <img
                src={ministry.img}
                alt={ministry.name}
                className={`hover-img mx-auto ${
                  idx % 2 === 1 ? "rounded-full" : "rounded-none"
                }`}
              />
              <p className="mt-8 text-xl font-bold text-gray-900">
                {ministry.name}
              </p>
              {ministry.tagline && (
                <p className="text-xl font-medium text-gray-900">
                  ({ministry.tagline})
                </p>
              )}
            </div>
          ))}
        </div>

        {selectedMinistry && (
          <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center px-4">
            <div className="bg-white text-black max-w-lg w-full rounded-xl shadow-2xl p-6 relative">
              <button
                onClick={() => setSelectedMinistry(null)}
                className="absolute top-3 right-3 text-2xl font-bold text-gray-500 hover:text-black"
              >
                &times;
              </button>
              <img
                src={selectedMinistry.img}
                alt={selectedMinistry.name}
                className="mx-auto w-32 h-32 object-cover mb-6 rounded-full"
              />
              <h3 className="text-xl font-bold text-center">
                {selectedMinistry.name}
              </h3>
              {selectedMinistry.tagline && (
                <p className="text-sm font-medium text-gray-600 text-center mb-4">
                  ({selectedMinistry.tagline})
                </p>
              )}
              <p className="text-center mb-6">
                {selectedMinistry.desc || "Description coming soon."}
              </p>
              <div className="flex flex-wrap justify-center gap-4 mt-6">
                {selectedMinistry.reg && (
                  <a
                    href={selectedMinistry.reg}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 transition"
                  >
                    Register
                  </a>
                )}

                {selectedMinistry.name ===
                  "Alibata Masterguide in Training Club" &&
                  selectedMinistry.liability && (
                    <a
                      href={selectedMinistry.liability}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded bg-green-700 px-4 py-2 text-white hover:bg-green-800 transition"
                    >
                      <Download className="w-5 h-5" />
                      Club Affirmation and Liability Release
                    </a>
                  )}

                <a
                  href={selectedMinistry.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded bg-gray-600 px-4 py-2 text-white hover:bg-gray-700 transition"
                >
                  Related Link
                </a>
              </div>
            </div>
          </div>
        )}
      </main>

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
                className="relative w-14 h-14 flex items-center justify-center rounded-full bg-white text-deepblue shadow-xl hover:bg-gray-400 transition duration-300 mb-20"
                aria-label="Back to Top"
              >
                <svg className="absolute top-0 left-0 w-full h-full">
                  <circle
                    cx="28"
                    cy="28"
                    r="24"
                    stroke="gray"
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
    </div>
  );
}
