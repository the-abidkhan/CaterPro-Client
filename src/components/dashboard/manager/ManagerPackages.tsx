
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import {
  CateringPackage,
  getStoredPackages,
  savePackages,
} from "@/data/cateringPackages";

const ManagerPackages = () => {
  const [packages, setPackages] = useState<CateringPackage[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    setPackages(getStoredPackages());
    setIsLoaded(true);
  }, []);

  const handleDelete = (packageId: string) => {
    try {
      const updatedPackages = packages.filter(
        (item) => item.id !== packageId
      );

      savePackages(updatedPackages);
      setPackages(updatedPackages);
      setDeleteId(null);

      toast.success("Package deleted successfully!");
    } catch {
      toast.error("Unable to delete package.");
    }
  };

  if (!isLoaded) {
    return <p>Loading packages...</p>;
  }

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

      {packages.length === 0 ? (
        <div className="manager-package-empty">
          <h3>No Packages Yet</h3>
          <p>Create your first catering package to get started.</p>
        </div>
      ) : (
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
                ৳{item.price.toLocaleString()}
                <small> / person</small>
              </h4>

              <p>Minimum {item.minGuests} Guests</p>

              <div className="manager-package-actions">
                <Link
                  href={`/dashboard/manager/packages/${item.id}/edit`}
                >
                  Edit Package
                </Link>

                <button
                  type="button"
                  className="manager-delete-button"
                  onClick={() =>
                    setDeleteId(
                      deleteId === item.id ? null : item.id
                    )
                  }
                >
                  Delete
                </button>
              </div>

              {deleteId === item.id && (
                <div className="manager-delete-confirm">
                  <div className="manager-delete-message">
                    <span className="manager-delete-icon">!</span>

                    <div>
                      <h4>Delete this package?</h4>
                      <p>
                        This action cannot be undone. Are you sure?
                      </p>
                    </div>
                  </div>

                  <div className="manager-delete-confirm-actions">
                    <button
                      type="button"
                      className="manager-confirm-delete"
                      onClick={() => handleDelete(item.id)}
                    >
                      Yes, Delete
                    </button>

                    <button
                      type="button"
                      className="manager-cancel-delete"
                      onClick={() => setDeleteId(null)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ManagerPackages;
