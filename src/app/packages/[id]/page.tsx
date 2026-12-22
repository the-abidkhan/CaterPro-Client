
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const packages = [
  {
    id: "wedding",
    name: "Wedding Catering",
    category: "WEDDINGS",
    description:
      "Make your special day unforgettable with an elegant dining experience. Our wedding catering service brings delicious food, beautiful presentation and professional hospitality to your celebration.",
    price: "৳1,200",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200",
    features: [
      "Customized wedding menu",
      "Professional catering team",
      "Elegant food presentation",
      "Guest dining arrangements",
    ],
  },
  {
    id: "corporate",
    name: "Corporate Events",
    category: "CORPORATE",
    description:
      "Professional catering solutions for business meetings, conferences and corporate celebrations.",
    price: "৳850",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=1200",
    features: [
      "Business lunch and dinner",
      "Professional food service",
      "Flexible menu options",
      "Corporate event arrangements",
    ],
  },
  {
    id: "private",
    name: "Private Celebrations",
    category: "CELEBRATIONS",
    description:
      "Celebrate birthdays, anniversaries and special moments with delicious food and thoughtful service.",
    price: "৳950",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200",
    features: [
      "Personalized menu",
      "Freshly prepared food",
      "Friendly service team",
      "Flexible event arrangements",
    ],
  },
  {
    id: "birthday",
    name: "Birthday Parties",
    category: "PARTIES",
    description:
      "Bring your birthday celebration to life with a delightful menu for family and friends.",
    price: "৳750",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1200",
    features: [
      "Birthday party menu",
      "Snacks and main courses",
      "Dessert arrangements",
      "Flexible guest options",
    ],
  },
  {
    id: "outdoor",
    name: "Outdoor Catering",
    category: "OUTDOOR",
    description:
      "Enjoy memorable outdoor dining experiences with fresh food and professional service.",
    price: "৳1,000",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200",
    features: [
      "Outdoor food arrangements",
      "On-site catering service",
      "Custom menu selection",
      "Professional serving team",
    ],
  },
  {
    id: "social",
    name: "Social Gatherings",
    category: "GATHERINGS",
    description:
      "Perfect catering arrangements for reunions, family gatherings and friendly get-togethers.",
    price: "৳900",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200",
    features: [
      "Family-style dining",
      "Customized food menu",
      "Fresh ingredients",
      "Convenient event service",
    ],
  },
];

type PackageDetailsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

const PackageDetailsPage = async ({
  params,
}: PackageDetailsPageProps) => {
  const { id } = await params;

  const selectedPackage = packages.find(
    (item) => item.id === id
  );

  if (!selectedPackage) {
    notFound();
  }

  return (
    <>
      <Navbar />

      <main>
        <section className="packages-section">
          <div className="container">
            <Link href="/packages" className="view-all">
              ← Back to Packages
            </Link>

            <div className="package-card" style={{ marginTop: "30px" }}>
              <div className="package-image">
                <img
                  src={selectedPackage.image}
                  alt={selectedPackage.name}
                  style={{
                    width: "100%",
                    height: "450px",
                    objectFit: "cover",
                  }}
                />
              </div>

              <div className="package-info">
                <p className="section-label">
                  {selectedPackage.category}
                </p>

                <h2>{selectedPackage.name}</h2>

                <p>{selectedPackage.description}</p>

                <h3 style={{ marginTop: "24px" }}>
                  Package Highlights
                </h3>

                <ul style={{ marginTop: "16px", paddingLeft: "20px" }}>
                  {selectedPackage.features.map((feature) => (
                    <li
                      key={feature}
                      style={{ marginBottom: "10px" }}
                    >
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="package-bottom" style={{ marginTop: "30px" }}>
                  <strong>
                    From {selectedPackage.price} / guest
                  </strong>

                  <Link href="/contact" className="primary-button">
                    Enquire Now
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default PackageDetailsPage;
