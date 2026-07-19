import "../../shared/i18n/i18n";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthScreen } from "./AuthScreen";

const establish = vi.fn();

vi.mock("../../shared/session/SessionProvider", () => ({
  useSession: () => ({ establish, message: null }),
}));

describe("AuthScreen landing page", () => {
  beforeEach(() => establish.mockReset());

  it("explains the AI tutoring loop and uses Slovenian settings as supporting imagery", () => {
    render(<AuthScreen />);

    expect(
      screen.getByRole("heading", {
        name: "Practice speaking Slovenian. Get better every day.",
      }),
    ).toBeVisible();
    expect(screen.getByLabelText("Example Slovely AI tutor conversation")).toBeVisible();
    expect(screen.getByText("Focused correction", { selector: ".feedback-heading" })).toBeVisible();
    expect(screen.getByText("More natural", { selector: ".feedback-heading" })).toBeVisible();
    expect(screen.getByAltText(/central Ljubljana/i)).toBeVisible();
    expect(screen.getByAltText(/Lake Bled/i)).toHaveAttribute("loading", "lazy");
  });

  it("opens the shared sign-in flow from the primary call to action", async () => {
    const user = userEvent.setup();
    render(<AuthScreen />);

    await user.click(screen.getAllByRole("button", { name: /Try Slovely/i })[1]!);

    expect(screen.getByRole("dialog")).toBeVisible();
    expect(screen.getByRole("heading", { name: "Try Slovely" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Continue with Google" })).toBeVisible();
  });
});
