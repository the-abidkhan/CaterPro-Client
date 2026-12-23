
const ManagerRecentBookings = () => {
  const bookings = [
    {
      id: "CP-2001",
      customer: "Rahim Ahmed",
      event: "Wedding Reception",
      date: "January 15, 2027",
      guests: 250,
      status: "Pending",
    },
    {
      id: "CP-2002",
      customer: "Nusrat Jahan",
      event: "Birthday Celebration",
      date: "January 22, 2027",
      guests: 80,
      status: "Confirmed",
    },
    {
      id: "CP-2003",
      customer: "Tanvir Hasan",
      event: "Corporate Meeting",
      date: "February 05, 2027",
      guests: 120,
      status: "Completed",
    },
  ];

  return (
    <section className="recent-bookings-section">
      <div className="dashboard-section-heading">
        <div>
          <h2>Recent Booking Requests</h2>
          <p>Latest booking activities from your customers.</p>
        </div>
      </div>

      <div className="recent-bookings-table-wrapper">
        <table className="recent-bookings-table">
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
                <td><strong>{booking.customer}</strong></td>
                <td>{booking.event}</td>
                <td>{booking.date}</td>
                <td>{booking.guests}</td>
                <td>
                  <span className={`booking-status ${booking.status.toLowerCase()}`}>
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

export default ManagerRecentBookings;
