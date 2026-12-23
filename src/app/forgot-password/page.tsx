
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const ForgotPasswordPage = () => {
  return (
    <>
      <Navbar />

      <main className="auth-page">
        <div className="container auth-container">
          <div className="auth-card">
            <div className="auth-heading">
              <p className="section-label">ACCOUNT RECOVERY</p>
              <h1>Forgot Password?</h1>
              <p>
                Enter your email address and we will help you reset your password.
              </p>
            </div>

            <form className="auth-form">
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  placeholder="Enter your registered email"
                  required
                />
              </div>

              <button
                type="button"
                className="primary-button auth-submit"
              >
                Send Reset Link
              </button>
            </form>

            <p className="auth-switch">
              Remember your password?{" "}
              <a href="/login">Sign In</a>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ForgotPasswordPage;
