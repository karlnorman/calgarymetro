"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import LightboxGallery from "@/components/LightboxGallery";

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

const galleryImages = [
  {
    src: "/ministries/evangelism.jpeg",
    title: "Sabbath Worship",
    description: "Uplifting music and praise",
  },
  {
    src: "/ministries/young2.jpeg",
    title: "Youth Camp",
    description: "Fellowship in the great outdoors",
  },
  {
    src: "/ministries/music.jpg",
    title: "Concert for a Cause",
    description: "A harmonic celebration of faith",
  },
  {
    src: "/ministries/pathfinders.jpeg",
    title: "Pathfinder Activity",
    description: "Leadership and teamwork",
  },
  {
    src: "/ministries/prayerministry.jpeg",
    title: "AY Program",
    description: "Youth-led service and engagement",
  },
  {
    src: "/ministries/recent.png",
    title: "Recent Service",
    description: "Recent church activities",
  },
];

export default function GalleryPage() {
  const [bannerImage, setBannerImage] = useState<string>(bannerImages[0]);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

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

          <h1 className="text-3xl md:text-5xl font-bold mt-6">Photo Gallery</h1>
          <p className="text-lg md:text-xl mt-2 font-normal">
            "Moments of faith and fellowship."
          </p>
          <button
            onClick={() => {
              const el = document.getElementById("gallery-section");
              if (el) {
                el.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="relative overflow-hidden px-6 py-2 rounded-md font-semibold border border-white group mt-6"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-full transition-transform duration-700 ease-in-out"></span>
            <span className="relative z-10 text-white group-hover:text-red-100 transition">
              Browse Our Gallery 📷
            </span>
          </button>
        </div>
      </div>

      {/* Gallery Grid */}
      <main
        id="gallery-section"
        className="min-h-screen bg-[#f8e37a] py-16 px-4 text-black"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-10">
            Church Highlights
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {galleryImages.map((img, index) => (
              <div
                key={index}
                className="cursor-pointer overflow-hidden rounded-lg shadow-md hover:scale-105 transition duration-300"
                onClick={() => {
                  setSelectedIndex(index);
                  setLightboxOpen(true);
                }}
              >
                <Image
                  src={img.src}
                  alt={img.title}
                  width={500}
                  height={300}
                  className="w-full h-60 object-cover"
                />
                <p className="text-center mt-2 font-medium">{img.title}</p>
              </div>
            ))}
          </div>
        </div>

        <LightboxGallery
          open={lightboxOpen}
          setOpen={setLightboxOpen}
          images={galleryImages}
        />
      </main>
    </div>
  );
}
