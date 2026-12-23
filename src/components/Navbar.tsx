
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Packages", href: "/packages" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container nav-content">
        <Link href="/" className="logo" onClick={closeMenu}>
          Cater<span>Pro.</span>
        </Link>

        <nav className={`nav-links ${menuOpen ? "menu-open" : ""}`}>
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
                onClick={closeMenu}
              >
                {item.name}
              </Link>
            );
          })}

          <div className="mobile-nav-actions">
            <Link
              href="/login"
              className={`nav-link ${
                pathname.startsWith("/login") ? "active" : ""
              }`}
              onClick={closeMenu}
            >
              Login
            </Link>

            <Link
              href="/register"
              className={`nav-link ${
                pathname.startsWith("/register") ? "active" : ""
              }`}
              onClick={closeMenu}
            >
              Register
            </Link>

            <Link
              href="/packages"
              className="nav-button"
              onClick={closeMenu}
            >
              Book an Event
            </Link>
          </div>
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

        <button
          type="button"
          className={`menu-toggle ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
