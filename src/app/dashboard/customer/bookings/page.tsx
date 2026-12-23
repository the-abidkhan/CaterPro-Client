
import CustomerSidebar from "@/components/dashboard/customer/CustomerSidebar";
import CustomerNavbar from "@/components/dashboard/customer/CustomerNavbar";
import CustomerBookings from "@/components/dashboard/customer/CustomerBookings";

const CustomerBookingsPage = () => {
  return (
    <div className="customer-dashboard">
      <CustomerSidebar />

      <main className="customer-dashboard-main">
        <CustomerNavbar />

        <div className="customer-dashboard-content">
          <CustomerBookings />
        </div>
      </main>
    </div>
  );
};

export default CustomerBookingsPage;
