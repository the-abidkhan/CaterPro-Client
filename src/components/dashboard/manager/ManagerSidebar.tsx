
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ManagerSidebar = () => {
  const pathname = usePathname();

  const menuItems = [
    { name: "Overview", href: "/dashboard/manager" },
    { name: "My Packages", href: "/dashboard/manager/packages" },
    { name: "Booking Requests", href: "/dashboard/manager/bookings" },
    { name: "Event Management", href: "/dashboard/manager/events" },
    { name: "My Profile", href: "/dashboard/manager/profile" },
  ];

  return (
    <aside className="dashboard-sidebar">
      <div className="dashboard-sidebar-header">
        <h2>Manager Panel</h2>
        <p>Manage your catering business</p>
      </div>

      <nav className="dashboard-sidebar-menu">
        {menuItems.map((item) => {
          const isActive =
            item.href === "/dashboard/manager"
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

export default ManagerSidebar;
