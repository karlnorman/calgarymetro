"use client";

import { useSession, signOut } from "next-auth/react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function UserStatusBanner() {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const [justSignedIn, setJustSignedIn] = useState(false);

  // Detect if redirected after login
  useEffect(() => {
    if (window && window.performance) {
      const perfEntries = performance.getEntriesByType("navigation");
      if (
        perfEntries.length > 0 &&
        (perfEntries[0] as PerformanceNavigationTiming).type === "reload" &&
        session?.user
      ) {
        setJustSignedIn(true);
        setTimeout(() => setJustSignedIn(false), 5000); //
      }
    }
  }, [session?.user]);

  if (status === "loading") return null;

  return (
    <div className="fixed top-4 right-4 z-50 px-4 py-1 rounded-md text-xs flex items-center gap-4">
      {session?.user ? (
        <>
          <p className="bg-black/20 px-2 py-1 rounded">
            🔵 Welcome{" "}
            <strong>{session.user.username ?? session.user.email}</strong> !
          </p>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="text-sm bg-white opacity-70 px-1.5 py-1 rounded-md text-black text-hover:underline"
          >
            Logout
          </button>
        </>
      ) : (
        <Link href="/signin">
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition">
            Login
          </button>
        </Link>
      )}

      {/* Simple login toast */}
      {justSignedIn && (
        <span className="absolute top-full mt-1 text-xs bg-green-100 text-green-700 px-2 py-1 rounded shadow">
          You’re now signed in!
        </span>
      )}
    </div>
  );
}
