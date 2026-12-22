
import Navbar from "@/components/Navbar";
import HomeBanner from "@/components/HomeBanner";
import Introduction from "@/components/Introduction";
import FeaturedPackages from "@/components/FeaturedPackages";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <>
      <Navbar />

      <main>
        <HomeBanner />
        <Introduction />
        <FeaturedPackages />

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
                <p>Fresh ingredients and carefully crafted menus.</p>
              </div>

              <div>
                <span className="why-number">02</span>
                <h3>Professional Team</h3>
                <p>Dedicated people who care about every detail.</p>
              </div>

              <div>
                <span className="why-number">03</span>
                <h3>Personalized Service</h3>
                <p>Experiences designed around your celebration.</p>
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
