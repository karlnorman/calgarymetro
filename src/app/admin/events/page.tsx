"use client";

import { useEffect, useState } from "react";
import AdminAccess from "@/components/AdminAccess";

export default function ManageEvents() {
  const [events, setEvents] = useState<any[]>([]);
  const [form, setForm] = useState({
    title: "",
    startDate: "",
    endDate: "",
    category: "",
    month: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/events");
        if (!res.ok) throw new Error("Failed to fetch events");
        const data = await res.json();
        setEvents(data);
      } catch (err: any) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.status === 401) {
        alert("You are not authorized to perform this action.");
        return;
      }

      const newEvent = await res.json();
      setEvents((prev) => [...prev, newEvent]);
      setForm({
        title: "",
        startDate: "",
        endDate: "",
        category: "",
        month: "",
      });
    } catch (err) {
      setError("Error adding event.");
    }
  };

  const handleUpdate = async (eventId: string) => {
    try {
      const res = await fetch(`/api/events/${eventId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: "Updated Event Title" }),
      });
      if (res.ok) {
        setEvents((prev) =>
          prev.map((ev) =>
            ev._id === eventId ? { ...ev, title: "Updated Event Title" } : ev
          )
        );
      }
    } catch (err) {
      setError("Failed to update event.");
    }
  };

  const handleDelete = async (eventId: string) => {
    try {
      const res = await fetch(`/api/events/${eventId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setEvents((prev) => prev.filter((ev) => ev._id !== eventId));
      }
    } catch (err) {
      setError("Failed to delete event.");
    }
  };

  return (
    <AdminAccess
      logoSrc="/metrologo.jpg"
      message="Please log in to manage church events"
    >
      <div className="space-y-6 p-6">
        <h1 className="text-2xl font-bold">Manage Events</h1>

        {/* ✅ Loading/Error Handling */}
        {loading && <p className="text-gray-600">Loading events...</p>}
        {error && <p className="text-red-600">❌ {error}</p>}

        {!loading && !error && (
          <>
            <form onSubmit={handleSubmit} className="grid gap-2 max-w-lg">
              <input
                type="text"
                placeholder="Title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="border p-2"
              />
              <input
                type="date"
                value={form.startDate}
                onChange={(e) =>
                  setForm({ ...form, startDate: e.target.value })
                }
                className="border p-2"
              />
              <input
                type="date"
                value={form.endDate}
                onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                className="border p-2"
              />
              <input
                type="text"
                placeholder="Category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="border p-2"
              />
              <input
                type="text"
                placeholder="Month"
                value={form.month}
                onChange={(e) => setForm({ ...form, month: e.target.value })}
                className="border p-2"
              />
              <button
                type="submit"
                className="bg-deepblue text-white px-4 py-2 rounded-md"
              >
                Add Event
              </button>
            </form>

            <ul className="space-y-2">
              {events.map((event, idx) => (
                <li key={idx} className="border p-2 space-y-2">
                  <div>
                    <strong>{event.title}</strong> ({event.startDate} –{" "}
                    {event.endDate}) – {event.month}
                  </div>
                  <div className="space-x-2">
                    <button
                      onClick={() => handleUpdate(event._id)}
                      className="bg-yellow-500 text-white px-2 py-1 rounded"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => handleDelete(event._id)}
                      className="bg-red-600 text-white px-2 py-1 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </AdminAccess>
  );
}
