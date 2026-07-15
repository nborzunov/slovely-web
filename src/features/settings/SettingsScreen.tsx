import { useState } from "react";
import { useTranslation } from "react-i18next";
import { api } from "../../shared/api/client";
import type { Settings } from "../../shared/api/types";
import { Button } from "../../shared/ui/Button";
import { Alert } from "../../shared/ui/Feedback";
import { Field, Input, Select } from "../../shared/ui/Field";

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
  const update = (key: keyof Settings, next: unknown) => {
    setStatus("idle");
    setDraft((current) => ({ ...current, [key]: next }));
  };
  const save = async () => {
    setStatus("saving");
    try {
      const saved = await api.updateSettings(draft);
      onChange(saved);
      setDraft(saved);
      await i18n.changeLanguage(saved.ui_lang);
      localStorage.setItem("chatty-language", saved.ui_lang);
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
        <Field label="Slovenian level">
          <Select value={draft.level} onChange={(event) => update("level", event.target.value)}>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
            <option value="native">Native practice</option>
          </Select>
        </Field>
        <Field label="Practice topic">
          <Select value={draft.topic} onChange={(event) => update("topic", event.target.value)}>
            {[
              "everyday",
              "shopping",
              "housing",
              "work",
              "official",
              "health",
              "food",
              "social",
              "studies",
              "hobbies",
            ].map((topic) => (
              <option key={topic} value={topic}>
                {topic[0]?.toUpperCase()}
                {topic.slice(1)}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Custom topic" hint="Used for this practice session">
          <Input
            value={draft.session_topic_text ?? ""}
            onChange={(event) => update("session_topic_text", event.target.value || null)}
          />
        </Field>
        <Field label="Corrections">
          <Select
            value={draft.corrections ?? "comprehensive"}
            onChange={(event) => update("corrections", event.target.value)}
          >
            <option value="comprehensive">Show every useful correction</option>
            <option value="critical">Only important corrections</option>
          </Select>
        </Field>
        <Field label="Replies">
          <Select
            value={draft.reply_mode}
            onChange={(event) => update("reply_mode", event.target.value)}
          >
            <option value="text">Text</option>
            <option value="voice">Voice in Telegram</option>
          </Select>
        </Field>
        <Field label="Voice speed">
          <Select
            value={draft.voice_speed}
            onChange={(event) => update("voice_speed", event.target.value)}
          >
            <option value="slow">Slow</option>
            <option value="normal">Normal</option>
            <option value="fast">Fast</option>
          </Select>
        </Field>
        <Field label="Interface language">
          <Select value={draft.ui_lang} onChange={(event) => update("ui_lang", event.target.value)}>
            <option value="en">English</option>
            <option value="sl">Slovenščina</option>
            <option value="ru">Русский</option>
          </Select>
        </Field>
        <Field label="Pronouns">
          <Select
            value={draft.pronouns ?? ""}
            onChange={(event) => update("pronouns", event.target.value)}
          >
            <option value="he">Masculine</option>
            <option value="she">Feminine</option>
            <option value="they">Neutral</option>
          </Select>
        </Field>
        <label className="toggle">
          <input
            type="checkbox"
            checked={draft.explanations_in_your_language}
            onChange={(event) => update("explanations_in_your_language", event.target.checked)}
          />
          <span>Explain corrections in my language</span>
        </label>
      </div>
      <footer>
        <Button disabled={status === "saving"} onClick={() => void save()}>
          {status === "saving" ? "Saving..." : t("save")}
        </Button>
      </footer>
    </section>
  );
}
