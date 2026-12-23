
"use client";

import { useState } from "react";
import toast from "react-hot-toast";

const CustomerProfile = () => {
  const [profile, setProfile] = useState({
    name: "Customer Name",
    email: "customer@example.com",
    phone: "01800000000",
    location: "Narayanganj, Bangladesh",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setProfile((previousProfile) => ({
      ...previousProfile,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    toast.success("Profile preview updated!");
    toast("Changes are not saved to the database yet.");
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
            {profile.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <h3>{profile.name}</h3>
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
