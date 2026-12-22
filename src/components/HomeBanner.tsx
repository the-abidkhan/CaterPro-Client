
const HomeBanner = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-overlay">
        <div className="container hero-content">
          <p className="hero-subtitle">
            EXCEPTIONAL FOOD · UNFORGETTABLE MOMENTS
          </p>

          <h1>
            Every Occasion
            <br />
            Deserves <span>Elegance.</span>
          </h1>

          <p className="hero-description">
            From intimate gatherings to grand celebrations, we bring
            extraordinary culinary experiences to your special moments.
          </p>

          <div className="hero-actions">
            <a href="/packages" className="primary-button">
              Explore Our Packages
            </a>

            <a href="/about" className="secondary-button">
              Discover CaterPro
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeBanner;
