
"use client";

import Link from "next/link";

const CustomerNavbar = () => {
  return (
    <header className="dashboard-navbar">
      <div>
        <h2>Customer Dashboard</h2>
        <p>Welcome back! Manage your catering events.</p>
      </div>

      <div className="dashboard-navbar-actions">
        <Link href="/dashboard/customer/profile" className="dashboard-user">
          <span className="dashboard-avatar">C</span>

          <span>
            <strong>Customer</strong>
            <small>Customer Account</small>
          </span>
        </Link>
      </div>
    </header>
  );
};

export default CustomerNavbar;
