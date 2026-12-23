
"use client";

const ManagerBookingRequests = () => {
  const bookings = [
    {
      id: "CP-2001",
      customer: "Rahim Ahmed",
      event: "Wedding Reception",
      package: "Luxury Wedding",
      date: "January 15, 2027",
      guests: 250,
      status: "Pending",
    },
    {
      id: "CP-2002",
      customer: "Nusrat Jahan",
      event: "Birthday Celebration",
      package: "Birthday Party",
      date: "January 22, 2027",
      guests: 80,
      status: "Confirmed",
    },
    {
      id: "CP-2003",
      customer: "Tanvir Hasan",
      event: "Corporate Meeting",
      package: "Corporate Catering",
      date: "February 05, 2027",
      guests: 120,
      status: "Pending",
    },
    {
      id: "CP-2004",
      customer: "Sadia Islam",
      event: "Family Gathering",
      package: "Private Party",
      date: "February 12, 2027",
      guests: 60,
      status: "Rejected",
    },
  ];

  return (
    <section className="manager-bookings-page">
      <div className="dashboard-section-heading">
        <div>
          <h2>Booking Requests</h2>
          <p>Review and manage customer catering requests.</p>
        </div>

        <span className="bookings-count">
          {bookings.length} Requests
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
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default ManagerBookingRequests;
