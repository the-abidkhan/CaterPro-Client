import ManagerSidebar from "@/components/dashboard/manager/ManagerSidebar";
import ManagerNavbar from "@/components/dashboard/manager/ManagerNavbar";
import ManagerBookingRequests from "@/components/dashboard/manager/ManagerBookingRequests";

export default function ManagerBookingsPage() {
  return (
    <div className="customer-dashboard">
      <ManagerSidebar />

      <main className="customer-dashboard-main">
        <ManagerNavbar />

        <div className="customer-dashboard-content">
          <ManagerBookingRequests />
        </div>
      </main>
    </div>
  );
}