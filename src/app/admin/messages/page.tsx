"use client";

import { useEffect, useState } from "react";
import AdminAccess from "@/components/AdminAccess";

export default function ManageMessages() {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await fetch("/api/messages");
        if (!res.ok) throw new Error("Failed to fetch messages");
        const data = await res.json();
        setMessages(data);
      } catch (err: any) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  return (
    <AdminAccess
      message="Please log in to view contact form submissions"
      logoSrc="/metrologo.jpg"
    >
      <div className="p-6 space-y-6">
        <h1 className="text-2xl font-bold mb-4">📩 Received Messages</h1>

        {loading && <p className="text-gray-600">Loading messages...</p>}
        {error && <p className="text-red-600">❌ {error}</p>}

        {!loading && messages.length === 0 && (
          <p className="text-gray-600">No messages received yet.</p>
        )}

        <ul className="space-y-4">
          {messages.map((msg) => (
            <li key={msg._id} className="border p-4 rounded-md bg-white shadow">
              <p className="font-semibold text-black">
                {msg.name} ({msg.email})
              </p>
              <p className="text-sm text-gray-500">{msg.subject}</p>
              <p className="mt-2 text-gray-800">{msg.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </AdminAccess>
  );
}
