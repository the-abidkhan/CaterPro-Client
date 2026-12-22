
const Navbar = () => {
  return (
    <header className="navbar">
      <div className="container nav-content">
        <a href="/" className="logo">
          Cater<span>Pro.</span>
        </a>

        <nav className="nav-links">
          <a href="/">Home</a>
          <a href="/packages">Packages</a>
          <a href="/about">About Us</a>
          <a href="/contact">Contact</a>
        </nav>

        <a href="/packages" className="nav-button">
          Book an Event
        </a>
      </div>
    </header>
  );
};

export default Navbar;
