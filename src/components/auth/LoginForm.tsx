
import Link from "next/link";

const LoginForm = () => {
  return (
    <div className="auth-card">
      <div className="auth-heading">
        <p className="section-label">WELCOME BACK</p>
        <h1>Sign In to CaterPro.</h1>
        <p>Access your account and manage your events.</p>
      </div>

      <form className="auth-form">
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
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Enter your password"
            required
          />
        </div>

        <div className="auth-options">
          <label>
            <input type="checkbox" />
            Remember me
          </label>

          <Link href="/forgot-password">Forgot password?</Link>
        </div>

        <button type="button" className="primary-button auth-submit">
          Sign In
        </button>
      </form>

      <p className="auth-switch">
        Don't have an account?{" "}
        <Link href="/register">Create an account</Link>
      </p>
    </div>
  );
};

export default LoginForm;
