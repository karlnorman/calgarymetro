"use client";

import "./globals.css"; // or your global styles
import { usePathname } from "next/navigation";
import UserStatusBanner from "@/components/UserStatusBanner";
import { SessionProvider } from "next-auth/react";
import Footer from "@/components/Footer"; // adjust path if needed

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const showBanner = !pathname.startsWith("/admin");

  return (
    <html lang="en">
      <body>
        <SessionProvider>
          {showBanner && <UserStatusBanner />}
          {children}
          {showBanner && <Footer />}
        </SessionProvider>
      </body>
    </html>
  );
}
