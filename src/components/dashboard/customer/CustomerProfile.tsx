
"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  CustomerProfileData,
  defaultCustomerProfile,
  getStoredCustomerProfile,
  saveCustomerProfile,
} from "@/data/customerProfile";

const CustomerProfile = () => {
  const [profile, setProfile] = useState<CustomerProfileData>(
    defaultCustomerProfile
  );

  useEffect(() => {
    setProfile(getStoredCustomerProfile());
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setProfile((previousProfile) => ({
      ...previousProfile,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    saveCustomerProfile(profile);
    toast.success("Profile updated successfully!");
  };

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
              onChange={handleChange}
              required
            />
          </div>

          <div className="profile-form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              value={profile.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="profile-form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={profile.phone}
              onChange={handleChange}
              required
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
            Save Changes
          </button>
        </form>
      </div>
    </section>
  );
};

export default CustomerProfile;
