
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
  const [statusFilter, setStatusFilter] = useState("All");
  const [editingId, setEditingId] = useState("");
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);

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
    setShowForm(false);
  };

  const handleEdit = (item: CateringPackage) => {
    setEditingId(item.id);
    setShowForm(true);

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

  const activeCount = packages.filter(
    (item) => item.status === "Active"
  ).length;

  const inactiveCount = packages.filter(
    (item) => item.status === "Inactive"
  ).length;

  const filteredPackages = packages.filter((item) => {
    const matchesSearch = `${item.name} ${item.category}`
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const inputClass =
    "w-full rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#173D32] focus:ring-2 focus:ring-[#173D32]/10";

  const labelClass = "mb-2 block text-sm font-medium text-gray-700";

  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-gray-200 border-t-[#173D32]" />
          <p className="mt-4 text-sm text-gray-500">Loading packages...</p>
        </div>
      </div>
    );
  }

  return (
    <section className="w-full space-y-7">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[2px] text-[#a17c3c]">
            Platform Management
          </p>
          <h2 className="text-2xl font-bold text-[#173D32] sm:text-3xl">
            Package Management
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Create, update and manage catering packages across CaterPro.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (showForm) {
              resetForm();
            } else {
              resetForm();
              setShowForm(true);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#173D32] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#245b49]"
        >
          <span className="text-lg">{showForm ? "×" : "+"}</span>
          {showForm ? "Close Form" : "Add New Package"}
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Packages</p>
          <div className="mt-3 flex items-center justify-between">
            <h3 className="text-3xl font-bold text-[#173D32]">
              {packages.length}
            </h3>
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#173D32]/10 text-xl text-[#173D32]">
              ◈
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Active Packages</p>
          <div className="mt-3 flex items-center justify-between">
            <h3 className="text-3xl font-bold text-emerald-700">
              {activeCount}
            </h3>
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-50 text-xl text-emerald-700">
              ✓
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Inactive Packages</p>
          <div className="mt-3 flex items-center justify-between">
            <h3 className="text-3xl font-bold text-amber-600">
              {inactiveCount}
            </h3>
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-50 text-xl text-amber-600">
              ◷
            </span>
          </div>
        </div>
      </div>

      {/* Create / Edit Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm"
        >
          <div className="border-b border-gray-100 bg-[#173D32] px-5 py-5 sm:px-7">
            <h3 className="text-lg font-semibold text-white">
              {editingId ? "Edit Catering Package" : "Create New Package"}
            </h3>
            <p className="mt-1 text-sm text-white/70">
              Enter package details and configure its included menu items.
            </p>
          </div>

          <div className="space-y-7 p-5 sm:p-7">
            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-[#173D32]">
                Basic Information
              </h4>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div>
                  <label className={labelClass}>Package Name *</label>
                  <input
                    required
                    placeholder="e.g. Premium Wedding Package"
                    value={form.name}
                    onChange={(e) =>
                      setForm({ ...form, name: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Category *</label>
                  <select
                    required
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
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
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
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
                    onChange={(e) =>
                      setForm({ ...form, minGuests: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className={labelClass}>Package Image URL</label>
                  <input
                    type="url"
                    placeholder="https://example.com/image.jpg"
                    value={form.image}
                    onChange={(e) =>
                      setForm({ ...form, image: e.target.value })
                    }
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
                  <label className={labelClass}>
                    Additional Information
                  </label>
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
              </div>
            </div>

            {/* Menu Items */}
            <div className="border-t border-gray-100 pt-6">
              <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h4 className="text-sm font-semibold uppercase tracking-wide text-[#173D32]">
                    Package Menu Items
                  </h4>
                  <p className="mt-1 text-sm text-gray-500">
                    Add the food items included in this package.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={addMenuItem}
                  className="rounded-lg border border-[#173D32] px-4 py-2.5 text-sm font-semibold text-[#173D32] transition hover:bg-[#173D32] hover:text-white"
                >
                  + Add Menu Item
                </button>
              </div>

              <div className="space-y-4">
                {menuItems.map((item, index) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-gray-200 bg-gray-50/70 p-4 sm:p-5"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <h5 className="font-semibold text-[#173D32]">
                        Menu Item {index + 1}
                      </h5>

                      <button
                        type="button"
                        onClick={() => removeMenuItem(index)}
                        disabled={menuItems.length === 1}
                        className="rounded-md px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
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
                            handleMenuChange(
                              index,
                              "category",
                              e.target.value
                            )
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
                            handleMenuChange(
                              index,
                              "description",
                              e.target.value
                            )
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
            </div>

            {categories.length === 0 && (
              <p className="rounded-lg bg-amber-50 p-4 text-sm text-amber-800">
                Create an active category before adding a package.
              </p>
            )}

            <div className="flex flex-wrap gap-3 border-t border-gray-100 pt-5">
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

              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Package List */}
      <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h3 className="text-lg font-semibold text-[#173D32]">
              All Packages
            </h3>
            <p className="mt-1 text-sm text-gray-500">
              {filteredPackages.length} package(s) found
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="search"
              placeholder="Search packages..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#173D32] sm:w-56"
            />

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#173D32]"
            >
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>

        {filteredPackages.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-2xl text-gray-400">
              ◈
            </div>
            <h4 className="mt-4 font-semibold text-gray-700">
              No packages found
            </h4>
            <p className="mt-1 text-sm text-gray-500">
              Try changing your search or status filter.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 p-5 sm:p-6 xl:grid-cols-2">
            {filteredPackages.map((item) => (
              <article
                key={item.id}
                className="overflow-hidden rounded-xl border border-gray-100 bg-white transition hover:border-gray-200 hover:shadow-md"
              >
                {item.image ? (
                  <div className="h-44 overflow-hidden bg-gray-100">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover transition duration-300 hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="flex h-32 items-center justify-center bg-gradient-to-br from-[#173D32] to-[#32634f] text-4xl text-white/80">
                    ◈
                  </div>
                )}

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#a17c3c]">
                        {item.category}
                      </p>
                      <h4 className="mt-1 break-words text-lg font-bold text-[#173D32]">
                        {item.name}
                      </h4>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                        item.status === "Active"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-500">
                    {item.description}
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-3 rounded-lg bg-gray-50 p-4">
                    <div>
                      <p className="text-xs text-gray-500">Price / Person</p>
                      <p className="mt-1 font-bold text-[#173D32]">
                        ৳{item.price.toLocaleString("en-BD")}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-gray-500">Minimum Guests</p>
                      <p className="mt-1 font-bold text-[#173D32]">
                        {item.minGuests}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-gray-100 pt-4">
                    <p className="text-xs text-gray-500">
                      {item.menuItems?.length || 0} menu item(s)
                    </p>

                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(item)}
                        className="rounded-lg bg-[#173D32] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#245b49]"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleStatus(item)}
                        className={`rounded-lg border px-4 py-2 text-xs font-semibold transition ${
                          item.status === "Active"
                            ? "border-amber-200 text-amber-700 hover:bg-amber-50"
                            : "border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                        }`}
                      >
                        {item.status === "Active" ? "Deactivate" : "Activate"}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AdminPackageList;
