import AdminSidebar from "@/components/dashboard/admin/AdminSidebar";
import AdminNavbar from "@/components/dashboard/admin/AdminNavbar";
import AdminTransactionList from "@/components/dashboard/admin/AdminTransactionList";

export default function AdminTransactionsPage() {
  return (
    <div className="customer-dashboard">
      <AdminSidebar />

      <main className="customer-dashboard-main">
        <AdminNavbar />

        <div className="customer-dashboard-content">
          <AdminTransactionList />
        </div>
      </main>
    </div>
  );
}