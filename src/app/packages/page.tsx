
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
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPackages = async () => {
      try {
        const response = await fetch(`${API_URL}/api/packages`);
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Unable to load packages");
        }

        setPackages(result.data || []);
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Unable to load packages"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPackages();
  }, []);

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

            {loading ? (
              <p>Loading catering packages...</p>
            ) : packages.length === 0 ? (
              <p>No catering packages are currently available.</p>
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
                          From ৳{item.price.toLocaleString()} / guest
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
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default PackagesPage;
