
import Navbar from "@/components/Navbar";
import HomeBanner from "@/components/HomeBanner";
import Introduction from "@/components/Introduction";
import FeaturedPackages from "@/components/FeaturedPackages";
import WhyChooseUs from "@/components/WhyChooseUs";
import Footer from "@/components/Footer";

const Home = () => {
  return (
    <>
      <Navbar />

      <main>
        <HomeBanner />
        <Introduction />
        <FeaturedPackages />
        <WhyChooseUs />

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
