
"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";

const AdminNavbar = () => {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  return (
    <header className="dashboard-navbar">
      <div>
        <h2>Admin Dashboard</h2>
        <p>Manage users, packages and platform activities.</p>
      </div>

      <div className="dashboard-navbar-actions">
        <Link href="/dashboard/admin/profile" className="dashboard-user">
          {user?.image ? (
            <img
              src={user.image}
              alt={user.name || "Admin"}
              className="dashboard-avatar"
              style={{ objectFit: "cover" }}
            />
          ) : (
            <span className="dashboard-avatar">
              {isPending ? "..." : user?.name?.charAt(0).toUpperCase() || "A"}
            </span>
          )}

          <span>
            <strong>
              {isPending ? "Loading..." : user?.name || "Admin"}
            </strong>
            <small>Platform Administrator</small>
          </span>
        </Link>
      </div>
    </header>
  );
};

export default AdminNavbar;
