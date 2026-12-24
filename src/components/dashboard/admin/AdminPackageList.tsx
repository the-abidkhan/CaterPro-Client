
"use client";

import { useEffect, useState, type FormEvent } from "react";
import toast from "react-hot-toast";

interface CateringPackage {
  id: string;
  name: string;
  category: string;
  price: number;
  minGuests: number;
  description: string;
  status: "Active" | "Inactive";
}

interface Category {
  id: string;
  name: string;
  status: "Active" | "Inactive";
}

const AdminPackageList = () => {
  const [packages, setPackages] = useState<CateringPackage[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState("");
  const [saving, setSaving] = useState(false);

  const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL;

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    minGuests: "",
    description: "",
  });

  const fetchPackages = async () => {
    try {
      const response = await fetch(`${serverUrl}/api/admin/packages`, {
        credentials: "include",
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load packages");
      }

      setPackages(result.data);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to load packages"
      );
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch(`${serverUrl}/api/admin/categories`, {
        credentials: "include",
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to load categories");
      }

      setCategories(
        result.data.filter((category: Category) => category.status === "Active")
      );
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to load categories"
      );
    }
  };

  useEffect(() => {
    const loadData = async () => {
      await Promise.all([fetchPackages(), fetchCategories()]);
      setLoading(false);
    };

    loadData();
  }, []);

  const resetForm = () => {
    setEditingId("");
    setForm({
      name: "",
      category: "",
      price: "",
      minGuests: "",
      description: "",
    });
  };

  const handleEdit = (item: CateringPackage) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      category: item.category,
      price: String(item.price),
      minGuests: String(item.minGuests),
      description: item.description,
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);

    try {
      const url = editingId
        ? `${serverUrl}/api/admin/packages/${editingId}`
        : `${serverUrl}/api/admin/packages`;

      const response = await fetch(url, {
        method: editingId ? "PATCH" : "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          price: Number(form.price),
          minGuests: Number(form.minGuests),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not save package");
      }

      toast.success(editingId ? "Package updated" : "Package created");
      resetForm();
      await fetchPackages();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  const toggleStatus = async (item: CateringPackage) => {
    try {
      const response = await fetch(
        `${serverUrl}/api/admin/packages/${item.id}/status`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status: item.status === "Active" ? "Inactive" : "Active",
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not update package");
      }

      toast.success("Package status updated");
      await fetchPackages();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    }
  };

  const filteredPackages = packages.filter((item) =>
    `${item.name} ${item.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  if (loading) {
    return <p className="py-10 text-center">Loading packages...</p>;
  }

  return (
    <section>
      <h2 className="mb-6 text-2xl font-bold text-[#173D32]">
        Manage Packages
      </h2>

      <form
        onSubmit={handleSubmit}
        className="mb-8 grid grid-cols-1 gap-4 rounded-xl border bg-white p-6 md:grid-cols-2"
      >
        <h3 className="text-lg font-semibold text-[#173D32] md:col-span-2">
          {editingId ? "Edit Package" : "Add New Package"}
        </h3>

        <input
          required
          placeholder="Package name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="rounded-lg border p-3"
        />

        <select
          required
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="rounded-lg border p-3"
        >
          <option value="">Select category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.name}>
              {category.name}
            </option>
          ))}
        </select>

        <input
          required
          type="number"
          min="1"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          className="rounded-lg border p-3"
        />

        <input
          required
          type="number"
          min="1"
          placeholder="Minimum guests"
          value={form.minGuests}
          onChange={(e) => setForm({ ...form, minGuests: e.target.value })}
          className="rounded-lg border p-3"
        />

        <textarea
          required
          placeholder="Package description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="rounded-lg border p-3 md:col-span-2"
          rows={3}
        />

        <div className="flex gap-3 md:col-span-2">
          <button
            type="submit"
            disabled={saving || categories.length === 0}
            className="rounded-lg bg-[#173D32] px-6 py-3 text-white disabled:opacity-50"
          >
            {saving
              ? "Saving..."
              : editingId
                ? "Update Package"
                : "Create Package"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="rounded-lg border px-6 py-3"
            >
              Cancel
            </button>
          )}
        </div>

        {categories.length === 0 && (
          <p className="text-sm text-red-600 md:col-span-2">
            Create an active category before adding a package.
          </p>
        )}
      </form>

      <input
        placeholder="Search packages..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-5 w-full max-w-sm rounded-lg border p-3"
      />

      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead className="bg-[#f5f2eb]">
            <tr>
              <th className="p-4">Package</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">Min Guests</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredPackages.map((item) => (
              <tr key={item.id} className="border-t">
                <td className="p-4 font-medium">{item.name}</td>
                <td className="p-4">{item.category}</td>
                <td className="p-4">
                  ৳{item.price.toLocaleString("en-BD")}
                </td>
                <td className="p-4">{item.minGuests}</td>
                <td className="p-4">{item.status}</td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="rounded bg-[#173D32] px-3 py-2 text-white"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => toggleStatus(item)}
                      className="rounded border px-3 py-2"
                    >
                      {item.status === "Active" ? "Hide" : "Show"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredPackages.length === 0 && (
              <tr>
                <td colSpan={6} className="p-8 text-center text-gray-500">
                  No packages found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default AdminPackageList;
