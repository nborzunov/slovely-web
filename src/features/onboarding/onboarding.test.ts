import { describe, expect, it } from "vitest";
import type { Settings } from "../../shared/api/types";
import { needsOnboarding } from "./Onboarding";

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
