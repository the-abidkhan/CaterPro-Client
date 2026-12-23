
import Link from "next/link";

const RegisterForm = () => {
  return (
    <div className="auth-card">
      <div className="auth-heading">
        <p className="section-label">JOIN CATERPRO</p>
        <h1>Create Your Account.</h1>
        <p>Join us and make your special events unforgettable.</p>
      </div>

      <form className="auth-form">
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            placeholder="Enter your full name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            type="email"
            id="email"
            placeholder="Enter your email"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number</label>
          <input
            type="tel"
            id="phone"
            placeholder="Enter your phone number"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Create a password"
            required
            minLength={8}
          />
        </div>

        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            placeholder="Confirm your password"
            required
            minLength={8}
          />
        </div>

        <button type="button" className="primary-button auth-submit">
          Create Account
        </button>
      </form>

      <p className="auth-switch">
        Already have an account?{" "}
        <Link href="/login">Sign In</Link>
      </p>
    </div>
  );
};

export default RegisterForm;
