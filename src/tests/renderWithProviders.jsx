import { createMemoryRouter } from "react-router-dom";
import routes from "../routing/Routes";
import { render } from "@testing-library/react";
import InformationProvider from "../context/InfoContext";
import InformationRenderer from "../components/reusable/popUps/infoBox/InfoBox";
import { AuthProvider } from "../context/AuthContext";
import ConversationProvider from "../context/ConversationContext";
import { StompProvider } from "../context/StompContext";
import { RouterProvider } from "react-router-dom";

export function renderWithProviders(initialRoute = "/", options = {}) {
  const router = createMemoryRouter(routes, {
    initialEntries: [initialRoute],
  });

  return render(
    <InformationProvider>
      <InformationRenderer />
      <AuthProvider>
        <ConversationProvider>
          <StompProvider>
            <RouterProvider router={router} />
          </StompProvider>
        </ConversationProvider>
      </AuthProvider>
    </InformationProvider>,
    options
  );
}
