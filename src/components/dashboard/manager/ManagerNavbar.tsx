
"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";

const ManagerNavbar = () => {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  return (
    <header className="dashboard-navbar">
      <div>
        <h2>Manager Dashboard</h2>
        <p>Manage your packages and catering events.</p>
      </div>

      <div className="dashboard-navbar-actions">
        <Link href="/dashboard/manager/profile" className="dashboard-user">
          {user?.image ? (
            <img
              src={user.image}
              alt={user.name || "Manager"}
              className="dashboard-avatar"
              style={{ objectFit: "cover" }}
            />
          ) : (
            <span className="dashboard-avatar">
              {isPending ? "..." : user?.name?.charAt(0).toUpperCase() || "M"}
            </span>
          )}

          <span>
            <strong>{isPending ? "Loading..." : user?.name || "Manager"}</strong>
            <small>Catering Manager</small>
          </span>
        </Link>
      </div>
    </header>
  );
};

export default ManagerNavbar;
