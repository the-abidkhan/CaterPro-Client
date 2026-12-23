
const ContactForm = () => {
  return (
    <section className="contact-form-section" id="contact-form">
      <div className="container contact-form-wrapper">
        <div className="contact-form-heading">
          <p className="section-label">LET'S TALK</p>
          <h2>Tell Us About Your Event.</h2>
          <p>
            Share a few details about your upcoming event.
            Our team will get in touch with you.
          </p>
        </div>

        <form className="contact-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Phone Number</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                placeholder="Enter your phone number"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="eventType">Event Type</label>
              <select id="eventType" name="eventType" required>
                <option value="">Select event type</option>
                <option value="wedding">Wedding</option>
                <option value="corporate">Corporate Event</option>
                <option value="birthday">Birthday Party</option>
                <option value="private">Private Celebration</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message">Event Details</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Tell us about your event, guest count, date and requirements..."
              required
            />
          </div>

          <button type="button" className="primary-button">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
