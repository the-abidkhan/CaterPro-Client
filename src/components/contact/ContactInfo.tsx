
const ContactInfo = () => {
  return (
    <section className="contact-info-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="section-label">GET IN TOUCH</p>
            <h2>We Are Here to Help.</h2>
          </div>
        </div>

        <div className="contact-info-grid">
          <div className="contact-info-card">
            <span>01</span>
            <h3>Our Location</h3>
            <p>Narayanganj, Bangladesh</p>
          </div>

          <div className="contact-info-card">
            <span>02</span>
            <h3>Email Address</h3>
            <p>
              <a href="mailto:theabidkhan.me@gmail.com">
                theabidkhan.me@gmail.com
              </a>
            </p>
          </div>

          <div className="contact-info-card">
            <span>03</span>
            <h3>Phone Number</h3>
            <p>
              <a href="tel:+8801819282166">
                01819282166
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
