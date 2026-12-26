
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

const AdminProfile = () => {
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
      toast.error("Please login to update your profile.");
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

      toast.success("Admin profile updated successfully!");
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
    return (
      <section className="customer-profile-page">
        Loading profile...
      </section>
    );
  }

  if (!user) {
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
          <h2>Admin Profile</h2>
          <p>Manage your administrator account information.</p>
        </div>
      </div>

      <div className="customer-profile-card">
        <div className="profile-card-header">
          {image ? (
            <img
              src={image}
              alt={name || "Admin"}
              className="profile-large-avatar"
              style={{ objectFit: "cover" }}
            />
          ) : (
            <div className="profile-large-avatar">
              {name.trim().charAt(0).toUpperCase() || "A"}
            </div>
          )}

          <div>
            <h3>{name || "Admin"}</h3>
            <p>Platform Administrator</p>
          </div>
        </div>

        <form className="customer-profile-form" onSubmit={handleSubmit}>
          <div className="profile-form-group">
            <label htmlFor="admin-name">Full Name</label>
            <input
              id="admin-name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div className="profile-form-group">
            <label htmlFor="admin-email">Email Address</label>
            <input
              id="admin-email"
              type="email"
              value={user.email || ""}
              readOnly
            />
          </div>

          <div className="profile-form-group">
            <label htmlFor="admin-phone">Phone Number</label>
            <input
              id="admin-phone"
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              required
            />
          </div>

          <div className="profile-form-group">
            <label htmlFor="admin-location">Location</label>
            <input
              id="admin-location"
              type="text"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              placeholder="Enter your location"
              required
            />
          </div>

          <div className="profile-form-group">
            <label htmlFor="admin-image">Profile Photo URL</label>
            <input
              id="admin-image"
              type="url"
              value={image}
              onChange={(event) => setImage(event.target.value)}
              placeholder="https://example.com/photo.jpg"
            />
          </div>

          <button
            type="submit"
            className="profile-save-button"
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
};

export default AdminProfile;
