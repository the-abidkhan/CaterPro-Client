import AdminSidebar from "@/components/dashboard/admin/AdminSidebar";
import AdminNavbar from "@/components/dashboard/admin/AdminNavbar";
import AdminBookingList from "@/components/dashboard/admin/AdminBookingList";

export default function AdminBookingsPage() {
  return (
    <div className="customer-dashboard">
      <AdminSidebar />

      <main className="customer-dashboard-main">
        <AdminNavbar />

        <div className="customer-dashboard-content">
          <AdminBookingList />
        </div>
      </main>
    </div>
  );
}