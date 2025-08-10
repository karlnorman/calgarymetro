"use client";

import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa";
import { useSession, signOut } from "next-auth/react"; // ✅ keep this import here

const socialLinks = [
  {
    icon: <FaFacebookF />,
    url: "https://www.facebook.com/metrofilipino",
    label: "Facebook",
    color: "hover:text-blue-500",
  },
  {
    icon: <FaInstagram />,
    url: "https://www.instagram.com/calgarymetrofilipinosda.church/",
    label: "Instagram",
    color: "hover:text-pink-400",
  },
  {
    icon: <FaTiktok />,
    url: "https://www.tiktok.com/discover/metro-community-sda-church",
    label: "TikTok",
    color: "hover:text-black",
  },
];

export default function Footer() {
  const { data: session } = useSession(); // ✅ Moved INSIDE the component

  return (
    <footer className="bg-deepblue text-white text-sm py-6">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between gap-4">
        <div>
          <p>
            &copy; {new Date().getFullYear()} Calgary M.E.T.R.O. Filipino SDA
            Church
          </p>
          <p>5511 Baroc Rd NW, Calgary, AB</p>
        </div>

        <div className="flex gap-4 justify-center md:justify-end text-lg">
          {socialLinks.map((link, index) => (
            <Link
              key={index}
              href={link.url}
              target="_blank"
              aria-label={link.label}
              className={`relative group w-10 h-10 flex items-center justify-center rounded-full overflow-hidden border border-white transition-transform duration-500 transform-gpu ${link.color}`}
            >
              <span className="absolute inset-0 before-style group-hover:translate-y-0" />
              <span className="relative z-10 transform transition-transform duration-500 group-hover:rotate-[360deg]">
                {link.icon}
              </span>
            </Link>
          ))}
        </div>

        <Link href="/privacy" className="hover:underline text-sm text-white">
          Privacy Policy
        </Link>
      </div>
    </footer>
  );
}
