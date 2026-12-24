import AdminSidebar from "@/components/dashboard/admin/AdminSidebar";
import AdminNavbar from "@/components/dashboard/admin/AdminNavbar";
import AdminStats from "@/components/dashboard/admin/AdminStats";

const AdminDashboardPage = () => {
  return (
    <div className="customer-dashboard">
      <AdminSidebar />

      <main className="customer-dashboard-main">
        <AdminNavbar />

        <div className="customer-dashboard-content">
          <AdminStats />
        </div>
      </main>
    </div>
  );
};

export default AdminDashboardPage;