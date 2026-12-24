
import AdminSidebar from "@/components/dashboard/admin/AdminSidebar";
import AdminNavbar from "@/components/dashboard/admin/AdminNavbar";
import AdminUserList from "@/components/dashboard/admin/AdminUserList";

const AdminManagersPage = () => {
  return (
    <div className="customer-dashboard">
      <AdminSidebar />

      <main className="customer-dashboard-main">
        <AdminNavbar />

        <div className="customer-dashboard-content">
          <AdminUserList role="manager" />
        </div>
      </main>
    </div>
  );
};

export default AdminManagersPage;
