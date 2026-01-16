import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./css/index.css";
import { RegisterWindow } from "./components/registrationPage/RegistrationPage.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LandingPageContent from "./components/landingPage/LandingPage.jsx";
import { LoginWindow } from "./components/loginPage/LoginPage.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import ChatPanel from "./components/chatPanel/ChatPanel.jsx";
import { StompProvider } from "./context/StompContext.jsx";
import InformationProvider from "./context/InfoContext.jsx";
import InformationRenderer from "./components/reusable/popUps/infoBox/InfoBox.jsx";
import ConversationProvider from "./context/ConversationContext.jsx";
import NotFoundPage from "./components/notFound/NotFoundPage.jsx";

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
    <InformationProvider>
      <InformationRenderer />
      <AuthProvider>
        <ConversationProvider>
          <StompProvider>
            <RouterProvider router={router} />
          </StompProvider>
        </ConversationProvider>
      </AuthProvider>
    </InformationProvider>
  </StrictMode>
);
