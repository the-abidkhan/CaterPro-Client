
"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface CustomerPayment {
  id: string;
  bookingId: string;
  event: string;
  date: string;
  amount: number;
  method: string;
  status: "Paid" | "Pending" | "Failed" | "Refunded";
}

interface PaymentResponse {
  success: boolean;
  message: string;
  data: CustomerPayment[];
}

const PaymentHistory = () => {
  const [payments, setPayments] = useState<CustomerPayment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_SERVER_URL}/api/payments`,
          {
            credentials: "include",
          }
        );

        const result: PaymentResponse = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Failed to load payment history");
        }

        setPayments(result.data);
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "Could not load payment history"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPayments();
  }, []);

  const totalPaid = payments
    .filter((payment) => payment.status === "Paid")
    .reduce((total, payment) => total + payment.amount, 0);

  const pendingAmount = payments
    .filter((payment) => payment.status === "Pending")
    .reduce((total, payment) => total + payment.amount, 0);

  const formatAmount = (amount: number) => {
    return `৳${amount.toLocaleString("en-BD")}`;
  };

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
          <h3>{formatAmount(totalPaid)}</h3>
        </div>

        <div className="payment-summary-card">
          <p>Pending Amount</p>
          <h3>{formatAmount(pendingAmount)}</h3>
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
            {loading ? (
              <tr>
                <td colSpan={6}>Loading payment history...</td>
              </tr>
            ) : (
              <>
                {payments.map((payment) => (
                  <tr key={payment.id}>
                    <td>{payment.id}</td>

                    <td>
                      <strong>{payment.event}</strong>
                      <small>{payment.bookingId}</small>
                    </td>

                    <td>{payment.date}</td>
                    <td>{payment.method}</td>
                    <td>{formatAmount(payment.amount)}</td>

                    <td>
                      <span
                        className={`booking-status ${payment.status.toLowerCase()}`}
                      >
                        {payment.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {payments.length === 0 && (
                  <tr>
                    <td colSpan={6}>No payment transactions found.</td>
                  </tr>
                )}
              </>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default PaymentHistory;
