import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import { GetPage } from "./GetPage";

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

describe("GetPage", () => {
  it("lists Telegram as available and other platforms as coming soon", () => {
    render(
      <MemoryRouter>
        <GetPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole("heading", { name: "Get Slovely" })).toBeVisible();
    expect(screen.getByRole("link", { name: /Open in Telegram/i })).toHaveAttribute(
      "href",
      "https://t.me/slovely_development_bot",
    );
    expect(screen.getByRole("heading", { name: "Web" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "iOS" })).toBeVisible();
    expect(screen.getByRole("heading", { name: "Android" })).toBeVisible();
    expect(screen.getAllByText("Coming soon")).toHaveLength(3);
  });
});
