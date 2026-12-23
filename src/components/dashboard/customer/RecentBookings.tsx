
const RecentBookings = () => {
  const bookings = [
    {
      id: "CP-1001",
      event: "Wedding Reception",
      package: "Luxury Wedding",
      date: "January 15, 2027",
      guests: 250,
      status: "Confirmed",
    },
    {
      id: "CP-1002",
      event: "Birthday Celebration",
      package: "Private Party",
      date: "January 22, 2027",
      guests: 80,
      status: "Pending",
    },
    {
      id: "CP-1003",
      event: "Corporate Meeting",
      package: "Corporate Catering",
      date: "December 10, 2026",
      guests: 120,
      status: "Completed",
    },
  ];

  return (
    <section className="recent-bookings-section">
      <div className="dashboard-section-heading">
        <div>
          <h2>Recent Bookings</h2>
          <p>Check the latest updates on your events.</p>
        </div>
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
            {bookings.map((booking) => (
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

export default RecentBookings;
