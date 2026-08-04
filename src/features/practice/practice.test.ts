import "../../shared/i18n/i18n";
import { createElement } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { api } from "../../shared/api/client";
import { ApiError, type ChatTurn, type Settings } from "../../shared/api/types";
import { normalizeTurns, Practice } from "./Practice";

const turn = (
  id: number,
  createdAt: string,
  source: "telegram" | "web" = "telegram",
  correction: ChatTurn["correction"] = null,
): ChatTurn => ({
  id,
  user_content: `turn ${id}`,
  input_source: id === 1 ? "voice" : "text",
  source_platform: source,
  ai_reply_text: "reply",
  correction,
  has_audio: false,
  created_at: createdAt,
});

const settings = {
  user_id: 1,
  level: "intermediate",
  topic: "everyday",
  reply_mode: "text",
  voice_speed: "normal",
  ui_lang: "en",
  explanation_lang: "en",
  explanations_in_your_language: true,
  pronouns: "they",
  session_topic_text: null,
  pending_action: null,
  awaiting_topic_change_opener: false,
} as Settings;

function renderPractice(settingsOverride: Partial<Settings> = {}) {
  const onSettingsChange = vi.fn();
  render(
    createElement(Practice, {
      settings: { ...settings, ...settingsOverride },
      onSettingsChange,
      onReset: () => undefined,
    }),
  );
  return { onSettingsChange };
}

beforeEach(() => {
  sessionStorage.clear();
  vi.spyOn(api, "history").mockResolvedValue({ turns: [], next_cursor: null });
  vi.spyOn(api, "opener").mockResolvedValue({
    reply: "Povej mi, kaj rada kuhaš.",
    correction: null,
    correction_display: "none",
    timings: {},
    integration_errors: [],
    tts_failed: false,
    idempotent_replay: false,
    replay_status: "none",
    voice_degraded: false,
  });
  vi.spyOn(api, "updateSettings").mockImplementation((values) =>
    Promise.resolve({
      ...settings,
      ...values,
      awaiting_topic_change_opener: false,
    } as Settings),
  );
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("normalizeTurns", () => {
  it("deduplicates pages and renders mixed platforms chronologically", () => {
    const result = normalizeTurns([
      [turn(3, "2026-01-03T00:00:00Z", "web"), turn(2, "2026-01-02T00:00:00Z")],
      [turn(2, "2026-01-02T00:00:00Z"), turn(1, "2026-01-01T00:00:00Z")],
    ]);
    expect(result.map((item) => item.id)).toEqual([1, 2, 3]);
    expect(result.map((item) => item.source_platform)).toEqual(["telegram", "telegram", "web"]);
    expect(result[0]).not.toHaveProperty("audio_url");
  });
});

describe("Practice", () => {
  it("shows a topic picker on empty chat and opens the selected topic", async () => {
    const user = userEvent.setup();
    const { onSettingsChange } = renderPractice();

    expect(
      await screen.findByRole("heading", { name: "Pick what you want to practice." }),
    ).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Food and cafes" }));

    await waitFor(() =>
      expect(api.updateSettings).toHaveBeenCalledWith({
        topic: "food",
        session_topic_text: null,
        clear_awaiting_topic_change_opener: true,
      }),
    );
    expect(await screen.findByText("Povej mi, kaj rada kuhaš.")).toBeVisible();
    expect(onSettingsChange).toHaveBeenCalledWith(
      expect.objectContaining({ topic: "food", awaiting_topic_change_opener: false }),
    );
  });

  it("falls back to the picker with a friendly message when a custom topic is rejected", async () => {
    const user = userEvent.setup();
    vi.spyOn(api, "updateSettings").mockRejectedValue(new ApiError("Rejected", 400, "validation"));

    renderPractice();
    expect(
      await screen.findByRole("heading", { name: "Pick what you want to practice." }),
    ).toBeVisible();

    await user.click(screen.getByRole("button", { name: "Write your own" }));
    await user.type(
      screen.getByPlaceholderText("For example: asking my landlord about the heating"),
      "Politics at dinner",
    );
    await user.click(screen.getByRole("button", { name: "Start this topic" }));

    expect(
      await screen.findByText("That topic did not work. Pick another one and try again."),
    ).toBeVisible();
    expect(screen.getByRole("button", { name: "Write your own" })).toBeVisible();
    expect(api.opener).not.toHaveBeenCalled();
  });

  it("renders mistakes, a fluency tip, and a repeat nudge without raw JSON", async () => {
    vi.spyOn(api, "history").mockResolvedValue({
      turns: [
        turn(1, "2026-01-01T00:00:00Z", "telegram", {
          original: "Jaz dobro",
          corrected: "Jaz sem dober",
          mistakes: [
            {
              span: "dobro",
              fix: "dober",
              type: "agreement",
              explanation: "Use the masculine adjective here.",
              severity: "minor",
            },
          ],
          fluency_tip: {
            span: "Jaz dobro",
            suggestion: "Jaz sem dobro",
            explanation: "Adding the verb sounds more natural.",
            pattern: "subject + sem + adjective",
          },
          show_repeat_tip: true,
        }),
      ],
      next_cursor: null,
    });

    renderPractice();

    expect(await screen.findByText("Mistakes")).toBeVisible();
    expect(screen.getByText("Fluency tip")).toBeVisible();
    expect(
      screen.getByText("Optional: repeat it with the better version, or just continue."),
    ).toBeVisible();
    expect(screen.queryByText(/"fluency_tip"/)).not.toBeInTheDocument();
  });

  it("keeps fluency-only feedback separate from mistakes", async () => {
    vi.spyOn(api, "history").mockResolvedValue({
      turns: [
        turn(1, "2026-01-01T00:00:00Z", "telegram", {
          original: "Jaz sem tukaj",
          corrected: "Tukaj sem",
          mistakes: [],
          fluency_tip: {
            span: "Jaz sem tukaj",
            suggestion: "Tukaj sem",
            explanation: "This word order sounds more natural in conversation.",
          },
          show_repeat_tip: false,
        }),
      ],
      next_cursor: null,
    });

    renderPractice();

    expect(await screen.findByText("Fluency tip")).toBeVisible();
    expect(screen.getByText("This word order sounds more natural in conversation.")).toBeVisible();
    expect(screen.queryByText("Mistakes")).not.toBeInTheDocument();
  });

  it("shows a friendly message when practice fails with a server error", async () => {
    const user = userEvent.setup();
    vi.spyOn(api, "history").mockResolvedValue({
      turns: [turn(1, "2026-01-01T00:00:00Z")],
      next_cursor: null,
    });
    vi.spyOn(api, "message").mockRejectedValue(
      new ApiError("OpenRouter returned 402", 502, "server"),
    );

    renderPractice({ awaiting_topic_change_opener: false });
    expect(await screen.findByText("turn 1")).toBeVisible();

    await user.type(screen.getByPlaceholderText("Write something in Slovenian"), "Živjo");
    await user.click(screen.getByRole("button", { name: "Send" }));

    expect(
      await screen.findByText("Practice is temporarily unavailable. Please try again."),
    ).toBeVisible();
    expect(screen.queryByText("OpenRouter returned 402")).not.toBeInTheDocument();
  });
});
