
import AdminSidebar from "@/components/dashboard/admin/AdminSidebar";
import AdminNavbar from "@/components/dashboard/admin/AdminNavbar";
import AdminCategoryList from "@/components/dashboard/admin/AdminCategoryList";

const AdminCategoriesPage = () => {
  return (
    <div className="customer-dashboard">
      <AdminSidebar />

      <main className="customer-dashboard-main">
        <AdminNavbar />

        <div className="customer-dashboard-content">
          <AdminCategoryList />
        </div>
      </main>
    </div>
  );
};

export default AdminCategoriesPage;
