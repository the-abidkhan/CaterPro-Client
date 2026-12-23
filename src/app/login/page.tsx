
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LoginForm from "@/components/auth/LoginForm";

const LoginPage = () => {
  return (
    <>
      <Navbar />

      <main className="auth-page">
        <div className="container auth-container">
          <LoginForm />
        </div>
      </main>

      <Footer />
    </>
  );
};

export default LoginPage;
