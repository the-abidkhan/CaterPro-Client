
import ManagerSidebar from "@/components/dashboard/manager/ManagerSidebar";
import ManagerNavbar from "@/components/dashboard/manager/ManagerNavbar";
import ManagerStats from "@/components/dashboard/manager/ManagerStats";
import ManagerRecentBookings from "@/components/dashboard/manager/ManagerRecentBookings";

const ManagerDashboardPage = () => {
  return (
    <div className="customer-dashboard">
      <ManagerSidebar />

      <main className="customer-dashboard-main">
        <ManagerNavbar />

        <div className="customer-dashboard-content">
          <ManagerStats />
          <ManagerRecentBookings />
        </div>
      </main>
    </div>
  );
};

export default ManagerDashboardPage;
