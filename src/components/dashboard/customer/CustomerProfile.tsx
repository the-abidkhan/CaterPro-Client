
"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import {
  CustomerProfileData,
  defaultCustomerProfile,
  getStoredCustomerProfile,
  saveCustomerProfile,
} from "@/data/customerProfile";

const CustomerProfile = () => {
  const { data: session, isPending } = authClient.useSession();

  const [profile, setProfile] = useState<CustomerProfileData>(
    defaultCustomerProfile
  );

  useEffect(() => {
    const storedProfile = getStoredCustomerProfile();
    const user = session?.user;

    const phone = user
      ? (user as typeof user & { phone?: string }).phone || storedProfile.phone
      : storedProfile.phone;

    setProfile({
      ...storedProfile,
      name: user?.name || "",
      email: user?.email || "",
      phone,
    });
  }, [session]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setProfile((previousProfile) => ({
      ...previousProfile,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!session?.user) {
      toast.error("Please login to update your profile.");
      return;
    }

    saveCustomerProfile({
      ...profile,
      name: session.user.name || "",
      email: session.user.email || "",
    });

    toast.success("Location updated successfully!");
  };

  if (isPending) {
    return (
      <section className="customer-profile-page">
        Loading profile...
      </section>
    );
  }

  if (!session?.user) {
    return (
      <section className="customer-profile-page">
        Please login to view your profile.
      </section>
    );
  }

  return (
    <section className="customer-profile-page">
      <div className="dashboard-section-heading">
        <div>
          <h2>My Profile</h2>
          <p>Manage your personal information and account details.</p>
        </div>
      </div>

      <div className="customer-profile-card">
        <div className="profile-card-header">
          <div className="profile-large-avatar">
            {profile.name.trim().charAt(0).toUpperCase() || "C"}
          </div>

          <div>
            <h3>{profile.name || "Customer"}</h3>
            <p>Customer Account</p>
          </div>
        </div>

        <form className="customer-profile-form" onSubmit={handleSubmit}>
          <div className="profile-form-group">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={profile.name}
              readOnly
            />
          </div>

          <div className="profile-form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              value={profile.email}
              readOnly
            />
          </div>

          <div className="profile-form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={profile.phone}
              readOnly
            />
          </div>

          <div className="profile-form-group">
            <label htmlFor="location">Location</label>
            <input
              id="location"
              name="location"
              type="text"
              value={profile.location}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="profile-save-button">
            Save Location
          </button>
        </form>
      </div>
    </section>
  );
};

export default CustomerProfile;
