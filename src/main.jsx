import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./css/index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext.jsx";
import { StompProvider } from "./context/StompContext.jsx";
import InformationProvider from "./context/InfoContext.jsx";
import InformationRenderer from "./components/reusable/popUps/infoBox/InfoBox.jsx";
import ConversationProvider from "./context/ConversationContext.jsx";
import routes from "./routing/Routes.jsx";

const router = createBrowserRouter(routes);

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
