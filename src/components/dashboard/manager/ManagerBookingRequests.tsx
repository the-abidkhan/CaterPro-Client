
"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

type ManagerBooking = {
  id: string;
  customer: string;
  event: string;
  package: string;
  date: string;
  guests: number;
  status: "Pending" | "Confirmed" | "Rejected" | "Cancelled";
};

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

const ManagerBookingRequests = () => {
  const [bookings, setBookings] = useState<ManagerBooking[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchBookings = async () => {
    try {
      const response = await fetch(
        `${API_URL}/api/bookings?page=1&limit=100&sort=newest`,
        {
          credentials: "include",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to load booking requests");
      }

      setBookings(result.data || []);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to load booking requests"
      );
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleBookingAction = async (
    bookingId: string,
    status: "Confirmed" | "Rejected"
  ) => {
    try {
      setUpdatingId(bookingId);

      const response = await fetch(
        `${API_URL}/api/bookings/${bookingId}/status`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ status }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to update booking request"
        );
      }

      setBookings((previousBookings) =>
        previousBookings.map((booking) =>
          booking.id === bookingId
            ? { ...booking, status: result.data.status }
            : booking
        )
      );

      toast.success(
        status === "Confirmed"
          ? "Booking request accepted!"
          : "Booking request rejected."
      );
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to update booking request"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  if (!isLoaded) {
    return (
      <div className="manager-bookings-loading">
        <span className="manager-loading-spinner" />
        <p>Loading booking requests...</p>
      </div>
    );
  }

  const pendingCount = bookings.filter(
    (booking) => booking.status === "Pending"
  ).length;

  return (
    <section className="manager-bookings-page">
      <div className="dashboard-section-heading">
        <div>
          <h2>Booking Requests</h2>
          <p>Review and manage customer catering requests.</p>
        </div>

        <span className="bookings-count">
          {pendingCount} Pending Requests
        </span>
      </div>

      <div className="customer-bookings-table-wrapper">
        <table className="customer-bookings-table">
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Customer</th>
              <th>Event</th>
              <th>Event Date</th>
              <th>Guests</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td>{booking.id}</td>

                <td>
                  <strong>{booking.customer}</strong>
                  <small>{booking.package}</small>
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

                <td>
                  {booking.status === "Pending" ? (
                    <div className="manager-booking-actions">
                      <button
                        type="button"
                        className="manager-accept-button"
                        disabled={updatingId === booking.id}
                        onClick={() =>
                          handleBookingAction(booking.id, "Confirmed")
                        }
                      >
                        {updatingId === booking.id ? (
                          <>
                            <span className="manager-button-spinner" />
                            Updating...
                          </>
                        ) : (
                          <>
                            <span aria-hidden="true">✓</span>
                            Accept
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        className="manager-reject-button"
                        disabled={updatingId === booking.id}
                        onClick={() =>
                          handleBookingAction(booking.id, "Rejected")
                        }
                      >
                        <span aria-hidden="true">×</span>
                        Reject
                      </button>
                    </div>
                  ) : (
                    <span className="manager-action-completed">
                      No Action
                    </span>
                  )}
                </td>
              </tr>
            ))}

            {bookings.length === 0 && (
              <tr>
                <td colSpan={7}>
                  <div className="manager-bookings-empty">
                    <span>📋</span>
                    <strong>No Booking Requests</strong>
                    <p>New customer requests will appear here.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default ManagerBookingRequests;
