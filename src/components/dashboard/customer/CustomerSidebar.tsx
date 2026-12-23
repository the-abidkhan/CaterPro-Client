
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const CustomerSidebar = () => {
  const pathname = usePathname();

  const menuItems = [
    {
      name: "Overview",
      href: "/dashboard/customer",
    },
    {
      name: "My Bookings",
      href: "/dashboard/customer/bookings",
    },
    {
      name: "Payment History",
      href: "/dashboard/customer/payments",
    },
    {
      name: "My Profile",
      href: "/dashboard/customer/profile",
    },
  ];

  return (
    <aside className="dashboard-sidebar">
      <div className="dashboard-sidebar-header">
        <h2>Customer Panel</h2>
        <p>Manage your events</p>
      </div>

      <nav className="dashboard-sidebar-menu">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`dashboard-menu-link ${
                isActive ? "active" : ""
              }`}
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

export default CustomerSidebar;
