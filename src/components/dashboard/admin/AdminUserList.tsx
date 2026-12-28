
"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";

type UserRole = "customer" | "manager" | "admin";

interface AdminUser {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
}

interface AdminUserListProps {
  role: "customer" | "manager";
}

const AdminUserList = ({ role }: AdminUserListProps) => {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL;

  const fetchUsers = async () => {
    try {
      const response = await fetch(
        `${serverUrl}/api/admin/users`,
        {
          credentials: "include",
          cache: "no-store",
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load users");
      }

      setUsers(Array.isArray(result.data) ? result.data : []);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to load users"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const updateUserStatus = async (user: AdminUser) => {
    setUpdatingId(user._id);

    try {
      const response = await fetch(
        `${serverUrl}/api/admin/users/${user._id}/status`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ isActive: !user.isActive }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not update account");
      }

      setUsers((previous) =>
        previous.map((item) =>
          item._id === user._id ? result.data : item
        )
      );

      toast.success(
        `Account ${user.isActive ? "deactivated" : "activated"} successfully`
      );
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setUpdatingId("");
    }
  };

  const updateUserRole = async (user: AdminUser, newRole: UserRole) => {
    setUpdatingId(user._id);

    try {
      const response = await fetch(
        `${serverUrl}/api/admin/users/${user._id}/role`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ role: newRole }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not update user role");
      }

      setUsers((previous) =>
        previous.map((item) =>
          item._id === user._id ? result.data : item
        )
      );

      toast.success("User role updated successfully");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setUpdatingId("");
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.role === role &&
      `${user.name} ${user.email}`.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <p className="py-10 text-center">Loading users...</p>;
  }

  return (
    <section>
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold text-[#173D32]">
            {role === "manager" ? "Manage Managers" : "Manage Customers"}
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Total {role === "manager" ? "managers" : "customers"}:{" "}
            {filteredUsers.length}
          </p>
        </div>

        <input
          type="text"
          placeholder="Search name or email..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#173D32] sm:max-w-xs"
        />
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#e8e3d9] bg-white">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead className="bg-[#f5f2eb] text-gray-700">
            <tr>
              <th className="px-5 py-4">Name</th>
              <th className="px-5 py-4">Email</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Role</th>
              <th className="px-5 py-4">Joined</th>
              <th className="px-5 py-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map((user) => (
              <tr key={user._id} className="border-t border-gray-100">
                <td className="px-5 py-4 font-medium">{user.name}</td>
                <td className="px-5 py-4">{user.email}</td>
                <td className="px-5 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs ${
                      user.isActive
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {user.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-5 py-4 capitalize">{user.role}</td>
                <td className="px-5 py-4">
                  {user.createdAt
                    ? new Date(user.createdAt).toLocaleDateString()
                    : "—"}
                </td>
                <td className="px-5 py-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={updatingId === user._id}
                      onClick={() => updateUserStatus(user)}
                      className="rounded-md bg-[#173D32] px-3 py-2 text-xs text-white disabled:opacity-50"
                    >
                      {updatingId === user._id
                        ? "Updating..."
                        : user.isActive
                          ? "Deactivate"
                          : "Activate"}
                    </button>

                    {role === "customer" && (
                      <select
                        value={user.role}
                        disabled={updatingId === user._id}
                        onChange={(event) =>
                          updateUserRole(user, event.target.value as UserRole)
                        }
                        className="rounded-md border border-gray-300 px-2 py-2 text-xs disabled:opacity-50"
                      >
                        <option value="customer">Customer</option>
                        <option value="manager">Manager</option>
                        <option value="admin">Admin</option>
                      </select>
                    )}
                  </div>
                </td>
              </tr>
            ))}

            {filteredUsers.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-10 text-center text-gray-500">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default AdminUserList;
