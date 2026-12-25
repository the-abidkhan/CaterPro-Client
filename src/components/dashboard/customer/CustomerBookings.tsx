
"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface Booking {
  id: string;
  event: string;
  package: string;
  date: string;
  guests: number;
  amount: number;
  status: string;
  eventStatus?: string;
  paymentStatus?: string;
  customer?: string;
  createdAt?: string;
}

interface BookingResponse {
  success: boolean;
  message: string;
  data: Booking[];
}

interface SingleBookingResponse {
  success: boolean;
  message: string;
  data: Booking;
}

interface CheckoutResponse {
  success: boolean;
  message: string;
  data?: {
    sessionId: string;
    checkoutUrl: string | null;
  };
}

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

const CustomerBookings = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedBooking, setSelectedBooking] = useState<string | null>(null);
  const [detailsBooking, setDetailsBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);
  const [payingBooking, setPayingBooking] = useState<string | null>(null);

  const fetchBookings = async () => {
    try {
      const response = await fetch(
        `${API_URL}/api/customer/bookings`,
        { credentials: "include" }
      );

      const result: BookingResponse = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load bookings");
      }

      setBookings(result.data || []);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not load bookings"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const getAmount = (amount: number) => {
    return `৳${amount.toLocaleString("en-BD")}`;
  };

  const getStatus = (booking: Booking) => {
    if (booking.status === "Rejected") return "Rejected";
    if (booking.status === "Cancelled") return "Cancelled";
    if (booking.paymentStatus === "Paid") return "Paid";
    if (booking.eventStatus === "Completed") return "Completed";

    return booking.status;
  };

  const handlePayment = async (bookingId: string) => {
    setPayingBooking(bookingId);

    try {
      const response = await fetch(
        `${API_URL}/api/payment/checkout`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ bookingId }),
        }
      );

      const result: CheckoutResponse = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not start payment");
      }

      if (!result.data?.checkoutUrl) {
        throw new Error("Stripe checkout URL was not received");
      }

      window.location.href = result.data.checkoutUrl;
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Payment could not be started"
      );
      setPayingBooking(null);
    }
  };

  const handleCancelBooking = async (bookingId: string) => {
    setCancelling(true);

    try {
      const response = await fetch(
        `${API_URL}/api/customer/bookings/${bookingId}/cancel`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );

      const result: SingleBookingResponse = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not cancel booking");
      }

      setBookings((currentBookings) =>
        currentBookings.map((booking) =>
          booking.id === bookingId ? result.data : booking
        )
      );

      setSelectedBooking(null);
      toast.success(result.message || "Booking cancelled successfully!");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not cancel booking"
      );
    } finally {
      setCancelling(false);
    }
  };

  return (
    <section className="customer-bookings-page">
      <div className="dashboard-section-heading">
        <div>
          <h2>My Bookings</h2>
          <p>View and manage all your catering event bookings.</p>
        </div>

        <span className="bookings-count">{bookings.length} Bookings</span>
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
            {loading ? (
              <tr>
                <td colSpan={7}>Loading bookings...</td>
              </tr>
            ) : (
              <>
                {bookings.map((booking) => {
                  const status = getStatus(booking);
                  const canPay =
                    booking.status === "Confirmed" &&
                    booking.eventStatus === "Completed" &&
                    booking.paymentStatus !== "Paid";

                  return (
                    <tr key={booking.id}>
                      <td>{booking.id}</td>

                      <td>
                        <strong>{booking.event}</strong>
                        <small>{booking.package}</small>
                      </td>

                      <td>{booking.date}</td>
                      <td>{booking.guests}</td>
                      <td>{getAmount(booking.amount)}</td>

                      <td>
                        <span
                          className={`booking-status ${status.toLowerCase()}`}
                        >
                          {status}
                        </span>
                      </td>

                      <td>
                        <div className="manager-booking-actions">
                          <button
                            type="button"
                            className="booking-cancel-button"
                            onClick={() => setDetailsBooking(booking)}
                          >
                            Details
                          </button>

                          {canPay ? (
                            <button
                              type="button"
                              className="booking-cancel-button"
                              onClick={() => handlePayment(booking.id)}
                              disabled={payingBooking !== null}
                            >
                              {payingBooking === booking.id
                                ? "Redirecting..."
                                : "Pay Now"}
                            </button>
                          ) : booking.status === "Pending" ? (
                            <button
                              type="button"
                              className="booking-cancel-button"
                              onClick={() => setSelectedBooking(booking.id)}
                            >
                              Cancel
                            </button>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  );
                })}

                {bookings.length === 0 && (
                  <tr>
                    <td colSpan={7}>You have no bookings yet.</td>
                  </tr>
                )}
              </>
            )}
          </tbody>
        </table>
      </div>

      {detailsBooking && (
        <div className="booking-cancel-confirmation">
          <div>
            <h3>Booking Details</h3>
            <p><strong>Booking ID:</strong> {detailsBooking.id}</p>
            <p><strong>Event:</strong> {detailsBooking.event}</p>
            <p><strong>Package:</strong> {detailsBooking.package}</p>
            <p><strong>Event Date:</strong> {detailsBooking.date}</p>
            <p><strong>Guests:</strong> {detailsBooking.guests}</p>
            <p><strong>Amount:</strong> {getAmount(detailsBooking.amount)}</p>
            <p><strong>Booking Status:</strong> {detailsBooking.status}</p>
            <p>
              <strong>Event Progress:</strong>{" "}
              {detailsBooking.eventStatus || "Not started"}
            </p>
            <p>
              <strong>Payment Status:</strong>{" "}
              {detailsBooking.paymentStatus || "Unpaid"}
            </p>
          </div>

          <div className="booking-cancel-actions">
            <button
              type="button"
              className="booking-keep-button"
              onClick={() => setDetailsBooking(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}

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
              disabled={cancelling}
            >
              Keep Booking
            </button>

            <button
              type="button"
              className="booking-confirm-cancel-button"
              onClick={() => handleCancelBooking(selectedBooking)}
              disabled={cancelling}
            >
              {cancelling ? "Cancelling..." : "Yes, Cancel Booking"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default CustomerBookings;
