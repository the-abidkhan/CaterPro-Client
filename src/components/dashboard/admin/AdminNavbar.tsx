"use client";

import Link from "next/link";

const AdminNavbar = () => {
  return (
    <header className="dashboard-navbar">
      <div>
        <h2>Admin Dashboard</h2>
        <p>Manage users, packages and platform activities.</p>
      </div>

      <div className="dashboard-navbar-actions">
        <Link href="/dashboard/admin" className="dashboard-user">
          <span className="dashboard-avatar">A</span>

          <span>
            <strong>Admin</strong>
            <small>Platform Administrator</small>
          </span>
        </Link>
      </div>
    </header>
  );
};

export default AdminNavbar;