
"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface ManagerBooking {
  id: string;
  customer: string;
  event: string;
  package: string;
  date: string;
  guests: number;
  status: string;
  eventStatus?: "Confirmed" | "Preparation" | "In Progress" | "Completed";
}

interface BookingResponse {
  success: boolean;
  message: string;
  data: ManagerBooking[];
}

interface SingleBookingResponse {
  success: boolean;
  message: string;
  data: ManagerBooking;
}

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

const ManagerEventManagement = () => {
  const [bookings, setBookings] = useState<ManagerBooking[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchEvents = async () => {
    try {
      const response = await fetch(
        `${API_URL}/api/bookings?page=1&limit=100&sort=newest`,
        { credentials: "include" }
      );

      const result: BookingResponse = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load events");
      }

      setBookings(result.data || []);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to load events"
      );
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleStatusChange = async (
    bookingId: string,
    eventStatus: NonNullable<ManagerBooking["eventStatus"]>
  ) => {
    try {
      setUpdatingId(bookingId);

      const response = await fetch(
        `${API_URL}/api/bookings/${bookingId}/event-status`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ eventStatus }),
        }
      );

      const result: SingleBookingResponse = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to update event status");
      }

      setBookings((currentBookings) =>
        currentBookings.map((booking) =>
          booking.id === bookingId ? result.data : booking
        )
      );

      toast.success("Event status updated successfully!");
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to update event status"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  if (!isLoaded) {
    return <p>Loading events...</p>;
  }

  const events = bookings.filter(
    (booking) => booking.status === "Confirmed"
  );

  return (
    <section className="manager-events-page">
      <div className="dashboard-section-heading">
        <div>
          <h2>Event Management</h2>
          <p>Track and manage your confirmed catering events.</p>
        </div>

        <span className="bookings-count">{events.length} Events</span>
      </div>

      {events.length === 0 ? (
        <div className="manager-package-empty">
          <h3>No Confirmed Events</h3>
          <p>Accepted booking requests will appear here.</p>
        </div>
      ) : (
        <div className="manager-events-list">
          {events.map((event) => (
            <div className="manager-event-card" key={event.id}>
              <div className="manager-event-details">
                <span>{event.id}</span>
                <h3>{event.event}</h3>
                <p>Customer: {event.customer}</p>
                <small>Event Date: {event.date}</small>
                <small>Package: {event.package}</small>
                <small>Guests: {event.guests}</small>
              </div>

              <div className="manager-event-status">
                <span
                  className={`booking-status ${(event.eventStatus || "Confirmed")
                    .toLowerCase()
                    .replaceAll(" ", "-")}`}
                >
                  {event.eventStatus || "Confirmed"}
                </span>

                <label htmlFor={`event-status-${event.id}`}>
                  Update Event Status
                </label>

                <select
                  id={`event-status-${event.id}`}
                  value={event.eventStatus || "Confirmed"}
                  disabled={updatingId !== null}
                  onChange={(e) =>
                    handleStatusChange(
                      event.id,
                      e.target.value as NonNullable<
                        ManagerBooking["eventStatus"]
                      >
                    )
                  }
                >
                  <option value="Confirmed">Confirmed</option>
                  <option value="Preparation">Preparation</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>

                {updatingId === event.id && <small>Updating...</small>}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ManagerEventManagement;
