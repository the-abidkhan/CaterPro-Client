
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  CateringPackage,
  getStoredPackages,
  savePackages,
} from "@/data/cateringPackages";

type EditPackageFormProps = {
  packageId: string;
};

export default function EditPackageForm({
  packageId,
}: EditPackageFormProps) {
  const router = useRouter();

  const [formData, setFormData] = useState<CateringPackage | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const packages = getStoredPackages();
    const selectedPackage = packages.find(
      (item) => item.id === packageId
    );

    if (selectedPackage) {
      setFormData(selectedPackage);
    } else {
      setNotFound(true);
    }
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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData) return;

    try {
      const packages = getStoredPackages();

      const updatedPackages = packages.map((item) =>
        item.id === packageId ? formData : item
      );

      savePackages(updatedPackages);

      toast.success("Package updated successfully!");
      router.push("/dashboard/manager/packages");
    } catch {
      toast.error("Unable to update package.");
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

        <button type="submit" className="manager-add-button">
          Update Package
        </button>
      </form>
    </section>
  );
}
