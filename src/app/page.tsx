
import Navbar from "@/components/Navbar";
import HomeBanner from "@/components/HomeBanner";
import Introduction from "@/components/Introduction";
import FeaturedPackages from "@/components/FeaturedPackages";
import WhyChooseUs from "@/components/WhyChooseUs";
import BookingCTA from "@/components/BookingCTA";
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
        <BookingCTA />
      </main>

      <Footer />
    </>
  );
};

export default Home;
