
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

type MenuItem = {
  id: string;
  name: string;
  image: string;
  description: string;
  category: string;
};

const CreatePackageForm = () => {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: "",
    category: "Wedding",
    price: "",
    minGuests: "",
    description: "",
    image: "",
    additionalInfo: "",
  });

  const [menuItems, setMenuItems] = useState<MenuItem[]>([
    {
      id: `${Date.now()}`,
      name: "",
      image: "",
      description: "",
      category: "Main Course",
    },
  ]);

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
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
    setMenuItems((previous) => [
      ...previous,
      {
        id: `${Date.now()}-${previous.length}`,
        name: "",
        image: "",
        description: "",
        category: "Main Course",
      },
    ]);
  };

  const removeMenuItem = (index: number) => {
    setMenuItems((previous) =>
      previous.filter((_, itemIndex) => itemIndex !== index)
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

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
          image: formData.image.trim(),
          additionalInfo: formData.additionalInfo.trim(),
          menuItems: menuItems.map((item) => ({
            ...item,
            name: item.name.trim(),
            description: item.description.trim(),
            category: item.category.trim(),
            image: item.image.trim(),
          })),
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
      <div className="create-package-heading">
        <div>
          <span className="create-package-eyebrow">PACKAGE MANAGEMENT</span>
          <h2>Create New Package</h2>
          <p>
            Build a catering package with pricing, event details and menu items.
          </p>
        </div>
      </div>

      <form className="create-package-form" onSubmit={handleSubmit}>
        <div className="create-package-section">
          <div className="create-package-section-heading">
            <span className="create-package-section-number">01</span>
            <div>
              <h3>Basic Information</h3>
              <p>Enter the main details of your catering package.</p>
            </div>
          </div>

          <div className="package-form-grid">
            <div className="package-form-group">
              <label htmlFor="name">Package Name *</label>
              <input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Example: Luxury Wedding"
                required
              />
            </div>

            <div className="package-form-group">
              <label htmlFor="category">Event Category *</label>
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
              <label htmlFor="price">Price Per Person (৳) *</label>
              <input
                id="price"
                name="price"
                type="number"
                min="1"
                value={formData.price}
                onChange={handleChange}
                placeholder="Example: 1200"
                required
              />
            </div>

            <div className="package-form-group">
              <label htmlFor="minGuests">Minimum Guests *</label>
              <input
                id="minGuests"
                name="minGuests"
                type="number"
                min="1"
                value={formData.minGuests}
                onChange={handleChange}
                placeholder="Example: 50"
                required
              />
            </div>
          </div>
        </div>

        <div className="create-package-section">
          <div className="create-package-section-heading">
            <span className="create-package-section-number">02</span>
            <div>
              <h3>Package Details</h3>
              <p>Describe your package and provide optional information.</p>
            </div>
          </div>

          <div className="package-form-group">
            <label htmlFor="description">Package Description *</label>
            <textarea
              id="description"
              name="description"
              rows={4}
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe what makes this package special..."
              required
            />
          </div>

          <div className="package-form-group">
            <label htmlFor="image">Package Image URL</label>
            <input
              id="image"
              name="image"
              type="url"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://example.com/package.jpg"
            />
            <small>Optional. Provide a publicly accessible image URL.</small>
          </div>

          <div className="package-form-group">
            <label htmlFor="additionalInfo">Additional Information</label>
            <textarea
              id="additionalInfo"
              name="additionalInfo"
              rows={3}
              value={formData.additionalInfo}
              onChange={handleChange}
              placeholder="Serving details, facilities, terms..."
            />
          </div>
        </div>

        <div className="create-package-section">
          <div className="create-package-section-heading">
            <span className="create-package-section-number">03</span>
            <div>
              <h3>Package Menu</h3>
              <p>
                Add the food items included in this catering package.
              </p>
            </div>
          </div>

          <div className="create-package-menu-list">
            {menuItems.map((item, index) => (
              <div key={item.id} className="create-package-menu-card">
                <div className="create-package-menu-heading">
                  <div>
                    <span>MENU ITEM {String(index + 1).padStart(2, "0")}</span>
                    <h4>{item.name || "New Menu Item"}</h4>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeMenuItem(index)}
                    disabled={menuItems.length === 1 || loading}
                    className="create-package-remove-button"
                  >
                    Remove
                  </button>
                </div>

                <div className="package-form-grid">
                  <div className="package-form-group">
                    <label htmlFor={`menu-name-${item.id}`}>
                      Item Name *
                    </label>
                    <input
                      id={`menu-name-${item.id}`}
                      value={item.name}
                      onChange={(e) =>
                        handleMenuChange(index, "name", e.target.value)
                      }
                      placeholder="Example: Chicken Roast"
                      required
                    />
                  </div>

                  <div className="package-form-group">
                    <label htmlFor={`menu-category-${item.id}`}>
                      Food Category *
                    </label>
                    <select
                      id={`menu-category-${item.id}`}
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

                  <div className="package-form-group package-form-full">
                    <label htmlFor={`menu-description-${item.id}`}>
                      Item Description *
                    </label>
                    <textarea
                      id={`menu-description-${item.id}`}
                      rows={2}
                      value={item.description}
                      onChange={(e) =>
                        handleMenuChange(index, "description", e.target.value)
                      }
                      placeholder="Describe this food item..."
                      required
                    />
                  </div>

                  <div className="package-form-group package-form-full">
                    <label htmlFor={`menu-image-${item.id}`}>
                      Item Image URL
                    </label>
                    <input
                      id={`menu-image-${item.id}`}
                      type="url"
                      value={item.image}
                      onChange={(e) =>
                        handleMenuChange(index, "image", e.target.value)
                      }
                      placeholder="https://example.com/food.jpg"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={addMenuItem}
            className="create-package-add-menu-button"
            disabled={loading}
          >
            <span>+</span>
            Add Another Menu Item
          </button>
        </div>

        <div className="create-package-submit-area">
          <p>
            Make sure all required information is correct before publishing.
          </p>

          <button
            type="submit"
            className="create-package-submit-button"
            disabled={loading}
          >
            {loading ? "Creating Package..." : "Create Package"}
            {!loading && <span>→</span>}
          </button>
        </div>
      </form>
    </section>
  );
};

export default CreatePackageForm;
