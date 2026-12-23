
"use client";

import Link from "next/link";

const ManagerPackages = () => {
  const packages = [
    {
      id: "wedding",
      name: "Luxury Wedding",
      category: "Wedding",
      price: "৳1,200",
      guests: "Minimum 100",
      status: "Active",
    },
    {
      id: "corporate",
      name: "Corporate Catering",
      category: "Corporate",
      price: "৳800",
      guests: "Minimum 30",
      status: "Active",
    },
    {
      id: "birthday",
      name: "Birthday Party",
      category: "Birthday",
      price: "৳650",
      guests: "Minimum 20",
      status: "Active",
    },
    {
      id: "outdoor",
      name: "Outdoor Catering",
      category: "Outdoor",
      price: "৳900",
      guests: "Minimum 50",
      status: "Inactive",
    },
  ];

  return (
    <section className="manager-packages-page">
      <div className="dashboard-section-heading">
        <div>
          <h2>My Packages</h2>
          <p>Manage your catering packages and pricing.</p>
        </div>

        <Link
          href="/dashboard/manager/packages/create"
          className="manager-add-button"
        >
          + Create Package
        </Link>
      </div>

      <div className="manager-packages-grid">
        {packages.map((item) => (
          <div className="manager-package-card" key={item.id}>
            <div className="manager-package-top">
              <span>{item.category}</span>

              <span
                className={`manager-package-status ${item.status.toLowerCase()}`}
              >
                {item.status}
              </span>
            </div>

            <h3>{item.name}</h3>
            <h4>
              {item.price}
              <small> / person</small>
            </h4>

            <p>{item.guests}</p>

            <div className="manager-package-actions">
              <Link href={`/dashboard/manager/packages/${item.id}/edit`}>
                Edit Package
              </Link>

              <button type="button" disabled>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ManagerPackages;
