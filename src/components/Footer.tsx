
const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div>
          <a href="/" className="logo">
            Cater<span>Pro.</span>
          </a>

          <p>
            Crafting exceptional moments, one plate at a time.
          </p>
        </div>

        <div className="footer-links">
          <a href="/">Home</a>
          <a href="/packages">Packages</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </div>

        <span>© 2026 CaterPro. All rights reserved.</span>
      </div>
    </footer>
  );
};

export default Footer;
