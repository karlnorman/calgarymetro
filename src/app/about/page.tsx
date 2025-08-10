"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { motion, AnimatePresence } from "framer-motion";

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

const AboutPage: React.FC = () => {
  const [bannerImage, setBannerImage] = useState<string>(bannerImages[0]);
  const [activeCardIndex, setActiveCardIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const handleCardClick = (index: number) => {
    setActiveCardIndex(activeCardIndex === index ? null : index);
  };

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
    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setActiveCardIndex(null);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCardIndex(null);
    };

    document.addEventListener("click", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("click", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const cards = [
    {
      title: "About Calgary M.E.T.R.O. Filipino Seventh-Day Adventist Church",
      summary:
        "The Calgary M.E.T.R.O. Filipino Seventh-day Adventist Church is a welcoming, Christ-centered community for Filipino immigrants, offering vibrant programs for all ages and inviting everyone to join our Sabbath worship and fellowship.",
      detail: [
        "The Calgary M.E.T.R.O. Filipino Seventh-day Adventist Church is a Christ-centered congregation eagerly anticipating the return of our Lord and Saviour, Jesus Christ. We promote a nurturing and compassionate environment for all members and guests. Our church is a notable Filipino Seventh-day Adventist congregation in Calgary. The majority of our members are immigrants from various regions of the Philippines who settled in Calgary. There are four spoken languages: Tagalog, Ilocano, Ilongo, and Cebuano. Since English is the language used during services, all nationalities are welcome to join our congregation.",
        "Calgary M.E.T.R.O has active programs for men and women of all ages. Our Pathfinder club is one of the most active uniform ministry clubs in the Alberta Conference.",
        "If you reside in Calgary, or a first-time visitor, or intend to relocate to the area.  Feel free to get in touch with us.  We encourage you to join us every Sabbath for our fellowship gatherings and worship services.",
      ],
      gradient: "bg-gradient-to-br from-purple-800 to-pink-500",
      image: "/logos/metrologo.png",
    },
    {
      title: "About the M.E.T.R.O Leadership",
      summary:
        "The Calgary M.E.T.R.O. Filipino SDA Church is led by Pastor Samuel Cadiz",
      detail: [
        "The Calgary M.E.T.R.O. Filipino Seventh-day Adventist Church is led by Pastor Samuel Cadiz, whose passionate leadership and deep commitment to the congregation have fostered a nurturing and vibrant community. Under his guidance, the church has become a beacon of hope and faith for its members, many of whom are Filipino immigrants seeking a supportive spiritual home in Calgary.",
        "Pastor Samuel emphasizes the importance of fellowship, compassion, and service, inspiring members to actively participate in church programs and outreach initiatives. His vision for a Christ-centered congregation encourages everyone to grow in their faith while building strong connections with one another, making the church a welcoming place for all, regardless of background.",
      ],
      gradient: "bg-gradient-to-br from-lime-300 to-sky-500",
      image: "/logos/PastorSam.png",
    },
    {
      title: "About the Seventh-Day Adventists",
      summary:
        "The Seventh-day Adventist Church, a Protestant denomination with around 19 million members globally, emphasizes improving lives, the belief in the Trinity, salvation through Jesus, and adherence to God's principles in all aspects of life while looking forward to Christ's imminent return.",
      detail: [
        "The Seventh-day Adventist Church is a mainstream Protestant church with approximately 19 million members worldwide, including more than one million in North America. The Seventh-day Adventist Church seeks to enhance the quality of life for people everywhere and to let people know that Jesus is coming again soon.",
        "Adventists believe a Trinity of three persons—the Father, the Son, and the Holy Spirit—make up one God. They made salvation possible when Jesus, the Son, came to earth as a baby in Bethlehem and lived a sinless life in accordance with the Father's will. When Jesus was crucified for the sins of the people of the world and arose from the dead on the third day, victory was won for everyone.",
        "When He returned to heaven following the resurrection, Jesus left the Holy Spirit to serve as our Comforter and Counselor. He promised to return to earth a second time to complete His plan of salvation and take His people to heaven. Adventists are among the believers who look forward to that day.",
        "Adventists believe that God is concerned with the quality of human life, and that everything—the way we live, eat, speak, think, treat each other, and care for the world around us—is part of His plan. Our families, our children, our jobs, our talents, our money, and our time are all important to Him.",
      ],
      gradient: "bg-gradient-to-br from-rose-500 to-yellow-300",
      image: "/logos/pngegg1.png",
    },
  ];

  return (
    <div className="bg-deepblue text-white">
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
          <h1 className="text-3xl md:text-5xl font-bold mt-6">About Us</h1>
          <p className="text-lg md:text-xl mt-2 font-normal">
            Ministry Enhanced Through Reaching Out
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
              Learn more about us! 🫶
            </span>
          </button>
        </div>
      </div>

      {/* Interactive Cards */}
      <div className="flex flex-col items-center py-16 px-4 gap-8">
        <div
          id="about-section"
          ref={containerRef}
          className="container grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {cards.map((card, index) => {
            const isActive = activeCardIndex === index;
            const isInactive = activeCardIndex !== null && !isActive;

            return (
              <motion.div
                layout
                transition={{ layout: { duration: 0.6, type: "spring" } }}
                key={index}
                onClick={() => handleCardClick(index)}
                className={`
                  relative bg-white rounded-[15px] shadow-xl cursor-pointer overflow-hidden
                  ${isActive ? "col-span-1 h-auto" : "h-[400px]"}
                  ${isInactive ? "opacity-40 scale-95" : "hover:scale-[1.02]"}
                   duration-500 ease-in-out
                `}
              >
                <motion.div layout className="relative z-10 p-6 text-center">
                  <h2 className="text-2xl font-bold mb-2 text-black">
                    {card.title}
                  </h2>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="text-gray-700 font-medium space-y-4 text-center mb-20 overflow-hidden"
                      >
                        {card.detail.map((paragraph, i) => (
                          <p key={i} className="mb-4">
                            {paragraph}
                          </p>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                <motion.div
                  layout
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  className={`absolute bottom-0 left-0 w-full z-0 ${
                    card.gradient
                  }
                    ${
                      isActive
                        ? "h-[80px] rounded-b-[15px]"
                        : "h-full hover:h-[60px] rounded-[15px]"
                    }
                    transition-all duration-700 ease-in-out`}
                >
                  <div className="absolute inset-0 w-1/2 h-full bg-white/10 rounded-l-[15px]" />
                  <div className="absolute bottom-4 right-4 z-0">
                    <Image
                      src={card.image}
                      alt={card.title + " Logo"}
                      width={100}
                      height={100}
                      className="transition-all opacity-90 hover:opacity-100 shadow-xl rounded-full"
                    />
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
