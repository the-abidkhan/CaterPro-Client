
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const Navbar = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const role = (user as typeof user & { role?: string })?.role || "customer";

  const dashboardPath =
    role === "admin"
      ? "/dashboard/admin"
      : role === "manager"
        ? "/dashboard/manager"
        : "/dashboard/customer";

  const roleLabel =
    role === "admin"
      ? "Administrator"
      : role === "manager"
        ? "Catering Manager"
        : "Customer";

  const closeMenu = () => setMenuOpen(false);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Packages", href: "/packages" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const profileLink = (
    <Link
      href={dashboardPath}
      className="nav-profile"
      onClick={closeMenu}
    >
      {user?.image ? (
        <img
          src={user.image}
          alt={user.name || "Profile"}
          className="nav-profile-image"
        />
      ) : (
        <span className="nav-profile-avatar">
          {user?.name?.trim().charAt(0).toUpperCase() || "U"}
        </span>
      )}

      <span className="nav-profile-info">
        <strong>{user?.name || "My Account"}</strong>
        <small>{roleLabel}</small>
      </span>
    </Link>
  );

  const authActions = (
    <>
      {!user && !isPending && (
        <>
          <Link href="/login" className="nav-link" onClick={closeMenu}>
            Login
          </Link>

          <Link href="/register" className="nav-link" onClick={closeMenu}>
            Register
          </Link>
        </>
      )}

      {user && profileLink}

      <Link
        href={user ? dashboardPath : "/login"}
        className="nav-button"
        onClick={closeMenu}
      >
        Book an Event
      </Link>
    </>
  );

  return (
    <header className="navbar">
      <div className="container nav-content">
        <Link href="/" className="logo" onClick={closeMenu}>
          Cater<span>Pro.</span>
        </Link>

        <nav className={`nav-links ${menuOpen ? "menu-open" : ""}`}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link ${
                pathname === item.href ? "active" : ""
              }`}
              onClick={closeMenu}
            >
              {item.name}
            </Link>
          ))}

          <div className="mobile-nav-actions">{authActions}</div>
        </nav>

        <div className="nav-actions">{authActions}</div>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
