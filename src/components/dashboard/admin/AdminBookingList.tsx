
"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

type Booking = {
  id: string;
  customer: string;
  event: string;
  package: string;
  date: string;
  guests: number;
  amount: number;
  status: "Pending" | "Confirmed" | "Rejected" | "Cancelled";
  eventStatus?: "Confirmed" | "Preparation" | "In Progress" | "Completed";
  paymentStatus?: "Unpaid" | "Processing" | "Paid";
};

type Pagination = {
  currentPage: number;
  totalPages: number;
  totalBookings: number;
};

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

export default function AdminBookingList() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [pagination, setPagination] = useState<Pagination>({
    currentPage: 1,
    totalPages: 1,
    totalBookings: 0,
  });
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [updatingBookingId, setUpdatingBookingId] = useState("");

  const fetchBookings = async (page = 1) => {
    try {
      setLoading(true);

      const params = new URLSearchParams({
        page: String(page),
        limit: "10",
        search,
        status,
        sort: "newest",
      });

      const response = await fetch(
        `${API_URL}/api/admin/bookings?${params}`,
        {
          credentials: "include",
          cache: "no-store",
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load bookings");
      }

      setBookings(Array.isArray(result.data) ? result.data : []);

      setPagination({
        currentPage: Number(result.pagination?.currentPage || 1),
        totalPages: Number(result.pagination?.totalPages || 1),
        totalBookings: Number(result.pagination?.totalBookings || 0),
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
    fetchBookings(1);
  }, [search, status]);

  const updateBooking = async (
    bookingId: string,
    endpoint: "status" | "event-status",
    value: string
  ) => {
    if (updatingBookingId) {
      return;
    }

    setUpdatingBookingId(bookingId);

    try {
      const response = await fetch(
        `${API_URL}/api/admin/bookings/${bookingId}/${endpoint}`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            endpoint === "status" ? { status: value } : { eventStatus: value }
          ),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Update failed");
      }

      toast.success("Booking updated successfully");
      await fetchBookings(pagination.currentPage);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setUpdatingBookingId("");
    }
  };

  const formatMoney = (amount: number) =>
    `৳${Number(amount || 0).toLocaleString("en-BD")}`;

  const getPaymentStatusStyle = (paymentStatus?: string) => {
    if (paymentStatus === "Paid") {
      return "bg-green-100 text-green-700";
    }

    if (paymentStatus === "Processing") {
      return "bg-blue-100 text-blue-700";
    }

    return "bg-amber-100 text-amber-700";
  };

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">All Bookings</h2>
        <p className="mt-1 text-sm text-gray-500">
          Manage customer bookings and event progress.
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search customer, event or package..."
          className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-green-700"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm"
        >
          <option value="">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Rejected">Rejected</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
        <table className="w-full min-w-[1050px] text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="p-4">Booking</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Event Date</th>
              <th className="p-4">Guests</th>
              <th className="p-4">Amount</th>
              <th className="p-4">Booking Status</th>
              <th className="p-4">Event Progress</th>
              <th className="p-4">Payment</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {loading ? (
              <tr>
                <td colSpan={8} className="p-8 text-center text-gray-500">
                  Loading bookings...
                </td>
              </tr>
            ) : bookings.length === 0 ? (
              <tr>
                <td colSpan={8} className="p-8 text-center text-gray-500">
                  No bookings found.
                </td>
              </tr>
            ) : (
              bookings.map((booking) => (
                <tr key={booking.id} className="text-gray-700">
                  <td className="p-4">
                    <p className="font-semibold text-gray-900">{booking.id}</p>
                    <p className="text-xs text-gray-500">{booking.package}</p>
                    <p className="text-xs text-gray-500">{booking.event}</p>
                  </td>

                  <td className="p-4">{booking.customer}</td>
                  <td className="p-4">{booking.date}</td>
                  <td className="p-4">{booking.guests}</td>
                  <td className="p-4 font-medium">
                    {formatMoney(booking.amount)}
                  </td>

                  <td className="p-4">
                    {booking.status === "Pending" ? (
                      <div className="flex gap-2">
                        <button
                          type="button"
                          disabled={updatingBookingId === booking.id}
                          onClick={() =>
                            updateBooking(booking.id, "status", "Confirmed")
                          }
                          className="rounded-md bg-green-700 px-3 py-2 text-xs text-white disabled:opacity-50"
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          disabled={updatingBookingId === booking.id}
                          onClick={() =>
                            updateBooking(booking.id, "status", "Rejected")
                          }
                          className="rounded-md bg-red-600 px-3 py-2 text-xs text-white disabled:opacity-50"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span>{booking.status}</span>
                    )}
                  </td>

                  <td className="p-4">
                    {booking.status === "Confirmed" ? (
                      <select
                        value={booking.eventStatus || "Confirmed"}
                        disabled={updatingBookingId === booking.id}
                        onChange={(e) =>
                          updateBooking(
                            booking.id,
                            "event-status",
                            e.target.value
                          )
                        }
                        className="rounded-md border border-gray-200 p-2 text-xs disabled:opacity-50"
                      >
                        <option value={booking.eventStatus || "Confirmed"}>
                          {booking.eventStatus || "Confirmed"}
                        </option>

                        {booking.eventStatus === "Confirmed" && (
                          <option value="Preparation">Preparation</option>
                        )}

                        {booking.eventStatus === "Preparation" && (
                          <option value="In Progress">In Progress</option>
                        )}

                        {booking.eventStatus === "In Progress" && (
                          <option value="Completed">Completed</option>
                        )}
                      </select>
                    ) : (
                      <span className="text-gray-400">—</span>
                    )}
                  </td>

                  <td className="p-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${getPaymentStatusStyle(
                        booking.paymentStatus
                      )}`}
                    >
                      {booking.paymentStatus || "Unpaid"}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">
          Total bookings: {pagination.totalBookings}
        </p>

        <div className="flex gap-2">
          <button
            disabled={pagination.currentPage <= 1 || loading}
            onClick={() => fetchBookings(pagination.currentPage - 1)}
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
            onClick={() => fetchBookings(pagination.currentPage + 1)}
            className="rounded-lg border px-4 py-2 text-sm disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
