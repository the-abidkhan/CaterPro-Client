
import AdminSidebar from "@/components/dashboard/admin/AdminSidebar";
import AdminNavbar from "@/components/dashboard/admin/AdminNavbar";
import AdminPackageList from "@/components/dashboard/admin/AdminPackageList";

const AdminPackagesPage = () => {
  return (
    <div className="customer-dashboard">
      <AdminSidebar />

      <main className="customer-dashboard-main">
        <AdminNavbar />

        <div className="customer-dashboard-content">
          <AdminPackageList />
        </div>
      </main>
    </div>
  );
};

export default AdminPackagesPage;
