
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const AdminSidebar = () => {
  const pathname = usePathname();

  const menuItems = [
    { name: "Overview", href: "/dashboard/admin" },
    { name: "Managers", href: "/dashboard/admin/managers" },
    { name: "Customers", href: "/dashboard/admin/customers" },
    { name: "Packages", href: "/dashboard/admin/packages" },
    { name: "Categories", href: "/dashboard/admin/categories" },
    { name: "Bookings", href: "/dashboard/admin/bookings" },
    { name: "Transactions", href: "/dashboard/admin/transactions" },
    { name: "My Profile", href: "/dashboard/admin/profile" },
  ];

  return (
    <aside className="dashboard-sidebar">
      <div className="dashboard-sidebar-header">
        <h2>Admin Panel</h2>
        <p>Manage CaterPro platform</p>
      </div>

      <nav className="dashboard-sidebar-menu">
        {menuItems.map((item) => {
          const isActive =
            item.href === "/dashboard/admin"
              ? pathname === item.href
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`dashboard-menu-link ${isActive ? "active" : ""}`}
            >
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="dashboard-sidebar-footer">
        <Link href="/">Back to Website</Link>
      </div>
    </aside>
  );
};

export default AdminSidebar;
