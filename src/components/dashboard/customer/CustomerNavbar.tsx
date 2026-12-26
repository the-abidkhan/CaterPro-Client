
"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";

const CustomerNavbar = () => {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  return (
    <header className="dashboard-navbar">
      <div>
        <h2>Customer Dashboard</h2>
        <p>Welcome back! Manage your catering events.</p>
      </div>

      <div className="dashboard-navbar-actions">
        <Link href="/dashboard/customer/profile" className="dashboard-user">
          {user?.image ? (
            <img
              src={user.image}
              alt={user.name || "Customer"}
              className="dashboard-avatar"
              style={{ objectFit: "cover" }}
            />
          ) : (
            <span className="dashboard-avatar">
              {isPending ? "..." : user?.name?.charAt(0).toUpperCase() || "C"}
            </span>
          )}

          <span>
            <strong>{isPending ? "Loading..." : user?.name || "Customer"}</strong>
            <small>Customer Account</small>
          </span>
        </Link>
      </div>
    </header>
  );
};

export default CustomerNavbar;
