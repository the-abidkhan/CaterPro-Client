"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

type CateringPackage = {
  id: string;
  name: string;
  category: string;
  price: number;
  minGuests: number;
  description: string;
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
          setFormData(selectedPackage);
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

    setFormData((previousData) =>
      previousData
        ? {
            ...previousData,
            [name]:
              name === "price" || name === "minGuests"
                ? Number(value)
                : value,
          }
        : null
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData) return;

    try {
      setLoading(true);

      const response = await fetch(
        `${API_URL}/api/packages/${packageId}`,
        {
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
          }),
        }
      );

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
          <p>Update your catering package information.</p>
        </div>
      </div>

      <form className="create-package-form" onSubmit={handleSubmit}>
        <div className="package-form-group">
          <label htmlFor="edit-name">Package Name</label>
          <input
            id="edit-name"
            name="name"
            type="text"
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
            rows={5}
            value={formData.description}
            onChange={handleChange}
            required
          />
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