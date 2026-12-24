
"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";

const CustomerNavbar = () => {
  const { data: session, isPending } = authClient.useSession();

  const name = session?.user?.name || "Customer";

  return (
    <header className="dashboard-navbar">
      <div>
        <h2>Customer Dashboard</h2>
        <p>Welcome back! Manage your catering events.</p>
      </div>

      <div className="dashboard-navbar-actions">
        <Link href="/dashboard/customer/profile" className="dashboard-user">
          <span className="dashboard-avatar">
            {isPending ? "..." : name.trim().charAt(0).toUpperCase()}
          </span>

          <span>
            <strong>{isPending ? "Loading..." : name}</strong>
            <small>Customer Account</small>
          </span>
        </Link>
      </div>
    </header>
  );
};

export default CustomerNavbar;
