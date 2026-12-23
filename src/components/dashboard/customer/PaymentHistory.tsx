
const PaymentHistory = () => {
  const payments = [
    {
      id: "PAY-2001",
      bookingId: "CP-1001",
      event: "Wedding Reception",
      date: "December 18, 2026",
      amount: "৳125,000",
      method: "Card",
      status: "Paid",
    },
    {
      id: "PAY-2002",
      bookingId: "CP-1002",
      event: "Birthday Celebration",
      date: "December 20, 2026",
      amount: "৳40,000",
      method: "Mobile Banking",
      status: "Pending",
    },
    {
      id: "PAY-2003",
      bookingId: "CP-1003",
      event: "Corporate Meeting",
      date: "December 10, 2026",
      amount: "৳60,000",
      method: "Card",
      status: "Paid",
    },
  ];

  return (
    <section className="payment-history-page">
      <div className="dashboard-section-heading">
        <div>
          <h2>Payment History</h2>
          <p>Track your catering event payments and transactions.</p>
        </div>

        <span className="bookings-count">
          {payments.length} Transactions
        </span>
      </div>

      <div className="payment-summary">
        <div className="payment-summary-card">
          <p>Total Paid</p>
          <h3>৳185,000</h3>
        </div>

        <div className="payment-summary-card">
          <p>Pending Amount</p>
          <h3>৳40,000</h3>
        </div>

        <div className="payment-summary-card">
          <p>Total Transactions</p>
          <h3>{payments.length}</h3>
        </div>
      </div>

      <div className="customer-bookings-table-wrapper">
        <table className="customer-bookings-table">
          <thead>
            <tr>
              <th>Transaction ID</th>
              <th>Booking</th>
              <th>Payment Date</th>
              <th>Method</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {payments.map((payment) => (
              <tr key={payment.id}>
                <td>{payment.id}</td>

                <td>
                  <strong>{payment.event}</strong>
                  <small>{payment.bookingId}</small>
                </td>

                <td>{payment.date}</td>
                <td>{payment.method}</td>
                <td>{payment.amount}</td>

                <td>
                  <span
                    className={`booking-status ${payment.status.toLowerCase()}`}
                  >
                    {payment.status}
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

export default PaymentHistory;
