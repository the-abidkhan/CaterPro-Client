
import AdminSidebar from "@/components/dashboard/admin/AdminSidebar";
import AdminNavbar from "@/components/dashboard/admin/AdminNavbar";
import AdminTransactionList from "@/components/dashboard/admin/AdminTransactionList";

export default function AdminTransactionsPage() {
  return (
    <div className="dashboard-layout">
      <AdminSidebar />
      <main className="dashboard-main">
        <AdminNavbar />
        <div className="dashboard-content">
          <AdminTransactionList />
        </div>
      </main>
    </div>
  );
}
