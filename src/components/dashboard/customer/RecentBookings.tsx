
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";

interface Booking {
  id: string;
  event: string;
  package: string;
  date: string;
  guests: number;
  status: string;
  eventStatus?: string;
}

interface BookingResponse {
  success: boolean;
  message: string;
  data: Booking[];
}

const RecentBookings = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/api/customer/bookings`,
          { credentials: "include" }
        );

        const result: BookingResponse = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to load recent bookings");
        }

        setBookings(result.data.slice(0, 5));
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Could not load bookings"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const getStatus = (booking: Booking) => {
    if (booking.status === "Rejected") return "Rejected";
    if (booking.status === "Cancelled") return "Cancelled";
    if (booking.eventStatus === "Completed") return "Completed";

    return booking.status;
  };

  return (
    <section className="recent-bookings-section">
      <div className="dashboard-section-heading">
        <div>
          <h2>Recent Bookings</h2>
          <p>Check the latest updates on your events.</p>
        </div>

        <Link
          href="/dashboard/customer/bookings"
          className="manager-view-all-link"
        >
          View All
        </Link>
      </div>

      <div className="recent-bookings-table-wrapper">
        <table className="recent-bookings-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Event</th>
              <th>Event Date</th>
              <th>Guests</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={5}>Loading bookings...</td>
              </tr>
            ) : (
              <>
                {bookings.map((booking) => {
                  const status = getStatus(booking);

                  return (
                    <tr key={booking.id}>
                      <td>{booking.id}</td>

                      <td>
                        <strong>{booking.event}</strong>
                        <small>{booking.package}</small>
                      </td>

                      <td>{booking.date}</td>
                      <td>{booking.guests}</td>

                      <td>
                        <span
                          className={`booking-status ${status.toLowerCase()}`}
                        >
                          {status}
                        </span>
                      </td>
                    </tr>
                  );
                })}

                {bookings.length === 0 && (
                  <tr>
                    <td colSpan={5}>No recent bookings found.</td>
                  </tr>
                )}
              </>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default RecentBookings;
