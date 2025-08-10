"use client";

import { useEffect, useState } from "react";
import AdminAccess from "@/components/AdminAccess";

export default function ManageGallery() {
  const [media, setMedia] = useState<any[]>([]);
  const [form, setForm] = useState({ imageUrl: "", caption: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch("/api/gallery");
        if (!res.ok) throw new Error("Failed to fetch gallery");
        const data = await res.json();
        setMedia(data);
      } catch (err: any) {
        setError(err.message || "Error loading gallery");
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Upload failed");
      const newMedia = await res.json();
      setMedia((prev) => [...prev, newMedia]);
      setForm({ imageUrl: "", caption: "" });
    } catch (err) {
      setError("Failed to upload image.");
    }
  };

  return (
    <AdminAccess
      message="Only admins can manage the gallery"
      logoSrc="/metrologo.jpg"
    >
      <div className="p-6 space-y-6">
        <h1 className="text-2xl font-bold mb-4">🖼️ Gallery Upload</h1>

        <form onSubmit={handleSubmit} className="grid gap-2 max-w-md mb-6">
          <input
            type="url"
            placeholder="Image URL"
            value={form.imageUrl}
            onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
            className="border p-2"
            required
          />
          <input
            type="text"
            placeholder="Caption"
            value={form.caption}
            onChange={(e) => setForm({ ...form, caption: e.target.value })}
            className="border p-2"
            required
          />
          <button
            type="submit"
            className="bg-deepblue text-white px-4 py-2 rounded-md"
          >
            Upload
          </button>
        </form>

        {loading && <p className="text-gray-600">Loading gallery...</p>}
        {error && <p className="text-red-600">❌ {error}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {media.map((m, idx) => (
            <div key={idx} className="border p-2 bg-white rounded shadow">
              <img
                src={m.imageUrl}
                alt={m.caption}
                className="w-full h-40 object-cover"
              />
              <p className="mt-2 text-sm text-center">{m.caption}</p>
            </div>
          ))}
        </div>
      </div>
    </AdminAccess>
  );
}
