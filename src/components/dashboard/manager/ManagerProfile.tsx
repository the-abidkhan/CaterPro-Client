
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function ManagerProfile() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState("");
  const [saving, setSaving] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    if (user) {
      const profileUser = user as typeof user & {
        phone?: string;
        location?: string;
      };

      setName(user.name || "");
      setPhone(profileUser.phone || "");
      setLocation(profileUser.location || "");
      setImage(user.image || "");
    }
  }, [user]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!user) {
      toast.error("Please login first.");
      return;
    }

    try {
      setSaving(true);

      const { error } = await authClient.updateUser({
        name,
        image: image || undefined,
        phone,
        location,
      });

      if (error) {
        throw new Error(error.message || "Profile update failed.");
      }

      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      const { error } = await authClient.signOut();

      if (error) {
        throw new Error(error.message || "Logout failed.");
      }

      toast.success("Logged out successfully!");
      router.replace("/");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Logout failed.");
      setLoggingOut(false);
    }
  };

  if (isPending) {
    return <section className="manager-profile-page">Loading profile...</section>;
  }

  if (!user) {
    return <section className="manager-profile-page">Please login to view your profile.</section>;
  }

  return (
    <section className="manager-profile-page">
      <div className="dashboard-page-heading">
        <h1>My Profile</h1>
        <p>Manage your personal information.</p>
      </div>

      <div className="manager-profile-card">
        <div className="manager-profile-header">
          {image ? (
            <img
              src={image}
              alt={name || "Manager"}
              className="manager-profile-avatar"
              style={{ objectFit: "cover" }}
            />
          ) : (
            <div className="manager-profile-avatar">
              {name.charAt(0).toUpperCase() || "M"}
            </div>
          )}

          <div>
            <h2>{name || "Manager"}</h2>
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
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div className="manager-profile-field">
            <label htmlFor="manager-email">Email Address</label>
            <input type="email" value={user.email || ""} readOnly />
          </div>

          <div className="manager-profile-field">
            <label htmlFor="manager-phone">Phone Number</label>
            <input
              id="manager-phone"
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              required
            />
          </div>

          <div className="manager-profile-field">
            <label htmlFor="manager-location">Location</label>
            <input
              id="manager-location"
              type="text"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              required
            />
          </div>

          <div className="manager-profile-field">
            <label htmlFor="manager-image">Profile Photo URL</label>
            <input
              id="manager-image"
              type="url"
              value={image}
              onChange={(event) => setImage(event.target.value)}
              placeholder="https://example.com/photo.jpg"
            />
          </div>

          <button
            type="submit"
            className="manager-profile-save"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </form>

        <button
          type="button"
          className="profile-logout-button"
          onClick={handleLogout}
          disabled={loggingOut}
        >
          {loggingOut ? "Logging Out..." : "Logout"}
        </button>
      </div>
    </section>
  );
}
