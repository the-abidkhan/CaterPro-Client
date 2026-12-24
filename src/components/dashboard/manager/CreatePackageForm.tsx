"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

const CreatePackageForm = () => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    category: "Wedding",
    price: "",
    minGuests: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);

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

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch(`${API_URL}/api/packages`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          id: `CP-${Date.now()}`,
          name: formData.name.trim(),
          category: formData.category,
          price: Number(formData.price),
          minGuests: Number(formData.minGuests),
          description: formData.description.trim(),
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to create package");
      }

      toast.success("Package created successfully!");
      router.push("/dashboard/manager/packages");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Unable to create package"
      );
    } finally {
      setLoading(false);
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

        <button
          type="submit"
          className="manager-add-button"
          disabled={loading}
        >
          {loading ? "Creating..." : "Create Package"}
        </button>
      </form>
    </section>
  );
};

export default CreatePackageForm;