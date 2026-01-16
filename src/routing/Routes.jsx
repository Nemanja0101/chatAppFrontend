import NotFoundPage from "../components/notFound/NotFoundPage";
import { RegisterWindow } from "../components/registrationPage/RegistrationPage";
import { LoginWindow } from "../components/loginPage/LoginPage";
import ChatPanel from "../components/chatPanel/ChatPanel";
import LandingPageContent from "../components/landingPage/LandingPage.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";

const routes = [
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
    element: (
      <ProtectedRoute>
        <ChatPanel />
      </ProtectedRoute>
    ),
  },
];

export default routes;
