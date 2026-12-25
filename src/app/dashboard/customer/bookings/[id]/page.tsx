
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import toast from "react-hot-toast";
import CustomerSidebar from "@/components/dashboard/customer/CustomerSidebar";
import CustomerNavbar from "@/components/dashboard/customer/CustomerNavbar";

interface Booking {
  id: string;
  customer: string;
  event: string;
  package: string;
  date: string;
  location: string;
  guests: number;
  specialRequirements?: string;
  amount: number;
  status: string;
  eventStatus?: string;
  paymentStatus?: string;
  createdAt?: string;
}

interface BookingResponse {
  success: boolean;
  message: string;
  data: Booking;
}

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

const CustomerBookingDetailsPage = () => {
  const params = useParams();
  const router = useRouter();

  const bookingId = params.id as string;

  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    const fetchBookingDetails = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/customer/bookings/${bookingId}`,
          { credentials: "include" }
        );

        const result: BookingResponse = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Could not load booking details");
        }

        setBooking(result.data);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Could not load booking details"
        );
      } finally {
        setLoading(false);
      }
    };

    if (bookingId) {
      fetchBookingDetails();
    }
  }, [bookingId]);

  const handleCancel = async () => {
    if (!booking) return;

    setCancelling(true);

    try {
      const response = await fetch(
        `${API_URL}/api/customer/bookings/${booking.id}/cancel`,
        {
          method: "PATCH",
          credentials: "include",
        }
      );

      const result: BookingResponse = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not cancel booking");
      }

      setBooking(result.data);
      toast.success("Booking cancelled successfully!");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not cancel booking"
      );
    } finally {
      setCancelling(false);
    }
  };

  const getAmount = (amount: number) => {
    return `৳${amount.toLocaleString("en-BD")}`;
  };

  return (
    <div className="customer-dashboard">
      <CustomerSidebar />

      <main className="customer-dashboard-main">
        <CustomerNavbar />

        <div className="customer-dashboard-content">
          <section className="customer-bookings-page">
            <div className="dashboard-section-heading">
              <div>
                <h2>Booking Details</h2>
                <p>View your catering booking information and progress.</p>
              </div>

              <Link
                href="/dashboard/customer/bookings"
                className="booking-cancel-button"
              >
                Back to Bookings
              </Link>
            </div>

            {loading ? (
              <p>Loading booking details...</p>
            ) : !booking ? (
              <div className="booking-cancel-confirmation">
                <h3>Booking not found</h3>
                <p>This booking may not exist or may not belong to your account.</p>
                <button
                  type="button"
                  className="booking-keep-button"
                  onClick={() => router.push("/dashboard/customer/bookings")}
                >
                  Return to Bookings
                </button>
              </div>
            ) : (
              <>
                <div className="customer-bookings-table-wrapper">
                  <table className="customer-bookings-table">
                    <tbody>
                      <tr>
                        <th>Booking ID</th>
                        <td>{booking.id}</td>
                      </tr>
                      <tr>
                        <th>Customer</th>
                        <td>{booking.customer}</td>
                      </tr>
                      <tr>
                        <th>Event Name</th>
                        <td>{booking.event}</td>
                      </tr>
                      <tr>
                        <th>Catering Package</th>
                        <td>{booking.package}</td>
                      </tr>
                      <tr>
                        <th>Event Date</th>
                        <td>{booking.date}</td>
                      </tr>
                      <tr>
                        <th>Event Location</th>
                        <td>{booking.location || "Not provided"}</td>
                      </tr>
                      <tr>
                        <th>Expected Guests</th>
                        <td>{booking.guests}</td>
                      </tr>
                      <tr>
                        <th>Special Requirements</th>
                        <td>
                          {booking.specialRequirements || "None"}
                        </td>
                      </tr>
                      <tr>
                        <th>Total Amount</th>
                        <td>{getAmount(booking.amount)}</td>
                      </tr>
                      <tr>
                        <th>Booking Status</th>
                        <td>
                          <span
                            className={`booking-status ${booking.status.toLowerCase()}`}
                          >
                            {booking.status}
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <th>Event Progress</th>
                        <td>{booking.eventStatus || "Not started"}</td>
                      </tr>
                      <tr>
                        <th>Payment Status</th>
                        <td>{booking.paymentStatus || "Unpaid"}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {booking.status === "Pending" && (
                  <div className="booking-cancel-confirmation">
                    <div>
                      <h3>Cancel Booking</h3>
                      <p>
                        You can cancel this booking while it is still pending.
                      </p>
                    </div>

                    <button
                      type="button"
                      className="booking-confirm-cancel-button"
                      onClick={handleCancel}
                      disabled={cancelling}
                    >
                      {cancelling ? "Cancelling..." : "Cancel Booking"}
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default CustomerBookingDetailsPage;
