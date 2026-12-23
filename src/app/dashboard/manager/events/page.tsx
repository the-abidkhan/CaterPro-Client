import ManagerSidebar from "@/components/dashboard/manager/ManagerSidebar";
import ManagerNavbar from "@/components/dashboard/manager/ManagerNavbar";
import ManagerEventManagement from "@/components/dashboard/manager/ManagerEventManagement";

export default function ManagerEventsPage() {
  return (
    <div className="customer-dashboard">
      <ManagerSidebar />

      <main className="customer-dashboard-main">
        <ManagerNavbar />

        <div className="customer-dashboard-content">
          <ManagerEventManagement />
        </div>
      </main>
    </div>
  );
}