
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
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const priceRangeInvalid =
    minPrice !== "" &&
    maxPrice !== "" &&
    Number(minPrice) > Number(maxPrice);

  useEffect(() => {
    if (priceRangeInvalid) {
      setLoading(false);
      return;
    }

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

          if (minPrice !== "") params.set("minPrice", minPrice);
          if (maxPrice !== "") params.set("maxPrice", maxPrice);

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
  }, [search, category, minPrice, maxPrice, sort, page, priceRangeInvalid]);

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setMinPrice("");
    setMaxPrice("");
    setSort("newest");
    setPage(1);
  };

  const hasActiveFilters =
    search !== "" ||
    category !== "" ||
    minPrice !== "" ||
    maxPrice !== "" ||
    sort !== "newest";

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

            {/* PACKAGE FILTER SECTION */}
            <section className="package-filter-panel">
              <div className="package-filter-header">
                <div>
                  <span className="package-filter-eyebrow">
                    FIND YOUR PERFECT PACKAGE
                  </span>
                  <h3>Explore & Filter Packages</h3>
                  <p>
                    Customize your search to find the right catering experience.
                  </p>
                </div>

                <div className="package-filter-icon">
                  <span>☷</span>
                </div>
              </div>

              <div className="package-filter-grid">
                <div className="package-filter-field package-search-field">
                  <label htmlFor="package-search">
                    Search Packages
                  </label>

                  <div className="package-filter-input-wrapper">
                    <span className="package-filter-input-icon">⌕</span>
                    <input
                      id="package-search"
                      type="text"
                      value={search}
                      onChange={(event) => {
                        setSearch(event.target.value);
                        setPage(1);
                      }}
                      placeholder="Search by package name..."
                    />
                  </div>
                </div>

                <div className="package-filter-field">
                  <label htmlFor="package-category">
                    Category
                  </label>

                  <select
                    id="package-category"
                    value={category}
                    onChange={(event) => {
                      setCategory(event.target.value);
                      setPage(1);
                    }}
                  >
                    <option value="">All Categories</option>
                    {categories.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="package-filter-field">
                  <label htmlFor="package-sort">
                    Sort Packages
                  </label>

                  <select
                    id="package-sort"
                    value={sort}
                    onChange={(event) => {
                      setSort(event.target.value);
                      setPage(1);
                    }}
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="name">Name: A to Z</option>
                  </select>
                </div>

                <div className="package-filter-field">
                  <label htmlFor="min-price">
                    Minimum Price (৳)
                  </label>

                  <input
                    id="min-price"
                    type="number"
                    min="0"
                    value={minPrice}
                    onChange={(event) => {
                      setMinPrice(event.target.value);
                      setPage(1);
                    }}
                    placeholder="Minimum price"
                  />
                </div>

                <div className="package-filter-field">
                  <label htmlFor="max-price">
                    Maximum Price (৳)
                  </label>

                  <input
                    id="max-price"
                    type="number"
                    min="0"
                    value={maxPrice}
                    onChange={(event) => {
                      setMaxPrice(event.target.value);
                      setPage(1);
                    }}
                    placeholder="Maximum price"
                  />
                </div>

                <div className="package-filter-actions">
                  <button
                    type="button"
                    onClick={clearFilters}
                    disabled={!hasActiveFilters}
                    className="package-filter-clear-button"
                  >
                    <span>↺</span>
                    Clear All Filters
                  </button>
                </div>
              </div>

              <div className="package-filter-footer">
                <span>
                  <span className="package-filter-status-dot" />
                  Refine your results using the filters above.
                </span>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="package-filter-reset-link"
                  >
                    Reset filters
                  </button>
                )}
              </div>
            </section>

            {priceRangeInvalid && (
              <p className="package-price-error">
                Minimum price cannot be greater than maximum price.
              </p>
            )}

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

            {priceRangeInvalid ? (
              <p className="py-10 text-center text-gray-500">
                Please correct the price range.
              </p>
            ) : loading ? (
              <p className="py-10 text-center text-gray-500">
                Loading catering packages...
              </p>
            ) : packages.length === 0 ? (
              <div className="rounded-xl border border-[#e8e3d9] bg-white py-12 text-center">
                <h3 className="text-xl font-semibold text-[#173D32]">
                  No Packages Found
                </h3>
                <p className="mt-2 text-gray-500">
                  Try changing your search or filters.
                </p>
                <button
                  onClick={clearFilters}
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

            {!loading && !priceRangeInvalid && pagination.totalPages > 1 && (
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
