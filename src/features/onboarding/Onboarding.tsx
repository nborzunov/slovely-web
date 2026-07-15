import { useState } from "react";
import { useTranslation } from "react-i18next";
import { api } from "../../shared/api/client";
import type { Settings } from "../../shared/api/types";
import { Button } from "../../shared/ui/Button";
import { Alert } from "../../shared/ui/Feedback";

const steps = ["language", "level", "pronouns"] as const;

export function needsOnboarding(settings: Settings) {
  return !settings.pronouns;
}

export function Onboarding({
  settings,
  onComplete,
}: {
  settings: Settings;
  onComplete: (value: Settings) => void;
}) {
  const { t, i18n } = useTranslation();
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState({
    ui_lang: settings.ui_lang || "en",
    level: settings.level,
    pronouns: settings.pronouns ?? "",
  });
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const name = steps[step]!;
  const options: ReadonlyArray<readonly [string, string]> =
    name === "language"
      ? [
          ["en", "English"],
          ["sl", "Slovenščina"],
          ["ru", "Русский"],
        ]
      : name === "level"
        ? [
            ["beginner", "I am starting"],
            ["intermediate", "I can hold a simple conversation"],
            ["advanced", "I want nuance and precision"],
            ["native", "I practice at native level"],
          ]
        : [
            ["he", "Masculine forms"],
            ["she", "Feminine forms"],
            ["they", "Neutral wording"],
          ];
  const selected =
    name === "language" ? draft.ui_lang : name === "level" ? draft.level : draft.pronouns;
  const choose = (value: string) =>
    setDraft((current) => ({ ...current, [name === "language" ? "ui_lang" : name]: value }));
  const next = async () => {
    if (!selected) return;
    if (step < steps.length - 1) return setStep(step + 1);
    setSaving(true);
    setError(null);
    try {
      const value = await api.updateSettings(draft as Partial<Settings>);
      await i18n.changeLanguage(value.ui_lang);
      localStorage.setItem("chatty-language", value.ui_lang);
      onComplete(value);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not save your choices");
    } finally {
      setSaving(false);
    }
  };
  return (
    <main className="onboarding" id="main">
      <header>
        <div className="brand-mark">
          <span>č</span>Chatty
        </div>
        <span className="step-count">
          {step + 1} of {steps.length}
        </span>
      </header>
      <section>
        <p className="kicker">
          {name === "language"
            ? "Your language"
            : name === "level"
              ? "Your Slovenian"
              : "How Chatty addresses you"}
        </p>
        <h1>
          {step === 0
            ? t("onboardingTitle")
            : step === 1
              ? "Where should we begin?"
              : "Choose the forms that fit."}
        </h1>
        <p>{step === 0 ? t("onboardingBody") : "You can change this any time in settings."}</p>
        {error && <Alert>{error}</Alert>}
        <div className="choice-list">
          {options.map(([value, label]) => (
            <button
              key={value}
              className={`choice ${selected === value ? "choice-selected" : ""}`}
              onClick={() => choose(value)}
            >
              <span>{label}</span>
              <span className="choice-ring" aria-hidden />
            </button>
          ))}
        </div>
        <footer>
          {step > 0 ? (
            <Button variant="quiet" onClick={() => setStep(step - 1)}>
              {t("back")}
            </Button>
          ) : (
            <span />
          )}
          <Button disabled={!selected || saving} onClick={() => void next()}>
            {step === steps.length - 1 ? t("finish") : t("continue")}
          </Button>
        </footer>
      </section>
    </main>
  );
}
