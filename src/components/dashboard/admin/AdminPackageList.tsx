
"use client";

import { useEffect, useState, type FormEvent } from "react";
import toast from "react-hot-toast";

interface MenuItem {
  id: string;
  name: string;
  image: string;
  description: string;
  category: string;
}

interface CateringPackage {
  id: string;
  name: string;
  category: string;
  price: number;
  minGuests: number;
  description: string;
  image?: string;
  additionalInfo?: string;
  menuItems?: MenuItem[];
  status: "Active" | "Inactive";
}

interface Category {
  id: string;
  name: string;
  status: "Active" | "Inactive";
}

const createEmptyMenuItem = (): MenuItem => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  name: "",
  image: "",
  description: "",
  category: "Main Course",
});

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
    image: "",
    additionalInfo: "",
  });

  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    createEmptyMenuItem(),
  ]);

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

      setPackages(Array.isArray(result.data) ? result.data : []);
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
        (Array.isArray(result.data) ? result.data : []).filter(
          (category: Category) => category.status === "Active"
        )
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
      image: "",
      additionalInfo: "",
    });
    setMenuItems([createEmptyMenuItem()]);
  };

  const handleEdit = (item: CateringPackage) => {
    setEditingId(item.id);

    setForm({
      name: item.name,
      category: item.category,
      price: String(item.price),
      minGuests: String(item.minGuests),
      description: item.description,
      image: item.image || "",
      additionalInfo: item.additionalInfo || "",
    });

    setMenuItems(
      item.menuItems?.length
        ? item.menuItems.map((menuItem) => ({
            id: menuItem.id,
            name: menuItem.name,
            image: menuItem.image || "",
            description: menuItem.description,
            category: menuItem.category,
          }))
        : [createEmptyMenuItem()]
    );

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleMenuChange = (
    index: number,
    field: keyof MenuItem,
    value: string
  ) => {
    setMenuItems((previous) =>
      previous.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [field]: value } : item
      )
    );
  };

  const addMenuItem = () => {
    setMenuItems((previous) => [...previous, createEmptyMenuItem()]);
  };

  const removeMenuItem = (index: number) => {
    setMenuItems((previous) =>
      previous.filter((_, itemIndex) => itemIndex !== index)
    );
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name.trim() || !form.category || !form.description.trim()) {
      toast.error("Complete all required package fields");
      return;
    }

    const price = Number(form.price);
    const minGuests = Number(form.minGuests);

    if (
      !Number.isFinite(price) ||
      price <= 0 ||
      !Number.isInteger(minGuests) ||
      minGuests <= 0
    ) {
      toast.error("Enter a valid price and minimum guest count");
      return;
    }

    if (menuItems.length === 0) {
      toast.error("Add at least one menu item");
      return;
    }

    if (
      menuItems.some(
        (item) =>
          !item.name.trim() ||
          !item.description.trim() ||
          !item.category.trim()
      )
    ) {
      toast.error("Complete all required menu item fields");
      return;
    }

    setSaving(true);

    try {
      const url = editingId
        ? `${serverUrl}/api/admin/packages/${editingId}`
        : `${serverUrl}/api/admin/packages`;

      const packageData = {
        ...(editingId ? {} : { id: `CP-${Date.now()}` }),
        name: form.name.trim(),
        category: form.category,
        price,
        minGuests,
        description: form.description.trim(),
        image: form.image.trim(),
        additionalInfo: form.additionalInfo.trim(),
        menuItems: menuItems.map((item) => ({
          ...item,
          name: item.name.trim(),
          description: item.description.trim(),
          category: item.category.trim(),
          image: item.image.trim(),
        })),
      };

      const response = await fetch(url, {
        method: editingId ? "PATCH" : "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(packageData),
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

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#173D32] focus:ring-2 focus:ring-[#173D32]/10";

  const labelClass = "mb-2 block text-sm font-medium text-gray-700";

  if (loading) {
    return <p className="py-10 text-center">Loading packages...</p>;
  }

  return (
    <section className="w-full space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#173D32]">
          Manage Packages
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Create, edit and manage catering packages.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-4 rounded-xl border border-[#e8e3d9] bg-white p-5 shadow-sm md:grid-cols-2 md:p-6"
      >
        <h3 className="text-lg font-semibold text-[#173D32] md:col-span-2">
          {editingId ? "Edit Package" : "Add New Package"}
        </h3>

        <div>
          <label className={labelClass}>Package Name *</label>
          <input
            required
            placeholder="Package name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Category *</label>
          <select
            required
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className={inputClass}
          >
            <option value="">Select category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.name}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass}>Price Per Person (৳) *</label>
          <input
            required
            type="number"
            min="1"
            placeholder="Enter price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Minimum Guests *</label>
          <input
            required
            type="number"
            min="1"
            step="1"
            placeholder="Minimum guest count"
            value={form.minGuests}
            onChange={(e) => setForm({ ...form, minGuests: e.target.value })}
            className={inputClass}
          />
        </div>

        <div className="md:col-span-2">
          <label className={labelClass}>Package Image URL</label>
          <input
            type="url"
            placeholder="https://example.com/image.jpg"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            className={inputClass}
          />
        </div>

        <div className="md:col-span-2">
          <label className={labelClass}>Description *</label>
          <textarea
            required
            rows={3}
            placeholder="Describe this catering package..."
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            className={inputClass}
          />
        </div>

        <div className="md:col-span-2">
          <label className={labelClass}>Additional Information</label>
          <textarea
            rows={2}
            placeholder="Optional additional information..."
            value={form.additionalInfo}
            onChange={(e) =>
              setForm({ ...form, additionalInfo: e.target.value })
            }
            className={inputClass}
          />
        </div>

        <div className="space-y-4 md:col-span-2">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <h4 className="font-semibold text-[#173D32]">
              Package Menu Items
            </h4>

            <button
              type="button"
              onClick={addMenuItem}
              className="rounded-lg border border-[#173D32] px-4 py-2 text-sm font-medium text-[#173D32] transition hover:bg-[#173D32] hover:text-white"
            >
              + Add Menu Item
            </button>
          </div>

          {menuItems.map((item, index) => (
            <div
              key={item.id}
              className="rounded-lg border border-gray-200 bg-gray-50 p-4"
            >
              <div className="mb-4 flex items-center justify-between">
                <h5 className="font-medium text-[#173D32]">
                  Menu Item {index + 1}
                </h5>

                <button
                  type="button"
                  onClick={() => removeMenuItem(index)}
                  disabled={menuItems.length === 1}
                  className="text-sm font-medium text-red-600 transition hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Remove
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div>
                  <label className={labelClass}>Item Name *</label>
                  <input
                    required
                    placeholder="Food item name"
                    value={item.name}
                    onChange={(e) =>
                      handleMenuChange(index, "name", e.target.value)
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Item Category *</label>
                  <select
                    required
                    value={item.category}
                    onChange={(e) =>
                      handleMenuChange(index, "category", e.target.value)
                    }
                    className={inputClass}
                  >
                    <option value="Main Course">Main Course</option>
                    <option value="Starter">Starter</option>
                    <option value="Dessert">Dessert</option>
                    <option value="Beverage">Beverage</option>
                    <option value="Salad">Salad</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className={labelClass}>Description *</label>
                  <textarea
                    required
                    rows={2}
                    placeholder="Describe this menu item..."
                    value={item.description}
                    onChange={(e) =>
                      handleMenuChange(index, "description", e.target.value)
                    }
                    className={inputClass}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className={labelClass}>Item Image URL</label>
                  <input
                    type="url"
                    placeholder="Optional image URL"
                    value={item.image}
                    onChange={(e) =>
                      handleMenuChange(index, "image", e.target.value)
                    }
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {categories.length === 0 && (
          <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-800 md:col-span-2">
            Create an active category before adding a package.
          </p>
        )}

        <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-4 md:col-span-2">
          <button
            type="submit"
            disabled={saving || categories.length === 0}
            className="rounded-lg bg-[#173D32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#245b49] disabled:cursor-not-allowed disabled:opacity-50"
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
              className="rounded-lg border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      <div className="overflow-hidden rounded-xl border border-[#e8e3d9] bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center">
          <h3 className="text-lg font-semibold text-[#173D32]">
            All Packages ({filteredPackages.length})
          </h3>

          <input
            type="search"
            placeholder="Search packages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none transition focus:border-[#173D32] sm:w-64"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="p-4">Package</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Min Guests</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredPackages.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="p-8 text-center text-gray-500"
                  >
                    No packages found.
                  </td>
                </tr>
              ) : (
                filteredPackages.map((item) => (
                  <tr key={item.id} className="text-gray-700">
                    <td className="p-4">
                      <p className="font-semibold text-gray-900">
                        {item.name}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {item.id}
                      </p>
                    </td>

                    <td className="p-4">{item.category}</td>

                    <td className="p-4 font-medium">
                      ৳{item.price.toLocaleString("en-BD")}
                    </td>

                    <td className="p-4">{item.minGuests}</td>

                    <td className="p-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          item.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="p-4">
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(item)}
                          className="rounded-md bg-[#173D32] px-3 py-2 text-xs font-medium text-white transition hover:bg-[#245b49]"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleStatus(item)}
                          className={`rounded-md border px-3 py-2 text-xs font-medium transition ${
                            item.status === "Active"
                              ? "border-amber-200 text-amber-700 hover:bg-amber-50"
                              : "border-green-200 text-green-700 hover:bg-green-50"
                          }`}
                        >
                          {item.status === "Active" ? "Hide" : "Show"}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default AdminPackageList;
