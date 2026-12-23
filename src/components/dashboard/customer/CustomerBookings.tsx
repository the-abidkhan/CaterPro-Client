
const CustomerBookings = () => {
  const bookings = [
    {
      id: "CP-1001",
      event: "Wedding Reception",
      package: "Luxury Wedding",
      date: "January 15, 2027",
      guests: 250,
      amount: "৳125,000",
      status: "Confirmed",
    },
    {
      id: "CP-1002",
      event: "Birthday Celebration",
      package: "Private Party",
      date: "January 22, 2027",
      guests: 80,
      amount: "৳40,000",
      status: "Pending",
    },
    {
      id: "CP-1003",
      event: "Corporate Meeting",
      package: "Corporate Catering",
      date: "December 10, 2026",
      guests: 120,
      amount: "৳60,000",
      status: "Completed",
    },
    {
      id: "CP-1004",
      event: "Family Gathering",
      package: "Social Event",
      date: "February 05, 2027",
      guests: 60,
      amount: "৳30,000",
      status: "Cancelled",
    },
  ];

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
                <td>{booking.amount}</td>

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

export default CustomerBookings;
