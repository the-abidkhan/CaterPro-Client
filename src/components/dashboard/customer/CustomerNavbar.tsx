
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CustomerProfileData,
  defaultCustomerProfile,
  getStoredCustomerProfile,
} from "@/data/customerProfile";

const CustomerNavbar = () => {
  const [profile, setProfile] = useState<CustomerProfileData>(
    defaultCustomerProfile
  );

  useEffect(() => {
    const updateProfile = () => {
      setProfile(getStoredCustomerProfile());
    };

    updateProfile();

    window.addEventListener("caterpro-data-updated", updateProfile);
    window.addEventListener("storage", updateProfile);

    return () => {
      window.removeEventListener("caterpro-data-updated", updateProfile);
      window.removeEventListener("storage", updateProfile);
    };
  }, []);

  return (
    <header className="dashboard-navbar">
      <div>
        <h2>Customer Dashboard</h2>
        <p>Welcome back! Manage your catering events.</p>
      </div>

      <div className="dashboard-navbar-actions">
        <Link href="/dashboard/customer/profile" className="dashboard-user">
          <span className="dashboard-avatar">
            {profile.name.trim().charAt(0).toUpperCase() || "C"}
          </span>

          <span>
            <strong>{profile.name || "Customer"}</strong>
            <small>Customer Account</small>
          </span>
        </Link>
      </div>
    </header>
  );
};

export default CustomerNavbar;
