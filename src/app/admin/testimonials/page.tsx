"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import AdminAccess from "@/components/AdminAccess";

interface Testimonial {
  _id: string;
  quote: string;
  name?: string;
  image?: string;
  approved: boolean;
  createdAt: string;
}

export default function AdminTestimonialsPage() {
  const { data: session, status } = useSession();
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [filterText, setFilterText] = useState("");

  const filteredTestimonials = testimonials.filter((t) => {
    const search = filterText.toLowerCase();
    return (
      t.name?.toLowerCase().includes(search) ||
      (t as any)?.email?.toLowerCase().includes(search)
    );
  });

  useEffect(() => {
    if (status === "loading") return; // Wait for session to load

    if (!session) {
      setError("Not authenticated");
      setLoading(false);
      return;
    }

    const fetchTestimonials = async () => {
      try {
        const res = await fetch("/api/admin/testimonials", {
          headers: {
            Authorization: `Bearer ${session.accessToken ?? ""}`,
            "Content-Type": "application/json",
          },
        });

        if (!res.ok) throw new Error("Not authorized or failed to fetch");

        const data = await res.json();
        setTestimonials(data);
      } catch (err: any) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, [session, status]);

  const handleApprove = async (id: string) => {
    setActionLoading(id);
    try {
      const res = await fetch(`/api/admin/testimonials/${id}`, {
        method: "PATCH",
      });
      if (!res.ok) throw new Error("Failed to approve");
      setSuccessMessage("✅ Testimonial approved!");
      setTestimonials((prev) =>
        prev.map((t) => (t._id === id ? { ...t, approved: true } : t))
      );
    } catch {
      setSuccessMessage("❌ Error approving testimonial.");
    } finally {
      setActionLoading(null);
      setTimeout(() => setSuccessMessage(""), 3000);
    }
  };

  const handleDelete = async (id: string) => {
    const confirm = window.confirm("Are you sure you want to delete this?");
    if (!confirm) return;

    setActionLoading(id);
    try {
      const res = await fetch(`/api/admin/testimonials/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete");
      setSuccessMessage("🗑️ Testimonial deleted.");
      setTestimonials((prev) => prev.filter((t) => t._id !== id));
    } catch {
      setSuccessMessage("❌ Error deleting testimonial.");
    } finally {
      setActionLoading(null);
      setTimeout(() => setSuccessMessage(""), 3000);
    }
  };

  return (
    <AdminAccess
      message="Only admins can manage the gallery"
      logoSrc="/metrologo.jpg"
    >
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-4">Admin Testimonials</h1>

        <input
          type="text"
          placeholder="Filter by name or email"
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          className="border p-2 rounded w-full mb-4"
        />

        {successMessage && (
          <p className="text-center text-green-600 font-medium mb-4">
            {successMessage}
          </p>
        )}

        {loading && (
          <p className="text-center text-gray-600">Loading testimonials...</p>
        )}
        {error && <p className="text-center text-red-500">❌ {error}</p>}

        {!loading && !error && (
          <ul className="space-y-4">
            {filteredTestimonials.map((t) => (
              <li
                key={t._id}
                className="p-4 border rounded-md bg-white text-black"
              >
                <p className="italic">"{t.quote}"</p>
                <p className="text-sm text-gray-500 mt-2">
                  Approved: {t.approved ? "✅" : "⛔"}
                </p>

                <div className="flex gap-3 mt-4">
                  {!t.approved && (
                    <button
                      onClick={() => handleApprove(t._id)}
                      className="px-4 py-1 bg-green-600 text-white rounded hover:bg-green-700 transition"
                      disabled={actionLoading === t._id}
                    >
                      {actionLoading === t._id ? "Approving..." : "Approve"}
                    </button>
                  )}

                  <button
                    onClick={() => handleDelete(t._id)}
                    className="px-4 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
                    disabled={actionLoading === t._id}
                  >
                    {actionLoading === t._id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </AdminAccess>
  );
}
