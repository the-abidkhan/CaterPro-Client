
import AdminSidebar from "@/components/dashboard/admin/AdminSidebar";
import AdminNavbar from "@/components/dashboard/admin/AdminNavbar";
import AdminBookingList from "@/components/dashboard/admin/AdminBookingList";

export default function AdminBookingsPage() {
  return (
    <div className="dashboard-layout">
      <AdminSidebar />
      <main className="dashboard-main">
        <AdminNavbar />
        <div className="dashboard-content">
          <AdminBookingList />
        </div>
      </main>
    </div>
  );
}
