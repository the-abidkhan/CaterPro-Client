
import CustomerSidebar from "@/components/dashboard/customer/CustomerSidebar";
import CustomerNavbar from "@/components/dashboard/customer/CustomerNavbar";
import PaymentHistory from "@/components/dashboard/customer/PaymentHistory";

const CustomerPaymentsPage = () => {
  return (
    <div className="customer-dashboard">
      <CustomerSidebar />

      <main className="customer-dashboard-main">
        <CustomerNavbar />

        <div className="customer-dashboard-content">
          <PaymentHistory />
        </div>
      </main>
    </div>
  );
};

export default CustomerPaymentsPage;
