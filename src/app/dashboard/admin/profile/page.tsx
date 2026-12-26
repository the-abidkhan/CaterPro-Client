
import AdminSidebar from "@/components/dashboard/admin/AdminSidebar";
import AdminNavbar from "@/components/dashboard/admin/AdminNavbar";
import AdminProfile from "@/components/dashboard/admin/AdminProfile";

const AdminProfilePage = () => {
  return (
    <div className="customer-dashboard">
      <AdminSidebar />

      <main className="customer-dashboard-main">
        <AdminNavbar />

        <div className="customer-dashboard-content">
          <AdminProfile />
        </div>
      </main>
    </div>
  );
};

export default AdminProfilePage;
