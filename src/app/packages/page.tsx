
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
  totalPackages: number;
  totalPages: number;
};

const API_URL = process.env.NEXT_PUBLIC_SERVER_URL;

const packageImages: Record<string, string> = {
  Wedding:
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900",
  Corporate:
    "https://images.unsplash.com/photo-1511578314322-379afb476865?w=900",
  Birthday:
    "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900",
  "Private Party":
    "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900",
  Outdoor:
    "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900",
  "Social Event":
    "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900",
};

const PackagesPage = () => {
  const [packages, setPackages] = useState<CateringPackage[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("newest");

  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        setLoading(true);

        const params = new URLSearchParams({
          search,
          category,
          sort,
          page: String(page),
          limit: "9",
        });

        if (minPrice) params.set("minPrice", minPrice);
        if (maxPrice) params.set("maxPrice", maxPrice);

        const response = await fetch(
          `${API_URL}/api/packages?${params.toString()}`
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Unable to load packages");
        }

        setPackages(result.data || []);
        setCategories(result.categories || []);
        setPagination(result.pagination || null);
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Unable to load packages"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, [search, category, minPrice, maxPrice, sort, page]);

  const resetFilters = () => {
    setSearch("");
    setCategory("");
    setMinPrice("");
    setMaxPrice("");
    setSort("newest");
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

            <div className="mb-8 grid grid-cols-1 gap-4 rounded-xl border border-[#e8e3d9] bg-white p-5 sm:grid-cols-2 lg:grid-cols-3">
              <input
                type="text"
                placeholder="Search packages..."
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#173D32]"
              />

              <select
                value={category}
                onChange={(event) => {
                  setCategory(event.target.value);
                  setPage(1);
                }}
                className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#173D32]"
              >
                <option value="">All Categories</option>
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <select
                value={sort}
                onChange={(event) => {
                  setSort(event.target.value);
                  setPage(1);
                }}
                className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#173D32]"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>

              <input
                type="number"
                min="0"
                placeholder="Minimum price"
                value={minPrice}
                onChange={(event) => {
                  setMinPrice(event.target.value);
                  setPage(1);
                }}
                className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#173D32]"
              />

              <input
                type="number"
                min="0"
                placeholder="Maximum price"
                value={maxPrice}
                onChange={(event) => {
                  setMaxPrice(event.target.value);
                  setPage(1);
                }}
                className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#173D32]"
              />

              <button
                type="button"
                onClick={resetFilters}
                className="rounded-lg border border-[#173D32] px-4 py-3 font-medium text-[#173D32] transition hover:bg-[#173D32] hover:text-white"
              >
                Reset Filters
              </button>
            </div>

            {loading ? (
              <p className="py-10 text-center">
                Loading catering packages...
              </p>
            ) : packages.length === 0 ? (
              <div className="py-10 text-center">
                <p>No catering packages match your search.</p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 font-semibold text-[#173D32] underline"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <>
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
                            ৳{item.price.toLocaleString("en-BD")} / guest
                          </span>

                          <Link href={`/packages/${item.id}`}>
                            View Details →
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {pagination && pagination.totalPages > 1 && (
                  <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      disabled={page <= 1}
                      onClick={() => setPage((current) => current - 1)}
                      className="rounded-lg border border-[#173D32] px-4 py-2 text-[#173D32] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Previous
                    </button>

                    <span className="text-sm text-gray-600">
                      Page {pagination.currentPage} of {pagination.totalPages}
                    </span>

                    <button
                      type="button"
                      disabled={page >= pagination.totalPages}
                      onClick={() => setPage((current) => current + 1)}
                      className="rounded-lg border border-[#173D32] px-4 py-2 text-[#173D32] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                )}

                {pagination && (
                  <p className="mt-4 text-center text-sm text-gray-500">
                    Showing {packages.length} of {pagination.totalPackages}{" "}
                    packages
                  </p>
                )}
              </>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default PackagesPage;