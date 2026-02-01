import { Link, useNavigate } from "react-router-dom";
import landingPageStyle from "./landingPage.module.css";
import { useAuth } from "../../context/AuthContext";
import { useEffect, useRef } from "react";
import Typed from "typed.js";

export default function HomePageComp() {
  const { user, isAuthenticated } = useAuth();

  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/chatPanel");
    }
  }, [user, navigate, isAuthenticated]);

  return (
    <div className={landingPageStyle.pageWrap}>
      <Header />
      <LandingPageContent />
      <Footer />
    </div>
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
  const el = useRef(null);
  const subHeaderEl = useRef(null);
  const longestSubHeader = "Stay connected and close to your loved ones.";

  useEffect(() => {
    const typed = new Typed(el.current, {
      strings: ["Fast and reliable chats"],
      typeSpeed: 30,
      showCursor: true,
      cursorChar: "|",
      onComplete: () => {
        new Typed(subHeaderEl.current, {
          strings: ["Stay connected and close to your loved ones."],
          typeSpeed: 40,
          showCursor: false,
        });
      },
    });

    return () => {
      typed.destroy();
    };
  }, []);

  const longestText = "Fast and reliable chats";

  return (
    <main className={landingPageStyle.mainContentWrap}>
      <section className={landingPageStyle.leftPanel}>
        <h2 className={landingPageStyle.heading}>
          <span className={landingPageStyle.placeholder}>{longestText}</span>
          <span ref={el}></span>
        </h2>

        {/* Subheading */}
        <h3 className={landingPageStyle.subHeading}>
          <span className={landingPageStyle.placeholder}>
            {longestSubHeader}
          </span>
          <span ref={subHeaderEl}></span>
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

      <figure className={landingPageStyle.rightPanel}>
        <p className={landingPageStyle.imageDesc}>
          Image by: <a href="https://undraw.co">https://undraw.co</a>
        </p>
      </figure>
    </main>
  );
}

function Footer() {
  return (
    <footer className={landingPageStyle.footerWrap}>
      <p> Personal project for SpringBoot practice </p>
      <p> Author - Nemanja Marinković</p>
    </footer>
  );
}
