import "../../shared/i18n/i18n";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { api } from "../../shared/api/client";
import type { Settings } from "../../shared/api/types";
import { SettingsScreen } from "./SettingsScreen";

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
  pronouns: "they",
  session_topic_text: null,
  pending_action: null,
  awaiting_topic_change_opener: false,
} as Settings;

describe("SettingsScreen", () => {
  it("shows only the main settings first and tracks advanced interactions", async () => {
    const user = userEvent.setup();
    vi.spyOn(api, "track").mockResolvedValue(undefined);

    render(<SettingsScreen value={settings} onChange={() => undefined} />);

    expect(screen.getByLabelText("Slovenian level")).toBeVisible();
    expect(screen.getByLabelText("Interface language")).toBeVisible();
    expect(screen.getByLabelText("Pronouns")).toBeVisible();
    expect(screen.queryByText("Practice topic")).not.toBeInTheDocument();
    expect(screen.queryByRole("option", { name: "Native practice" })).not.toBeInTheDocument();
    expect(screen.queryByLabelText("Reply format")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /Advanced settings/i }));

    expect(await screen.findByLabelText("Reply format")).toBeVisible();
    await waitFor(() =>
      expect(api.track).toHaveBeenCalledWith("advanced_settings_opened", undefined),
    );

    await user.selectOptions(screen.getByLabelText("Reply format"), "voice");

    await waitFor(() =>
      expect(api.track).toHaveBeenCalledWith("advanced_setting_changed", {
        setting: "reply_mode",
        value: "voice",
      }),
    );
  });
});
