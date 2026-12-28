
"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

type Payment = {
  id: string;
  bookingId: string;
  customer: string;
  event: string;
  date: string;
  amount: number;
  method: string;
  status: "Paid" | "Pending" | "Failed" | "Refunded";
  createdAt: string;
};

type Pagination = {
  currentPage: number;
  totalPages: number;
  totalPayments: number;
};

type Summary = {
  totalPayments: number;
  totalPaidAmount: number;
  pendingPayments: number;
};

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

export default function AdminTransactionList() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);

  const [pagination, setPagination] = useState<Pagination>({
    currentPage: 1,
    totalPages: 1,
    totalPayments: 0,
  });

  const [summary, setSummary] = useState<Summary>({
    totalPayments: 0,
    totalPaidAmount: 0,
    pendingPayments: 0,
  });

  const fetchPayments = async (page = 1) => {
    try {
      setLoading(true);

      const params = new URLSearchParams({
        page: String(page),
        limit: "10",
        search,
        status,
      });

      const response = await fetch(
        `${API_URL}/api/admin/payments?${params}`,
        {
          credentials: "include",
          cache: "no-store",
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load transactions");
      }

      setPayments(Array.isArray(result.data) ? result.data : []);

      setSummary({
        totalPayments: Number(result.summary?.totalPayments || 0),
        totalPaidAmount: Number(result.summary?.totalPaidAmount || 0),
        pendingPayments: Number(result.summary?.pendingPayments || 0),
      });

      setPagination({
        currentPage: Number(result.pagination?.currentPage || 1),
        totalPages: Number(result.pagination?.totalPages || 1),
        totalPayments: Number(result.pagination?.totalPayments || 0),
      });
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments(1);
  }, [search, status]);

  const formatMoney = (amount: number) =>
    `৳${Number(amount || 0).toLocaleString("en-BD")}`;

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Transactions</h2>
        <p className="mt-1 text-sm text-gray-500">
          Monitor customer payments and transaction history.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Total Transactions</p>
          <h3 className="mt-2 text-2xl font-bold text-gray-900">
            {summary.totalPayments}
          </h3>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Total Paid Amount</p>
          <h3 className="mt-2 text-2xl font-bold text-green-700">
            {formatMoney(summary.totalPaidAmount)}
          </h3>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <p className="text-sm text-gray-500">Pending Transactions</p>
          <h3 className="mt-2 text-2xl font-bold text-amber-600">
            {summary.pendingPayments}
          </h3>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search transaction, booking or customer..."
          className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-green-700"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm"
        >
          <option value="">All Statuses</option>
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
          <option value="Failed">Failed</option>
          <option value="Refunded">Refunded</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="p-4">Transaction ID</th>
              <th className="p-4">Booking ID</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Event</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Method</th>
              <th className="p-4">Status</th>
              <th className="p-4">Date</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr>
                <td colSpan={8} className="p-8 text-center text-gray-500">
                  Loading transactions...
                </td>
              </tr>
            ) : payments.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-8 text-center text-gray-500">
                  No transactions found.
                </td>
              </tr>
            ) : (
              payments.map((payment) => (
                <tr key={payment.id} className="text-gray-700">
                  <td className="p-4 font-medium">{payment.id}</td>
                  <td className="p-4">{payment.bookingId}</td>
                  <td className="p-4">{payment.customer}</td>
                  <td className="p-4">{payment.event}</td>
                  <td className="p-4 font-semibold">
                    {formatMoney(payment.amount)}
                  </td>
                  <td className="p-4">{payment.method}</td>
                  <td className="p-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        payment.status === "Paid"
                          ? "bg-green-100 text-green-700"
                          : payment.status === "Pending"
                            ? "bg-amber-100 text-amber-700"
                            : payment.status === "Refunded"
                              ? "bg-gray-100 text-gray-700"
                              : "bg-red-100 text-red-700"
                      }`}
                    >
                      {payment.status}
                    </span>
                  </td>
                  <td className="p-4">
                    {payment.createdAt
                      ? new Date(payment.createdAt).toLocaleDateString()
                      : "—"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Total: {pagination.totalPayments}
        </p>

        <div className="flex gap-2">
          <button
            disabled={pagination.currentPage <= 1 || loading}
            onClick={() => fetchPayments(pagination.currentPage - 1)}
            className="rounded-lg border px-4 py-2 text-sm disabled:opacity-40"
          >
            Previous
          </button>
          <span className="px-2 py-2 text-sm">
            {pagination.currentPage} / {pagination.totalPages || 1}
          </span>
          <button
            disabled={
              pagination.currentPage >= pagination.totalPages || loading
            }
            onClick={() => fetchPayments(pagination.currentPage + 1)}
            className="rounded-lg border px-4 py-2 text-sm disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
