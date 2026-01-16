import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { screen } from "@testing-library/react";
import { renderWithProviders } from "../../tests/renderWithProviders";
import { vi } from "vitest";

describe("user login process", () => {
  beforeEach(() => {
    vi.spyOn(global, "fetch").mockResolvedValue({
      ok: true,
      json: async () => ({ username: "test user" }),
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("login screen", () => {
    renderWithProviders("/login");
    expect(screen.getAllByRole("textbox")).toHaveLength(1);
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
  });
});
