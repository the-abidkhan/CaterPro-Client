
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  getStoredBookings,
  ManagerBooking,
} from "@/data/managerBookings";

const ManagerRecentBookings = () => {
  const [bookings, setBookings] = useState<ManagerBooking[]>([]);

  useEffect(() => {
    const updateBookings = () => {
      const savedBookings = getStoredBookings();

      const recentBookings = [...savedBookings]
        .reverse()
        .slice(0, 5);

      setBookings(recentBookings);
    };

    updateBookings();

window.addEventListener("caterpro-data-updated", updateBookings);
window.addEventListener("storage", updateBookings);

return () => {
  window.removeEventListener("caterpro-data-updated", updateBookings);
  window.removeEventListener("storage", updateBookings);
};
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
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default ManagerRecentBookings;
