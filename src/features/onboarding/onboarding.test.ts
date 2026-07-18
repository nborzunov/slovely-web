import "../../shared/i18n/i18n";
import { createElement } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import type { Settings } from "../../shared/api/types";
import { needsOnboarding, Onboarding } from "./Onboarding";

const settings = {
  user_id: 1,
  level: "intermediate",
  topic: "everyday",
  corrections: "comprehensive",
  corrections_explicit: false,
  reply_mode: "text",
  voice_speed: "normal",
  ui_lang: "en",
  explanation_lang: "en",
  explanations_in_your_language: true,
  pronouns: null,
  session_topic_text: null,
  pending_action: null,
  awaiting_topic_change_opener: false,
} as Settings;

describe("needsOnboarding", () => {
  it("requires pronouns before practice", () => expect(needsOnboarding(settings)).toBe(true));
  it("accepts a completed shared profile", () =>
    expect(needsOnboarding({ ...settings, pronouns: "she" })).toBe(false));
});

describe("Onboarding", () => {
  it("does not offer the native level choice", async () => {
    const user = userEvent.setup();
    render(createElement(Onboarding, { settings, onComplete: () => undefined }));

    await user.click(screen.getByRole("button", { name: "Continue" }));

    expect(screen.getByText("I am starting")).toBeVisible();
    expect(screen.getByText("I can hold a simple conversation")).toBeVisible();
    expect(screen.getByText("I want nuance and precision")).toBeVisible();
    expect(screen.queryByText("I practice at native level")).not.toBeInTheDocument();
  });
});
