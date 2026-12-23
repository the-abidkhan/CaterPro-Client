
"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  getStoredBookings,
  ManagerBooking,
  saveBookings,
} from "@/data/managerBookings";
import { getStoredPackages } from "@/data/cateringPackages";

const CustomerBookings = () => {
  const [bookings, setBookings] = useState<ManagerBooking[]>([]);
  const [selectedBooking, setSelectedBooking] = useState<string | null>(null);

  useEffect(() => {
    const updateBookings = () => {
      const customerBookings = getStoredBookings().filter(
        (booking) => booking.customer === "Rahim Ahmed"
      );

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

  const packages = getStoredPackages();

  const getAmount = (packageName: string, guests: number) => {
    const selectedPackage = packages.find(
      (item) => item.name === packageName
    );

    const total = (selectedPackage?.price || 0) * guests;

    return `৳${total.toLocaleString()}`;
  };

  const getStatus = (booking: ManagerBooking) => {
    if (booking.status === "Rejected") return "Rejected";
    if (booking.status === "Cancelled") return "Cancelled";
    if (booking.eventStatus === "Completed") return "Completed";

    return booking.status;
  };

  const handleCancelBooking = (bookingId: string) => {
    const updatedBookings = getStoredBookings().map((booking) => {
      if (
        booking.id === bookingId &&
        booking.customer === "Rahim Ahmed" &&
        booking.status === "Pending"
      ) {
        return {
          ...booking,
          status: "Cancelled" as const,
        };
      }

      return booking;
    });

    saveBookings(updatedBookings);
    setSelectedBooking(null);
    toast.success("Booking cancelled successfully!");
  };

  return (
    <section className="customer-bookings-page">
      <div className="dashboard-section-heading">
        <div>
          <h2>My Bookings</h2>
          <p>View and manage all your catering event bookings.</p>
        </div>

        <span className="bookings-count">
          {bookings.length} Bookings
        </span>
      </div>

      <div className="customer-bookings-table-wrapper">
        <table className="customer-bookings-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Event Details</th>
              <th>Event Date</th>
              <th>Guests</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Action</th>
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
                  <td>{getAmount(booking.package, booking.guests)}</td>

                  <td>
                    <span
                      className={`booking-status ${status.toLowerCase()}`}
                    >
                      {status}
                    </span>
                  </td>

                  <td>
                    {booking.status === "Pending" ? (
                      <button
                        type="button"
                        className="booking-cancel-button"
                        onClick={() => setSelectedBooking(booking.id)}
                      >
                        Cancel
                      </button>
                    ) : (
                      <span className="booking-no-action">—</span>
                    )}
                  </td>
                </tr>
              );
            })}

            {bookings.length === 0 && (
              <tr>
                <td colSpan={7}>You have no bookings yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selectedBooking && (
        <div className="booking-cancel-confirmation">
          <div>
            <h3>Cancel this booking?</h3>
            <p>
              Are you sure you want to cancel booking {selectedBooking}?
              This action cannot be undone.
            </p>
          </div>

          <div className="booking-cancel-actions">
            <button
              type="button"
              className="booking-keep-button"
              onClick={() => setSelectedBooking(null)}
            >
              Keep Booking
            </button>

            <button
              type="button"
              className="booking-confirm-cancel-button"
              onClick={() => handleCancelBooking(selectedBooking)}
            >
              Yes, Cancel Booking
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default CustomerBookings;
