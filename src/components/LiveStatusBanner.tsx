"use client";
import { useEffect, useState } from "react";

export default function LiveStatusBanner() {
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("isLiveFeedOn");
    if (saved !== null) setIsLive(saved === "true");

    const onStorage = (e: StorageEvent) => {
      if (e.key === "isLiveFeedOn" && e.newValue !== null) {
        setIsLive(e.newValue === "true");
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return (
    <div className="fixed bottom-[100px] right-4 z-50">
      {/* ✅ Updated with animate-pulse */}
      <div
        className={`flex items-center gap-2 px-4 py-2 rounded-full shadow-lg transition-all duration-500 ${
          isLive
            ? "bg-red-600 text-white animate-pulse"
            : "bg-gray-300 text-gray-700"
        }`}
      >
        {isLive ? "LIVE 🔴" : "OFFLINE"}
      </div>
    </div>
  );
}
