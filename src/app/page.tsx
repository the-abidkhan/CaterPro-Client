
import Navbar from "@/components/Navbar";
import HomeBanner from "@/components/HomeBanner";
import Footer from "@/components/Footer";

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

const Home = () => {
  return (
    <>
      <Navbar />

      <main>
        <HomeBanner />

        {/* Introduction */}
        <section className="intro-section" id="about">
          <div className="container intro-content">
            <p className="section-label">THE ART OF HOSPITALITY</p>

            <h2>
              Creating Moments
              <br />
              <span>Worth Remembering.</span>
            </h2>

            <p>
              At CaterPro, we believe great food brings people together.
              Our team combines culinary creativity, fresh ingredients
              and thoughtful service to make every event extraordinary.
            </p>
          </div>
        </section>

        {/* Catering Packages */}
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

        {/* Why Choose CaterPro */}
        <section className="why-section">
          <div className="container why-content">
            <p className="section-label">WHY CATERPRO</p>

            <h2>
              More Than Food.
              <br />
              <span>An Experience.</span>
            </h2>

            <div className="why-grid">
              <div>
                <span className="why-number">01</span>
                <h3>Exceptional Quality</h3>
                <p>
                  Fresh ingredients and carefully crafted menus.
                </p>
              </div>

              <div>
                <span className="why-number">02</span>
                <h3>Professional Team</h3>
                <p>
                  Dedicated people who care about every detail.
                </p>
              </div>

              <div>
                <span className="why-number">03</span>
                <h3>Personalized Service</h3>
                <p>
                  Experiences designed around your celebration.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Booking CTA */}
        <section className="booking-section" id="contact">
          <div className="container booking-content">
            <p className="section-label">LET'S MAKE IT SPECIAL</p>

            <h2>Your Celebration Starts Here.</h2>

            <p>
              Tell us about your event. Let's create something
              unforgettable together.
            </p>

            <a href="/contact" className="primary-button">
              Get in Touch
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
};

export default Home;
