const AboutHero = () => {
  return (
    <section className="hero about-hero">
      <div className="hero-overlay">
        <div className="container hero-content">
          <p className="hero-subtitle">
            OUR STORY · OUR PASSION
          </p>

          <h1>
            Serving Moments,
            <br />
            <span>Creating Memories.</span>
          </h1>

          <p className="hero-description">
            We bring people together through exceptional food,
            thoughtful hospitality and unforgettable catering
            experiences.
          </p>

          <div className="hero-actions">
            <a href="/packages" className="primary-button">
              Explore Our Packages
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;