"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import { signIn } from "next-auth/react";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (res.ok) {
      setSuccess("Account created successfully!");
    } else {
      setError(data.error);
    }
  };

  const handleGoogleSignIn = async () => {
    await signIn("google");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-start px-4 py-10 relative">
      {/* Back to Home */}
      <Link
        href="/"
        className="absolute top-4 left-4 text-blue-600 underline hover:text-blue-800"
      >
        ← Back to Home
      </Link>

      {/* Centered Holographic Logo */}
      <div className="mb-8">
        <Image
          src="/pngegg1.png"
          alt="Church Logo"
          width={120}
          height={120}
          className="mx-auto drop-shadow-xl"
        />
      </div>

      <form onSubmit={handleSignup} className="space-y-4 w-full max-w-sm">
        <h1 className="text-2xl font-bold text-center">Create Account</h1>

        {error && <p className="text-red-600 text-sm text-center">{error}</p>}
        {success && (
          <p className="text-green-600 text-sm text-center">{success}</p>
        )}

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
        <input
          type="password"
          placeholder="Confirm Password"
          className="border p-2 w-full text-black"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-deepblue text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
          Create Account
        </button>
      </form>
    </div>
  );
}
