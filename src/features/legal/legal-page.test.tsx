import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { PrivacyPage, TermsPage } from "./LegalPage";

describe("public legal pages", () => {
  it("publishes service-specific terms", () => {
    render(
      <MemoryRouter>
        <TermsPage />
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { name: "Terms of Use", level: 1 })).toBeVisible();
    expect(screen.getByText(/AI-generated conversations/)).toBeVisible();
    expect(screen.getByText(/14 days from concluding/)).toBeVisible();
  });

  it("publishes the implemented data categories and retention periods", () => {
    render(
      <MemoryRouter>
        <PrivacyPage />
      </MemoryRouter>,
    );
    expect(screen.getByRole("heading", { name: "Privacy Notice", level: 1 })).toBeVisible();
    expect(screen.getByText("chat turns: 90 days;")).toBeVisible();
    expect(screen.getByText(/OpenRouter and routed model providers/)).toBeVisible();
  });
});
