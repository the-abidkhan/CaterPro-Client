
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const packages = [
  {
    id: "wedding",
    name: "Wedding Catering",
    category: "WEDDINGS",
    description:
      "Make your special day unforgettable with an elegant dining experience and carefully crafted menus.",
    price: "৳1,200",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900",
  },
  {
    id: "corporate",
    name: "Corporate Events",
    category: "CORPORATE",
    description:
      "Professional catering solutions for business meetings, conferences and corporate celebrations.",
    price: "৳850",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=900",
  },
  {
    id: "private",
    name: "Private Celebrations",
    category: "CELEBRATIONS",
    description:
      "Celebrate birthdays, anniversaries and special moments with delicious food and great service.",
    price: "৳950",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900",
  },
  {
    id: "birthday",
    name: "Birthday Parties",
    category: "PARTIES",
    description:
      "Bring your birthday celebration to life with a delightful menu for family and friends.",
    price: "৳750",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900",
  },
  {
    id: "outdoor",
    name: "Outdoor Catering",
    category: "OUTDOOR",
    description:
      "Enjoy memorable outdoor dining experiences with fresh food and professional service.",
    price: "৳1,000",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900",
  },
  {
    id: "social",
    name: "Social Gatherings",
    category: "GATHERINGS",
    description:
      "Perfect catering arrangements for reunions, family gatherings and friendly get-togethers.",
    price: "৳900",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900",
  },
];

const PackagesPage = () => {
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

            <div className="package-grid">
              {packages.map((item) => (
                <article className="package-card" key={item.id}>
                  <div className="package-image">
                    <img src={item.image} alt={item.name} />
                  </div>

                  <div className="package-info">
                    <span className="section-label">
                      {item.category}
                    </span>

                    <h3>{item.name}</h3>

                    <p>{item.description}</p>

                    <div className="package-bottom">
                      <span>From {item.price} / guest</span>
                      <a href={`/packages/${item.id}`}>
                        View Details →
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default PackagesPage;
