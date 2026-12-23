
"use client";

import { useState } from "react";
import toast from "react-hot-toast";

export default function ManagerProfile() {
  const [name, setName] = useState("John Manager");
  const [email, setEmail] = useState("manager@example.com");
  const [phone, setPhone] = useState("01700000000");
  const [location, setLocation] = useState("Dhaka, Bangladesh");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    toast.success("Profile preview updated!");
    toast("Changes are not saved to the database yet.");
  };

  return (
    <section className="manager-profile-page">
      <div className="dashboard-page-heading">
        <h1>My Profile</h1>
        <p>Manage your personal information.</p>
      </div>

      <div className="manager-profile-card">
        <div className="manager-profile-header">
          <div className="manager-profile-avatar">
            {name.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2>{name}</h2>
            <p>Catering Manager</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="manager-profile-form">
          <div className="manager-profile-field">
            <label htmlFor="manager-name">Full Name</label>
            <input
              id="manager-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="manager-profile-field">
            <label htmlFor="manager-email">Email Address</label>
            <input
              id="manager-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="manager-profile-field">
            <label htmlFor="manager-phone">Phone Number</label>
            <input
              id="manager-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <div className="manager-profile-field">
            <label htmlFor="manager-location">Location</label>
            <input
              id="manager-location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="manager-profile-save">
            Save Changes
          </button>
        </form>
      </div>
    </section>
  );
}
