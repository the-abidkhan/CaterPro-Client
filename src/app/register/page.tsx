
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RegisterForm from "@/components/auth/RegisterForm";

const RegisterPage = () => {
  return (
    <>
      <Navbar />

      <main className="auth-page">
        <div className="container auth-container">
          <RegisterForm />
        </div>
      </main>

      <Footer />
    </>
  );
};

export default RegisterPage;
