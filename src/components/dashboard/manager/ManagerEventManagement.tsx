
"use client";

const ManagerEventManagement = () => {
  const events = [
    {
      id: "EV-3001",
      name: "Wedding Reception",
      customer: "Rahim Ahmed",
      date: "January 15, 2027",
      status: "Confirmed",
    },
    {
      id: "EV-3002",
      name: "Birthday Celebration",
      customer: "Nusrat Jahan",
      date: "January 22, 2027",
      status: "Preparation",
    },
    {
      id: "EV-3003",
      name: "Corporate Meeting",
      customer: "Tanvir Hasan",
      date: "February 05, 2027",
      status: "In Progress",
    },
    {
      id: "EV-3004",
      name: "Family Gathering",
      customer: "Sadia Islam",
      date: "December 10, 2026",
      status: "Completed",
    },
  ];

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

      <div className="manager-events-list">
        {events.map((event) => (
          <div className="manager-event-card" key={event.id}>
            <div className="manager-event-details">
              <span>{event.id}</span>
              <h3>{event.name}</h3>
              <p>Customer: {event.customer}</p>
              <small>Event Date: {event.date}</small>
            </div>

            <div className="manager-event-status">
              <span
                className={`booking-status ${event.status.toLowerCase().replaceAll(" ", "-")}`}
              >
                {event.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ManagerEventManagement;
