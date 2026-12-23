
"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  getStoredBookings,
  ManagerBooking,
  saveBookings,
} from "@/data/managerBookings";

const ManagerEventManagement = () => {
  const [bookings, setBookings] = useState<ManagerBooking[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setBookings(getStoredBookings());
    setIsLoaded(true);
  }, []);

  const handleStatusChange = (
    bookingId: string,
    eventStatus: NonNullable<ManagerBooking["eventStatus"]>
  ) => {
    try {
      const updatedBookings = bookings.map((booking) =>
        booking.id === bookingId
          ? { ...booking, eventStatus }
          : booking
      );

      saveBookings(updatedBookings);
      setBookings(updatedBookings);

      toast.success("Event status updated!");
    } catch {
      toast.error("Unable to update event status.");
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

        <span className="bookings-count">
          {events.length} Events
        </span>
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
                  className={`booking-status ${(event.eventStatus || "Confirmed").toLowerCase().replaceAll(" ", "-")}`}
                >
                  {event.eventStatus || "Confirmed"}
                </span>

                <label htmlFor={`event-status-${event.id}`}>
                  Update Event Status
                </label>

                <select
                  id={`event-status-${event.id}`}
                  value={event.eventStatus || "Confirmed"}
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
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ManagerEventManagement;
