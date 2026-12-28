"use client";

import { useEffect, useState, type FormEvent } from "react";
import toast from "react-hot-toast";

interface Category {
  id: string;
  name: string;
  status: "Active" | "Inactive";
}

const AdminCategoryList = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState("");
  const [deletingId, setDeletingId] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL;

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

      setCategories(result.data);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to load categories"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim()) {
      toast.error("Enter a category name");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch(
        editingId
          ? `${serverUrl}/api/admin/categories/${editingId}`
          : `${serverUrl}/api/admin/categories`,
        {
          method: editingId ? "PATCH" : "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: name.trim() }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not save category");
      }

      toast.success(editingId ? "Category updated" : "Category created");
      setName("");
      setEditingId("");
      await fetchCategories();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleStatus = async (category: Category) => {
    try {
      const response = await fetch(
        `${serverUrl}/api/admin/categories/${category.id}/status`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status: category.status === "Active" ? "Inactive" : "Active",
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not update status");
      }

      toast.success("Category status updated");
      await fetchCategories();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    }
  };

  const handleDelete = async (category: Category) => {
    try {
      const response = await fetch(
        `${serverUrl}/api/admin/categories/${category.id}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Could not delete category");
      }

      toast.success("Category deleted");
      setDeletingId("");
      await fetchCategories();
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong"
      );
    }
  };

  if (loading) {
    return <p className="py-10 text-center">Loading categories...</p>;
  }

  return (
    <section>
      <h2 className="mb-6 text-2xl font-bold text-[#173D32]">
        Manage Categories
      </h2>

      <form
        onSubmit={handleSubmit}
        className="mb-8 flex flex-col gap-3 rounded-xl border bg-white p-6 sm:flex-row"
      >
        <input
          required
          maxLength={50}
          placeholder="Enter category name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="flex-1 rounded-lg border p-3"
        />

        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-[#173D32] px-6 py-3 text-white disabled:opacity-50"
        >
          {saving ? "Saving..." : editingId ? "Update Category" : "Add Category"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={() => {
              setEditingId("");
              setName("");
            }}
            className="rounded-lg border px-5 py-3"
          >
            Cancel
          </button>
        )}
      </form>

      <div className="overflow-x-auto rounded-xl border bg-white">
        <table className="w-full min-w-[550px] text-left text-sm">
          <thead className="bg-[#f5f2eb]">
            <tr>
              <th className="p-4">Category Name</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {categories.map((category) => (
              <tr key={category.id} className="border-t">
                <td className="p-4 font-medium">{category.name}</td>
                <td className="p-4">{category.status}</td>
                <td className="p-4">
                  {deletingId === category.id ? (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs text-red-600">
                        Confirm delete?
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDelete(category)}
                        className="rounded bg-red-600 px-3 py-2 text-xs text-white"
                      >
                        Yes, Delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeletingId("")}
                        className="rounded border px-3 py-2 text-xs"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(category.id);
                          setName(category.name);
                        }}
                        className="rounded bg-[#173D32] px-3 py-2 text-white"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleStatus(category)}
                        className="rounded border px-3 py-2"
                      >
                        {category.status === "Active" ? "Disable" : "Enable"}
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeletingId(category.id)}
                        className="rounded border border-red-300 px-3 py-2 text-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}

            {categories.length === 0 && (
              <tr>
                <td colSpan={3} className="p-8 text-center text-gray-500">
                  No categories found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default AdminCategoryList;