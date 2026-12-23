const ContactHero = () => {
  return (
    <section className="hero contact-hero">
      <div className="hero-overlay">
        <div className="container hero-content">
          <p className="hero-subtitle">
            WE WOULD LOVE TO HEAR FROM YOU
          </p>

          <h1>
            Let's Plan Your
            <br />
            <span>Special Event.</span>
          </h1>

          <p className="hero-description">
            Have an event coming up? Get in touch with our
            team and let's create a memorable catering
            experience together.
          </p>

          <div className="hero-actions">
            <a href="#contact-form" className="primary-button">
              Contact Our Team
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;