import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./css/index.module.css";
import { RegisterWindow } from "./components/RegisterPage.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LandingPageContent from "./components/landingPage/LandingPage.jsx";
import NotFoundPage from "./components/NotFoundPage.jsx";
import { LoginWindow } from "./components/loginPage/LoginPage.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import ChatPanel from "./components/ChatPanel.jsx";
import { StompProvider } from "./context/StompContext.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <LandingPageContent />,
    errorElement: <NotFoundPage />,
  },
  {
    path: "/register",
    element: <RegisterWindow />,
  },
  {
    path: "/login",
    element: <LoginWindow />,
  },
  {
    path: "/chatPanel",
    element: <ChatPanel />,
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <StompProvider>
        <RouterProvider router={router} />
      </StompProvider>
    </AuthProvider>
  </StrictMode>
);
