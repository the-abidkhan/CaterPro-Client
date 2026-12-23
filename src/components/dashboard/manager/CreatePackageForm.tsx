"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  CateringPackage,
  getStoredPackages,
  savePackages,
} from "@/data/cateringPackages";

const CreatePackageForm = () => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    category: "Wedding",
    price: "",
    minGuests: "",
    description: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const newPackage: CateringPackage = {
        id: Date.now().toString(),
        name: formData.name.trim(),
        category: formData.category,
        price: Number(formData.price),
        minGuests: Number(formData.minGuests),
        description: formData.description.trim(),
        status: "Active",
      };

      const packages = getStoredPackages();

      savePackages([...packages, newPackage]);

      toast.success("Package created successfully!");

      router.push("/dashboard/manager/packages");
    } catch {
      toast.error("Unable to create package.");
    }
  };

  return (
    <section className="create-package-page">
      <div className="dashboard-section-heading">
        <div>
          <h2>Create Package</h2>
          <p>Add a new catering package to your business.</p>
        </div>
      </div>

      <form className="create-package-form" onSubmit={handleSubmit}>
        <div className="package-form-group">
          <label htmlFor="name">Package Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Example: Luxury Wedding"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="package-form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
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
          <label htmlFor="price">Price Per Person (৳)</label>
          <input
            id="price"
            name="price"
            type="number"
            min="1"
            placeholder="Example: 1200"
            value={formData.price}
            onChange={handleChange}
            required
          />
        </div>

        <div className="package-form-group">
          <label htmlFor="minGuests">Minimum Guests</label>
          <input
            id="minGuests"
            name="minGuests"
            type="number"
            min="1"
            placeholder="Example: 100"
            value={formData.minGuests}
            onChange={handleChange}
            required
          />
        </div>

        <div className="package-form-group package-description-group">
          <label htmlFor="description">Package Description</label>
          <textarea
            id="description"
            name="description"
            rows={5}
            placeholder="Describe your catering package..."
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="manager-add-button">
          Create Package
        </button>
      </form>
    </section>
  );
};

export default CreatePackageForm;