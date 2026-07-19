import "../../shared/i18n/i18n";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { AuthScreen } from "./AuthScreen";

vi.mock("../../shared/session/SessionProvider", () => ({
  useSession: () => ({ establish: vi.fn(), message: null }),
}));

vi.mock("../../shared/config/env", async () => {
  const actual = await vi.importActual<typeof import("../../shared/config/env")>(
    "../../shared/config/env",
  );
  return {
    ...actual,
    telegramBotUrl: "https://t.me/slovely_development_bot",
    providerConfig: { telegramReady: true, googleReady: false },
  };
});

describe("AuthScreen landing page", () => {
  it("explains the AI tutoring loop and uses Slovenian settings as supporting imagery", () => {
    render(
      <MemoryRouter>
        <AuthScreen />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("heading", {
        name: "Speak Slovenian like you live here.",
      }),
    ).toBeVisible();
    expect(screen.getByLabelText("Example Slovely AI tutor conversation")).toBeVisible();
    expect(screen.getByText("Focused correction", { selector: ".feedback-heading" })).toBeVisible();
    expect(screen.getByText("More natural", { selector: ".feedback-heading" })).toBeVisible();
    expect(screen.getByAltText(/central Ljubljana/i)).toBeVisible();
    expect(screen.getByAltText(/Lake Bled/i)).toHaveAttribute("loading", "lazy");
    expect(screen.getByRole("link", { name: "Terms" })).toHaveAttribute("href", "/terms");
    expect(screen.getByRole("link", { name: "Privacy" })).toHaveAttribute("href", "/privacy");
    expect(screen.getByRole("link", { name: /Telegram/i })).toHaveAttribute(
      "href",
      "https://t.me/slovely_development_bot",
    );
  });

  it("routes Try Slovely to the platforms page instead of sign-in", () => {
    render(
      <MemoryRouter>
        <AuthScreen />
      </MemoryRouter>,
    );

    const tryLinks = screen.getAllByRole("link", { name: /Try Slovely/i });
    expect(tryLinks.length).toBeGreaterThan(0);
    for (const link of tryLinks) {
      expect(link).toHaveAttribute("href", "/get");
    }
    expect(screen.queryByRole("button", { name: "Log in" })).not.toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
