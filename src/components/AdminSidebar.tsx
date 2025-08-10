"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/events", label: "Manage Events" },
  { href: "/admin/testimonials", label: "Testimonials" },
  { href: "/admin/gallery", label: "Gallery Media" },
  { href: "/admin/messages", label: "Messages" },
  { href: "/admin/transactions", label: "Transactions" },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="bg-deepblue text-white w-full md:w-64 min-h-screen p-4 sticky top-0">
      <h2 className="text-xl font-bold mb-6">Admin Panel</h2>
      <nav className="space-y-3">
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={`block px-3 py-2 rounded-md text-sm ${
              pathname === href
                ? "bg-white text-black font-semibold"
                : "hover:bg-white/10"
            }`}
          >
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
