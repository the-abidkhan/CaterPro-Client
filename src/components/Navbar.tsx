
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Packages", href: "/packages" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="navbar">
      <div className="container nav-content">
        <Link href="/" className="logo">
          Cater<span>Pro.</span>
        </Link>

        <nav className="nav-links">
          {navItems.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${isActive ? "active" : ""}`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="nav-actions">
  <Link
    href="/login"
    className={`nav-link ${
      pathname.startsWith("/login") ? "active" : ""
    }`}
  >
    Login
  </Link>

  <Link
    href="/register"
    className={`nav-link ${
      pathname.startsWith("/register") ? "active" : ""
    }`}
  >
    Register
  </Link>

  <Link href="/packages" className="nav-button">
    Book an Event
  </Link>
</div>
      </div>
    </header>
  );
};

export default Navbar;
