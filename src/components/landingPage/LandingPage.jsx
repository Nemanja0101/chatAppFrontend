import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useEffect, useState } from "react";
import { Send } from "lucide-react";
import landingPageStyle from "./landingPage.module.css";

const baseUrl = import.meta.env.VITE_APP_URL;

export default function HomePageComp() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user !== undefined && user?.username) {
      navigate("/chatPanel", { replace: true });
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
  const { user } = useAuth();
  const username = user?.username;

  return (
    <header className={landingPageStyle.pageHeader}>
      <Send aria-hidden="true"></Send>
      <h1 className={landingPageStyle.headerText}>Home Page</h1>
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

      <figure>
        <svg
          // accessibility
          //PLACEHOLDER
          //TODO: change this later on
          aria-label="Illustration of a paper plane being sent"
          role="img"
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="lucide lucide-send-icon lucide-send"
        >
          <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
          <path d="m21.854 2.147-10.94 10.939" />
        </svg>
      </figure>
    </main>
  );
}
