
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

type MenuItem = {
  id: string;
  name: string;
  image?: string;
  description: string;
  category: string;
};

type CateringPackage = {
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
};

type EditPackageFormProps = {
  packageId: string;
};

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

export default function EditPackageForm({
  packageId,
}: EditPackageFormProps) {
  const router = useRouter();

  const [formData, setFormData] = useState<CateringPackage | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchPackage = async () => {
      try {
        const response = await fetch(`${API_URL}/api/packages/manage`, {
          credentials: "include",
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Unable to load package");
        }

        const selectedPackage = (result.data || []).find(
          (item: CateringPackage) => item.id === packageId
        );

        if (selectedPackage) {
          setFormData({
            ...selectedPackage,
            image: selectedPackage.image || "",
            additionalInfo: selectedPackage.additionalInfo || "",
            menuItems: selectedPackage.menuItems || [],
          });
        } else {
          setNotFound(true);
        }
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Unable to load package"
        );
        setNotFound(true);
      }
    };

    fetchPackage();
  }, [packageId]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((previous) =>
      previous
        ? {
            ...previous,
            [name]:
              name === "price" || name === "minGuests"
                ? Number(value)
                : value,
          }
        : null
    );
  };

  const handleMenuChange = (
    index: number,
    field: keyof MenuItem,
    value: string
  ) => {
    setFormData((previous) =>
      previous
        ? {
            ...previous,
            menuItems: (previous.menuItems || []).map((item, itemIndex) =>
              itemIndex === index ? { ...item, [field]: value } : item
            ),
          }
        : null
    );
  };

  const addMenuItem = () => {
    setFormData((previous) =>
      previous
        ? {
            ...previous,
            menuItems: [
              ...(previous.menuItems || []),
              {
                id: `${Date.now()}`,
                name: "",
                image: "",
                description: "",
                category: "Main Course",
              },
            ],
          }
        : null
    );
  };

  const removeMenuItem = (index: number) => {
    setFormData((previous) =>
      previous
        ? {
            ...previous,
            menuItems: (previous.menuItems || []).filter(
              (_, itemIndex) => itemIndex !== index
            ),
          }
        : null
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData) return;

    if (
      (formData.menuItems || []).some(
        (item) =>
          !item.name.trim() ||
          !item.description.trim() ||
          !item.category.trim()
      )
    ) {
      toast.error("Complete all required menu item fields");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/packages/${packageId}`, {
        method: "PATCH",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          category: formData.category,
          price: formData.price,
          minGuests: formData.minGuests,
          description: formData.description.trim(),
          image: formData.image || "",
          additionalInfo: formData.additionalInfo || "",
          menuItems: (formData.menuItems || []).map((item) => ({
            ...item,
            name: item.name.trim(),
            description: item.description.trim(),
            category: item.category.trim(),
            image: item.image || "",
          })),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to update package");
      }

      if (result.data.status !== formData.status) {
        const statusResponse = await fetch(
          `${API_URL}/api/packages/${packageId}/status`,
          {
            method: "PATCH",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ status: formData.status }),
          }
        );

        const statusResult = await statusResponse.json();

        if (!statusResponse.ok) {
          throw new Error(
            statusResult.message || "Unable to update package status"
          );
        }
      }

      toast.success("Package updated successfully!");
      router.push("/dashboard/manager/packages");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to update package"
      );
    } finally {
      setLoading(false);
    }
  };

  if (notFound) {
    return (
      <section className="create-package-page">
        <h2>Package not found</h2>
        <button
          type="button"
          className="manager-add-button"
          onClick={() => router.push("/dashboard/manager/packages")}
        >
          Back to Packages
        </button>
      </section>
    );
  }

  if (!formData) {
    return <p>Loading package...</p>;
  }

  return (
    <section className="create-package-page">
      <div className="dashboard-section-heading">
        <div>
          <h2>Edit Package</h2>
          <p>Update package details and its menu items.</p>
        </div>
      </div>

      <form className="create-package-form" onSubmit={handleSubmit}>
        <div className="package-form-group">
          <label htmlFor="edit-name">Package Name</label>
          <input
            id="edit-name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="package-form-group">
          <label htmlFor="edit-category">Category</label>
          <select
            id="edit-category"
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="Wedding">Wedding</option>
            <option value="Corporate">Corporate</option>
            <option value="Birthday">Birthday</option>
            <option value="Private Party">Private Party</option>
            <option value="Outdoor">Outdoor</option>
            <option value="Social Event">Social Event</option>
          </select>
        </div>

        <div className="package-form-group">
          <label htmlFor="edit-price">Price Per Person (৳)</label>
          <input
            id="edit-price"
            name="price"
            type="number"
            min="1"
            value={formData.price}
            onChange={handleChange}
            required
          />
        </div>

        <div className="package-form-group">
          <label htmlFor="edit-guests">Minimum Guests</label>
          <input
            id="edit-guests"
            name="minGuests"
            type="number"
            min="1"
            value={formData.minGuests}
            onChange={handleChange}
            required
          />
        </div>

        <div className="package-form-group">
          <label htmlFor="edit-status">Package Status</label>
          <select
            id="edit-status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div className="package-form-group package-description-group">
          <label htmlFor="edit-description">Package Description</label>
          <textarea
            id="edit-description"
            name="description"
            rows={4}
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <div className="package-form-group package-description-group">
          <label htmlFor="edit-image">Package Image URL</label>
          <input
            id="edit-image"
            name="image"
            type="url"
            value={formData.image || ""}
            onChange={handleChange}
          />
        </div>

        <div className="package-form-group package-description-group">
          <label htmlFor="edit-additional">Additional Information</label>
          <textarea
            id="edit-additional"
            name="additionalInfo"
            rows={3}
            value={formData.additionalInfo || ""}
            onChange={handleChange}
          />
        </div>

        <div className="package-form-group package-description-group">
          <h3 className="text-lg font-semibold">Package Menu Items</h3>

          {(formData.menuItems || []).map((item, index) => (
            <div
              key={item.id || index}
              className="mb-5 rounded-lg border border-gray-200 p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <h4 className="font-semibold">Menu Item {index + 1}</h4>

                <button
                  type="button"
                  onClick={() => removeMenuItem(index)}
                  className="text-sm font-medium text-red-600"
                >
                  Remove
                </button>
              </div>

              <div className="mb-3">
                <label>Item Name</label>
                <input
                  value={item.name}
                  onChange={(e) =>
                    handleMenuChange(index, "name", e.target.value)
                  }
                  required
                />
              </div>

              <div className="mb-3">
                <label>Food Category</label>
                <select
                  value={item.category}
                  onChange={(e) =>
                    handleMenuChange(index, "category", e.target.value)
                  }
                >
                  <option value="Main Course">Main Course</option>
                  <option value="Starter">Starter</option>
                  <option value="Dessert">Dessert</option>
                  <option value="Beverage">Beverage</option>
                  <option value="Salad">Salad</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="mb-3">
                <label>Item Description</label>
                <textarea
                  rows={2}
                  value={item.description}
                  onChange={(e) =>
                    handleMenuChange(index, "description", e.target.value)
                  }
                  required
                />
              </div>

              <div>
                <label>Item Image URL (Optional)</label>
                <input
                  type="url"
                  value={item.image || ""}
                  onChange={(e) =>
                    handleMenuChange(index, "image", e.target.value)
                  }
                />
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addMenuItem}
            className="manager-add-button"
          >
            + Add Menu Item
          </button>
        </div>

        <button
          type="submit"
          className="manager-add-button"
          disabled={loading}
        >
          {loading ? "Updating..." : "Update Package"}
        </button>
      </form>
    </section>
  );
}
