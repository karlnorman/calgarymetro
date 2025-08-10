//componenst/AdminAccess.tsx

"use client";

import { useEffect, useState } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";

interface AdminAccessProps {
  children: React.ReactNode;
  logoSrc?: string;
  message?: string;
  redirectTo?: string; // e.g., "/"
}

export default function AdminAccess({
  children,
  logoSrc = "/metrologo.jpg",
  message = "Admin Access Required",
  redirectTo,
}: AdminAccessProps) {
  const { data: session, status } = useSession();
  const [showFallback, setShowFallback] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (status !== "loading" && (!session || session.user.role !== "admin")) {
      if (redirectTo) {
        router.push(redirectTo);
      } else {
        setTimeout(() => setShowFallback(true), 500); // slight delay
      }
    }
  }, [session, status, redirectTo, router]);

  if (status === "loading") {
    return <p className="p-6 text-center">Checking authentication...</p>;
  }

  if (!session || session.user.role !== "admin") {
    if (redirectTo) return null;

    return showFallback ? (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="min-h-screen flex flex-col items-center justify-center space-y-6 p-6"
      >
        <Image src={logoSrc} alt="Logo" width={120} height={120} />
        <h2 className="text-xl font-semibold">{message}</h2>
        <button
          onClick={() => signIn()}
          className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-semibold transition"
        >
          Login
        </button>
      </motion.div>
    ) : null;
  }

  return <>{children}</>;
}
