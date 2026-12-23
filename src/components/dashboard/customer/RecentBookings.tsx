
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  getStoredBookings,
  ManagerBooking,
} from "@/data/managerBookings";

const RecentBookings = () => {
  const [bookings, setBookings] = useState<ManagerBooking[]>([]);

  useEffect(() => {
    const updateBookings = () => {
      const customerBookings = getStoredBookings()
        .filter((booking) => booking.customer === "Rahim Ahmed")
        .slice(0, 5);

      setBookings(customerBookings);
    };

    updateBookings();

    window.addEventListener("caterpro-data-updated", updateBookings);
    window.addEventListener("storage", updateBookings);

    return () => {
      window.removeEventListener("caterpro-data-updated", updateBookings);
      window.removeEventListener("storage", updateBookings);
    };
  }, []);

  const getStatus = (booking: ManagerBooking) => {
    if (booking.status === "Rejected") return "Rejected";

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
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default RecentBookings;
