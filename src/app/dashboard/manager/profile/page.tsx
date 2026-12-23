import ManagerSidebar from "@/components/dashboard/manager/ManagerSidebar";
import ManagerNavbar from "@/components/dashboard/manager/ManagerNavbar";
import ManagerProfile from "@/components/dashboard/manager/ManagerProfile";

export default function ManagerProfilePage() {
  return (
    <div className="customer-dashboard">
      <ManagerSidebar />

      <main className="customer-dashboard-main">
        <ManagerNavbar />

        <div className="customer-dashboard-content">
          <ManagerProfile />
        </div>
      </main>
    </div>
  );
}