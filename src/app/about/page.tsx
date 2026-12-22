
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import AboutHero from "@/components/about/AboutHero";
import OurStory from "@/components/about/OurStory";
import MissionVision from "@/components/about/MissionVision";
import AboutCTA from "@/components/about/AboutCTA";

const AboutPage = () => {
  return (
    <>
      <Navbar />

      <main>
        <AboutHero />
        <OurStory />
        <MissionVision />
        <AboutCTA />
      </main>

      <Footer />
    </>
  );
};

export default AboutPage;
