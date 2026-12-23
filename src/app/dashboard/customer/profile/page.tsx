
import CustomerSidebar from "@/components/dashboard/customer/CustomerSidebar";
import CustomerNavbar from "@/components/dashboard/customer/CustomerNavbar";
import CustomerProfile from "@/components/dashboard/customer/CustomerProfile";

const CustomerProfilePage = () => {
  return (
    <div className="customer-dashboard">
      <CustomerSidebar />

      <main className="customer-dashboard-main">
        <CustomerNavbar />

        <div className="customer-dashboard-content">
          <CustomerProfile />
        </div>
      </main>
    </div>
  );
};

export default CustomerProfilePage;
