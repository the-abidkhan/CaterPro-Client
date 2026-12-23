import ManagerSidebar from "@/components/dashboard/manager/ManagerSidebar";
import ManagerNavbar from "@/components/dashboard/manager/ManagerNavbar";
import ManagerPackages from "@/components/dashboard/manager/ManagerPackages";

export default function ManagerPackagesPage() {
  return (
    <div className="customer-dashboard">
      <ManagerSidebar />

      <main className="customer-dashboard-main">
        <ManagerNavbar />

        <div className="customer-dashboard-content">
          <ManagerPackages />
        </div>
      </main>
    </div>
  );
}