
const packages = [
  {
    name: "Wedding Catering",
    description:
      "Make your special day unforgettable with an elegant dining experience.",
    price: "From ৳1,200 / guest",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900",
  },
  {
    name: "Corporate Events",
    description:
      "Professional catering for meetings, conferences and business events.",
    price: "From ৳850 / guest",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=900",
  },
  {
    name: "Private Celebrations",
    description:
      "Beautiful food and memorable moments for your celebrations.",
    price: "From ৳950 / guest",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900",
  },
];

const FeaturedPackages = () => {
  return (
    <section className="packages-section" id="packages">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="section-label">OUR SERVICES</p>
            <h2>Curated for Every Occasion</h2>
          </div>

          <a href="/packages" className="view-all">
            View All Packages →
          </a>
        </div>

        <div className="package-grid">
          {packages.map((item) => (
            <article className="package-card" key={item.name}>
              <div className="package-image">
                <img src={item.image} alt={item.name} />
              </div>

              <div className="package-info">
                <h3>{item.name}</h3>

                <p>{item.description}</p>

                <div className="package-bottom">
                  <span>{item.price}</span>
                  <a href="/packages">Explore →</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedPackages;
