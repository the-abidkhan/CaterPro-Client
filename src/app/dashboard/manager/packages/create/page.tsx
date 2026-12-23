import ManagerSidebar from "@/components/dashboard/manager/ManagerSidebar";
import ManagerNavbar from "@/components/dashboard/manager/ManagerNavbar";
import CreatePackageForm from "@/components/dashboard/manager/CreatePackageForm";

export default function CreatePackagePage() {
  return (
    <div className="customer-dashboard">
      <ManagerSidebar />

      <main className="customer-dashboard-main">
        <ManagerNavbar />

        <div className="customer-dashboard-content">
          <CreatePackageForm />
        </div>
      </main>
    </div>
  );
}