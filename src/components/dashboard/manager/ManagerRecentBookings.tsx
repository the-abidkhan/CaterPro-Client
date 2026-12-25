
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";

interface ManagerBooking {
  id: string;
  customer: string;
  event: string;
  package: string;
  date: string;
  guests: number;
  status: string;
}

interface BookingResponse {
  success: boolean;
  message: string;
  data: ManagerBooking[];
}

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

const ManagerRecentBookings = () => {
  const [bookings, setBookings] = useState<ManagerBooking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecentBookings = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/bookings?page=1&limit=5&sort=newest`,
          { credentials: "include" }
        );

        const result: BookingResponse = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to load recent bookings");
        }

        setBookings(result.data || []);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Unable to load recent bookings"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRecentBookings();
  }, []);

  return (
    <section className="recent-bookings-section">
      <div className="dashboard-section-heading">
        <div>
          <h2>Recent Booking Requests</h2>
          <p>Latest booking activities from your customers.</p>
        </div>

        <Link
          href="/dashboard/manager/bookings"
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
              <th>Customer</th>
              <th>Event</th>
              <th>Event Date</th>
              <th>Guests</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={6}>Loading recent bookings...</td>
              </tr>
            ) : (
              <>
                {bookings.map((booking) => (
                  <tr key={booking.id}>
                    <td>{booking.id}</td>

                    <td>
                      <strong>{booking.customer}</strong>
                    </td>

                    <td>{booking.event}</td>
                    <td>{booking.date}</td>
                    <td>{booking.guests}</td>

                    <td>
                      <span
                        className={`booking-status ${booking.status.toLowerCase()}`}
                      >
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {bookings.length === 0 && (
                  <tr>
                    <td colSpan={6}>No booking requests found.</td>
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

export default ManagerRecentBookings;
