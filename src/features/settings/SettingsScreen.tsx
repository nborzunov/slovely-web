import { useState } from "react";
import { useTranslation } from "react-i18next";
import { api } from "../../shared/api/client";
import type { Settings } from "../../shared/api/types";
import { Button } from "../../shared/ui/Button";
import { Alert } from "../../shared/ui/Feedback";
import { Field, Select } from "../../shared/ui/Field";

export function SettingsScreen({
  value,
  onChange,
}: {
  value: Settings;
  onChange: (settings: Settings) => void;
}) {
  const { t, i18n } = useTranslation();
  const [draft, setDraft] = useState(value);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const track = (eventName: string, metadata?: Record<string, unknown>) => {
    void api.track(eventName, metadata).catch(() => undefined);
  };
  const update = (key: keyof Settings, next: unknown) => {
    if (draft[key] === next) return;
    setStatus("idle");
    if (key === "reply_mode" || key === "voice_speed" || key === "explanations_in_your_language") {
      track("advanced_setting_changed", { setting: key, value: next });
    }
    setDraft((current) => ({ ...current, [key]: next }));
  };
  const save = async () => {
    setStatus("saving");
    try {
      const saved = await api.updateSettings(draft);
      onChange(saved);
      setDraft(saved);
      await i18n.changeLanguage(saved.ui_lang);
      localStorage.setItem("slovely-language", saved.ui_lang);
      setStatus("saved");
    } catch {
      setDraft(value);
      setStatus("error");
    }
  };
  return (
    <section className="settings-page">
      <header>
        <p className="kicker">Your practice</p>
        <h1>{t("settings")}</h1>
        <p>These choices are shared with Telegram.</p>
      </header>
      {status === "error" && (
        <Alert>Changes were not saved. The last saved values are restored.</Alert>
      )}
      {status === "saved" && <Alert tone="success">{t("saved")}</Alert>}
      <div className="settings-grid">
        <Field label={t("settingsLevelLabel")}>
          <Select value={draft.level} onChange={(event) => update("level", event.target.value)}>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </Select>
        </Field>
        <Field label={t("settingsInterfaceLanguageLabel")}>
          <Select value={draft.ui_lang} onChange={(event) => update("ui_lang", event.target.value)}>
            <option value="en">English</option>
            <option value="sl">Slovenščina</option>
            <option value="ru">Русский</option>
          </Select>
        </Field>
        <Field label={t("settingsPronounsLabel")}>
          <Select
            value={draft.pronouns ?? ""}
            onChange={(event) => update("pronouns", event.target.value)}
          >
            <option value="he">Masculine</option>
            <option value="she">Feminine</option>
            <option value="they">Neutral</option>
          </Select>
        </Field>
      </div>
      <section className="settings-advanced">
        <button
          type="button"
          className="advanced-toggle"
          aria-expanded={advancedOpen}
          onClick={() => {
            setAdvancedOpen((current) => {
              if (!current) track("advanced_settings_opened");
              return !current;
            });
          }}
        >
          <span>{t("settingsAdvancedTitle")}</span>
          <span>{advancedOpen ? t("settingsAdvancedHide") : t("settingsAdvancedShow")}</span>
        </button>
        {advancedOpen && (
          <div className="settings-grid settings-grid-advanced">
            <Field label={t("settingsReplyFormatLabel")}>
              <Select
                value={draft.reply_mode}
                onChange={(event) => update("reply_mode", event.target.value)}
              >
                <option value="text">Text</option>
                <option value="voice">Voice in Telegram</option>
              </Select>
            </Field>
            <Field label={t("settingsVoiceSpeedLabel")}>
              <Select
                value={draft.voice_speed}
                onChange={(event) => update("voice_speed", event.target.value)}
              >
                <option value="slow">Slower (0.9×)</option>
                <option value="normal">Normal (1×)</option>
                <option value="fast">Faster (1.1×)</option>
              </Select>
            </Field>
            <Field label={t("settingsCorrectionExplanationsLabel")}>
              <Select
                value={draft.explanations_in_your_language ? "my-language" : "slovenian"}
                onChange={(event) =>
                  update("explanations_in_your_language", event.target.value === "my-language")
                }
              >
                <option value="my-language">{t("settingsExplanationLanguageMine")}</option>
                <option value="slovenian">{t("settingsExplanationLanguageSlovenian")}</option>
              </Select>
            </Field>
          </div>
        )}
      </section>
      <footer>
        <Button disabled={status === "saving"} onClick={() => void save()}>
          {status === "saving" ? "Saving..." : t("save")}
        </Button>
      </footer>
    </section>
  );
}
