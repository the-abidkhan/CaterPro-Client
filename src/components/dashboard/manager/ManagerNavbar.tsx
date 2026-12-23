
"use client";

import Link from "next/link";

const ManagerNavbar = () => {
  return (
    <header className="dashboard-navbar">
      <div>
        <h2>Manager Dashboard</h2>
        <p>Manage your packages and catering events.</p>
      </div>

      <div className="dashboard-navbar-actions">
        <Link href="/dashboard/manager/profile" className="dashboard-user">
          <span className="dashboard-avatar">M</span>

          <span>
            <strong>Manager</strong>
            <small>Catering Manager</small>
          </span>
        </Link>
      </div>
    </header>
  );
};

export default ManagerNavbar;
