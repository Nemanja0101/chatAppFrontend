import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./css/index.css";
import { RegisterWindow } from "./components/registrationPage/RegistrationPage.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LandingPageContent from "./components/landingPage/LandingPage.jsx";
import NotFoundPage from "./components/NotFoundPage.jsx";
import { LoginWindow } from "./components/loginPage/LoginPage.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import ChatPanel from "./components/chatPanel/ChatPanel.jsx";
import { StompProvider } from "./context/StompContext.jsx";
import ErrorProvider from "./context/ErrorContext.jsx";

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
    <ErrorProvider>
      <AuthProvider>
        <StompProvider>
          <RouterProvider router={router} />
        </StompProvider>
      </AuthProvider>
    </ErrorProvider>
  </StrictMode>
);
