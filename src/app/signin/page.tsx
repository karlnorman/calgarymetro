"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function SigninPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
      callbackUrl: "/", // redirect to home
    });

    if (res?.error) {
      setError("Invalid email or password.");
    } else {
      // Fetch user session to get role
      const userRes = await fetch("/api/auth/session");
      const userData = await userRes.json();
      const role = userData?.user?.role;

      // Set login notification flag
      localStorage.setItem("loginSuccess", "true");

      if (role === "admin") {
        window.open("/admin", "_blank"); // open admin in new tab
      }

      router.push("/"); // redirect to homepage
    }
  };

  const handleGoogleSignIn = async () => {
    await signIn("google", { callbackUrl: "/" });
    localStorage.setItem("loginSuccess", "true");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-start px-4 py-10 relative">
      <Link
        href="/"
        className="absolute top-4 left-4 text-blue-600 underline hover:text-blue-800"
      >
        ← Back to Home
      </Link>

      <div className="mb-8">
        <Image
          src="/pngegg1.png"
          alt="Church Logo"
          width={120}
          height={120}
          className="mx-auto drop-shadow-xl"
        />
      </div>

      <form onSubmit={handleLogin} className="space-y-4 w-full max-w-sm">
        <h1 className="text-2xl font-bold text-center">Sign In</h1>
        {error && <p className="text-red-600 text-sm text-center">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full text-black"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full text-black"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-deepblue text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          Sign In
        </button>
      </form>
    </div>
  );
}
