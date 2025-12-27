import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";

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
      <MainPage />
    </>
  );
}

function Header() {
  const { user } = useAuth();
  const username = user?.username;

  return (
    <div
      className="w-screen 
      p-5 bg-whitesmoke relative top-0 
      left-0 text-textPrimary flex justify-center items-center
      shadow-[0_6px_3px_rgba(0,0,0,0.1),0_5px_16px_rgba(0,0,0,0.04)]"
    >
      <div></div>
      <p className="flex justify-center align-middle text-4xl font-bold">
        Home Page
      </p>
    </div>
  );
}

function MainPage() {
  return (
    <div className="pt-5 bg-whitesmoke h-screen">
      <div className="flex gap-5 p-2 items-center justify-start flex-col">
        <h1 className="text-6xl px-3 mb-6">Fast and reliable chats.</h1>

        <section
          aria-label="Navigation to login and register pages"
          className="flex gap-3"
        >
          <Link to="/login" className="cta-btn">
            Login
          </Link>
          <Link to="/register" className="cta-btn">
            Signup
          </Link>
        </section>
      </div>
    </div>
  );
}
