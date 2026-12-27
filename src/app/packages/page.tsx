
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import toast from "react-hot-toast";

type CateringPackage = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  minGuests: number;
  image?: string;
};

type Pagination = {
  currentPage: number;
  limit: number;
  total: number;
  totalPages: number;
};

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

const packageImages: Record<string, string> = {
  Wedding: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900",
  Corporate: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=900",
  Birthday: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900",
  "Private Party": "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900",
  Outdoor: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900",
  "Social Event": "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900",
};

const PackagesPage = () => {
  const [packages, setPackages] = useState<CateringPackage[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [pagination, setPagination] = useState<Pagination>({
    currentPage: 1,
    limit: 9,
    total: 0,
    totalPages: 0,
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      const fetchPackages = async () => {
        setLoading(true);

        try {
          const params = new URLSearchParams({
            search,
            category,
            sort,
            page: String(page),
            limit: "9",
          });

          const response = await fetch(
            `${API_URL}/api/packages?${params.toString()}`
          );

          const result = await response.json();

          if (!response.ok || !result.success) {
            throw new Error(result.message || "Unable to load packages");
          }

          setPackages(result.data || []);
          setCategories(result.categories || []);
          setPagination(
            result.pagination || {
              currentPage: 1,
              limit: 9,
              total: 0,
              totalPages: 0,
            }
          );
        } catch (error) {
          toast.error(
            error instanceof Error
              ? error.message
              : "Unable to load packages"
          );
        } finally {
          setLoading(false);
        }
      };

      fetchPackages();
    }, 300);

    return () => clearTimeout(timer);
  }, [search, category, sort, page]);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleCategoryChange = (value: string) => {
    setCategory(value);
    setPage(1);
  };

  const handleSortChange = (value: string) => {
    setSort(value);
    setPage(1);
  };

  return (
    <>
      <Navbar />

      <main>
        <section className="packages-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="section-label">EXPLORE OUR COLLECTION</p>
                <h2>Our Catering Packages</h2>
                <p>
                  Thoughtfully curated catering experiences for every
                  occasion and celebration.
                </p>
              </div>
            </div>

            <div className="mb-8 grid grid-cols-1 gap-4 rounded-xl border border-[#e8e3d9] bg-white p-5 shadow-sm md:grid-cols-3">
              <div>
                <label
                  htmlFor="package-search"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Search Packages
                </label>
                <input
                  id="package-search"
                  type="text"
                  value={search}
                  onChange={(event) =>
                    handleSearchChange(event.target.value)
                  }
                  placeholder="Search by package name..."
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#173D32]"
                />
              </div>

              <div>
                <label
                  htmlFor="package-category"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Category
                </label>
                <select
                  id="package-category"
                  value={category}
                  onChange={(event) =>
                    handleCategoryChange(event.target.value)
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#173D32]"
                >
                  <option value="">All Categories</option>
                  {categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="package-sort"
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  Sort Packages
                </label>
                <select
                  id="package-sort"
                  value={sort}
                  onChange={(event) =>
                    handleSortChange(event.target.value)
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-[#173D32]"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="name">Name: A to Z</option>
                </select>
              </div>
            </div>

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-gray-600">
                {pagination.total} packages found
              </p>
              {loading && (
                <p className="text-sm text-[#173D32]">
                  Loading packages...
                </p>
              )}
            </div>

            {loading ? (
              <p className="py-10 text-center text-gray-500">
                Loading catering packages...
              </p>
            ) : packages.length === 0 ? (
              <div className="rounded-xl border border-[#e8e3d9] bg-white py-12 text-center">
                <h3 className="text-xl font-semibold text-[#173D32]">
                  No Packages Found
                </h3>
                <p className="mt-2 text-gray-500">
                  Try changing your search or category filter.
                </p>
                <button
                  onClick={() => {
                    setSearch("");
                    setCategory("");
                    setSort("newest");
                    setPage(1);
                  }}
                  className="mt-5 rounded-lg bg-[#173D32] px-5 py-2.5 text-white hover:bg-[#245747]"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="package-grid">
                {packages.map((item) => (
                  <article className="package-card" key={item.id}>
                    <div className="package-image">
                      <img
                        src={
                          item.image ||
                          packageImages[item.category] ||
                          packageImages.Wedding
                        }
                        alt={item.name}
                      />
                    </div>

                    <div className="package-info">
                      <span className="section-label">
                        {item.category.toUpperCase()}
                      </span>

                      <h3>{item.name}</h3>
                      <p>{item.description}</p>

                      <p className="mt-2 text-sm text-gray-500">
                        Minimum {item.minGuests} guests
                      </p>

                      <div className="package-bottom">
                        <span>
                          From ৳{item.price.toLocaleString("en-BD")} / guest
                        </span>

                        <Link href={`/packages/${item.id}`}>
                          View Details →
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {!loading && pagination.totalPages > 1 && (
              <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={() => setPage((current) => current - 1)}
                  disabled={page <= 1}
                  className="rounded-lg border border-[#173D32] px-4 py-2 text-sm font-medium text-[#173D32] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Previous
                </button>

                <span className="text-sm font-medium text-gray-700">
                  Page {pagination.currentPage} of {pagination.totalPages}
                </span>

                <button
                  onClick={() => setPage((current) => current + 1)}
                  disabled={page >= pagination.totalPages}
                  className="rounded-lg border border-[#173D32] px-4 py-2 text-sm font-medium text-[#173D32] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default PackagesPage;
