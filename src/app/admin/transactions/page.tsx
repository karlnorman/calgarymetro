"use client";

import { useEffect, useState } from "react";
import AdminAccess from "@/components/AdminAccess";

interface Transaction {
  _id: string;
  name: string;
  email: string;
  amount: number;
  message?: string;
  createdAt: string;
}

export default function AdminTransactionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  // ✅ Fetch transactions
  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/admin/transactions?page=${page}`);
        if (!res.ok) throw new Error("Not authorized or failed to fetch");
        const data = await res.json();
        setTransactions(data.transactions); // ✅ Safe shape
      } catch (err: any) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [page]);

  // ✅ CSV Export Logic
  const downloadCSV = () => {
    if (!Array.isArray(transactions)) return;

    const csvContent = [
      ["Name", "Email", "Amount", "Message", "Date"],
      ...transactions.map((tx) => [
        tx.name,
        tx.email,
        tx.amount,
        tx.message || "",
        new Date(tx.createdAt).toLocaleString(),
      ]),
    ]
      .map((row) => row.map(String).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "transactions.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminAccess>
      <div className="p-6 space-y-6">
        <h1 className="text-3xl font-bold mb-4">💸 Admin Transactions</h1>

        {loading && <p className="text-gray-600">Loading transactions...</p>}
        {error && <p className="text-red-500">❌ {error}</p>}

        {!loading && !error && (
          <>
            {/* ✅ CSV Export Button */}
            <button
              onClick={downloadCSV}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition mb-4"
            >
              Export as CSV
            </button>

            {/* ✅ Pagination Controls */}
            <div className="flex justify-center items-center gap-4 mt-6">
              <button
                onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                disabled={page === 1}
                className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
              >
                Prev
              </button>
              <span className="font-medium">Page {page}</span>
              <button
                onClick={() => setPage((prev) => prev + 1)}
                className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
              >
                Next
              </button>
            </div>
            {/* ✅ Transactions Table */}
            <div className="overflow-x-auto">
              <table className="w-full table-auto border border-gray-300 text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-4 py-2 border">Name</th>
                    <th className="px-4 py-2 border">Email</th>
                    <th className="px-4 py-2 border">Amount</th>
                    <th className="px-4 py-2 border">Message</th>
                    <th className="px-4 py-2 border">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.isArray(transactions) &&
                    transactions.map((tx) => (
                      <tr key={tx._id}>
                        <td className="border px-4 py-2">{tx.name}</td>
                        <td className="border px-4 py-2">{tx.email}</td>
                        <td className="border px-4 py-2">
                          ${tx.amount.toFixed(2)}
                        </td>
                        <td className="border px-4 py-2">
                          {tx.message || "—"}
                        </td>
                        <td className="border px-4 py-2">
                          {new Date(tx.createdAt).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </AdminAccess>
  );
}
