// app/admin/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useSession, signIn, signOut } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";

export default function AdminHome() {
  const [isLiveFeedOn, setIsLiveFeedOn] = useState(false);
  const { data: session, status } = useSession();

  // ✅ Load saved state from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("isLiveFeedOn");
    if (saved !== null) {
      setIsLiveFeedOn(saved === "true");
    }
  }, []);

  // ✅ Toggle and persist to localStorage
  const toggleLiveStatus = () => {
    setIsLiveFeedOn((prev) => {
      const updated = !prev;
      localStorage.setItem("isLiveFeedOn", updated.toString());
      alert(`Live status is now ${updated ? "ON 🔴" : "OFF ⚫"}`);
      return updated;
    });
  };

  if (status === "loading") {
    return <p className="p-6 text-center">Checking authentication...</p>;
  }

  if (!session || session.user.role !== "admin") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-6 p-6">
        <Image src="/metrologo.jpg" alt="Logo" width={120} height={120} />
        <h2 className="text-xl font-semibold">Admin Access Required</h2>
        <button
          onClick={() => signIn()}
          className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-semibold transition"
        >
          Login
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6">
      <h1 className="text-3xl font-bold">
        Welcome, {session?.user?.email ?? "Admin"}
      </h1>
      <p className="text-lg text-gray-700">
        You are logged in as:{" "}
        <span className="font-semibold">{session?.user?.username}</span> (
        {session?.user?.role})
      </p>

      {/* ✅ Local toggle instead of API call */}
      <div className="flex items-center gap-4">
        <span className="font-medium">Live Feed Status:</span>
        <button
          onClick={toggleLiveStatus}
          className={`px-4 py-2 rounded-md font-semibold shadow ${
            isLiveFeedOn ? "bg-red-600 text-white" : "bg-gray-300 text-black"
          }`}
        >
          {isLiveFeedOn ? "Live ON" : "Offline"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <div className="bg-rosepink text-white p-6 rounded-md shadow">
          <h2 className="text-lg font-semibold">Manage Events</h2>
          <p>View, create, edit, or delete calendar events.</p>
        </div>
        <div className="bg-gold text-black p-6 rounded-md shadow">
          <h2 className="text-lg font-semibold">Approve Testimonials</h2>
          <p>Filter and approve member stories of faith.</p>
        </div>
        <div className="bg-peach text-black p-6 rounded-md shadow">
          <h2 className="text-lg font-semibold">Review Messages</h2>
          <p>Respond to prayer requests or inquiries.</p>
        </div>
      </div>

      <Link href="/admin/transactions">
        <div className="bg-white text-black p-6 rounded-md shadow cursor-pointer hover:bg-gray-100">
          <h2 className="text-lg font-semibold">💳 Transactions</h2>
          <p>View donation submissions and payment records.</p>
        </div>
      </Link>

      <div className="mt-10 text-center">
        <button
          onClick={() => signOut()}
          className="px-6 py-2 rounded bg-red-600 hover:bg-red-700 text-white font-semibold transition"
        >
          Logout (Admin)
        </button>
      </div>
    </div>
  );
}
