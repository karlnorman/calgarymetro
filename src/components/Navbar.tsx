"use client";

import { useState } from "react";
import Link from "next/link";
import { HiMenu, HiX } from "react-icons/hi";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Ministries", href: "/ministries" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
  { label: "Testimonials", href: "/view-testimonials" },
  { label: "Ways to Give", href: "/waystogive" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <nav className="absolute top-0 left-0 w-full z-50 px-6 py-4 text-white">
      {/* Desktop Nav */}
      <ul className="hidden md:flex justify-center gap-6 font-semibold text-lg">
        {navItems.map((item, index) => {
          const isActive = pathname === item.href;

          return (
            <li className="nav-item" key={index}>
              <Link
                href={item.href}
                className="nav-link relative inline-block px-2 py-1 group"
              >
                <span
                  className={`nav-bg ${isActive ? "scale-110 opacity-60" : ""}`}
                ></span>
                <span
                  className={`nav-border ${
                    isActive ? "before:scale-x-100 after:scale-x-100" : ""
                  }`}
                ></span>
                <span
                  className={`nav-text relative z-10 ${
                    isActive ? "text-black" : ""
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Hamburger Button */}
      <div className="md:hidden flex justify-end">
        <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle Menu">
          {menuOpen ? <HiX size={26} /> : <HiMenu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="md:hidden mt-4 bg-black/80 backdrop-blur text-white text-center rounded-lg p-4 animate-fade-in space-y-4 shadow-lg">
          {navItems.map((item, index) => (
            <li key={index}>
              <Link
                href={item.href}
                className="block py-2 font-medium hover:text-blue-300 transition"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
