import { Link, useNavigate } from "react-router-dom";
import landingPageStyle from "./landingPage.module.css";
import { useAuth } from "../../context/AuthContext";
import { useEffect } from "react";

export default function HomePageComp() {
  const { user, isAuthenticated } = useAuth();

  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/chatPanel");
    }
  }, [user, navigate]);

  return (
    <>
      <Header />
      <LandingPageContent />
    </>
  );
}

function Header() {
  return (
    <header className={landingPageStyle.pageHeader}>
      <h1 className={landingPageStyle.headerText}>Chat app</h1>
    </header>
  );
}

function LandingPageContent() {
  return (
    <main className={landingPageStyle.mainContentWrap}>
      <section className={landingPageStyle.leftPanel}>
        <h2 className={landingPageStyle.heading}>Fast and reliable chats.</h2>
        <h3 className={landingPageStyle.subHeading}>
          Stay connected and close to your loved ones.
        </h3>
        <section
          aria-label="Navigation to login and register pages"
          className={landingPageStyle.buttonNavWrap}
        >
          <Link to="/login" className={landingPageStyle.navBtn}>
            Login
          </Link>
          <Link to="/register" className={landingPageStyle.navBtn}>
            Signup
          </Link>
        </section>
      </section>

      <figure></figure>
    </main>
  );
}
