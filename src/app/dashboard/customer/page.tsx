
import CustomerSidebar from "@/components/dashboard/customer/CustomerSidebar";
import CustomerNavbar from "@/components/dashboard/customer/CustomerNavbar";
import CustomerStats from "@/components/dashboard/customer/CustomerStats";
import RecentBookings from "@/components/dashboard/customer/RecentBookings";

const CustomerDashboardPage = () => {
  return (
    <div className="customer-dashboard">
      <CustomerSidebar />

      <main className="customer-dashboard-main">
        <CustomerNavbar />

        <div className="customer-dashboard-content">
          <CustomerStats />
          <RecentBookings />
        </div>
      </main>
    </div>
  );
};

export default CustomerDashboardPage;
