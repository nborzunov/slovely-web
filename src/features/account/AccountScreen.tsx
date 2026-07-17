import { Check, GoogleLogo, TelegramLogo } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { api } from "../../shared/api/client";
import type { UserMe } from "../../shared/api/types";
import { Button } from "../../shared/ui/Button";
import { Alert } from "../../shared/ui/Feedback";
import { env, providerConfig } from "../../shared/config/env";

declare global {
  interface Window {
    onTelegramLink?: (user: Record<string, unknown>) => void;
    google?: {
      accounts: {
        id: {
          initialize: (value: {
            client_id: string;
            callback: (value: { credential: string }) => void;
          }) => void;
          prompt: () => void;
        };
      };
    };
  }
}

export function AccountScreen({
  user,
  onRefresh,
}: {
  user: UserMe;
  onRefresh: () => Promise<void>;
}) {
  const { t } = useTranslation();
  const [error, setError] = useState<string | null>(null);
  const telegramRef = useRef<HTMLDivElement>(null);
  const rows = [
    { id: "telegram", label: "Telegram", icon: <TelegramLogo weight="fill" /> },
    { id: "google", label: "Google", icon: <GoogleLogo weight="bold" /> },
  ] as const;
  useEffect(() => {
    if (
      user.linked_providers.includes("telegram") ||
      !providerConfig.telegramReady ||
      !telegramRef.current
    )
      return;
    window.onTelegramLink = (payload) => {
      void api
        .linkTelegram(payload)
        .then(onRefresh)
        .catch((reason: Error) => setError(reason.message));
    };
    const script = document.createElement("script");
    script.src = "https://telegram.org/js/telegram-widget.js?22";
    script.async = true;
    script.dataset.telegramLogin = env.VITE_TELEGRAM_BOT_NAME;
    script.dataset.size = "medium";
    script.dataset.onauth = "onTelegramLink(user)";
    telegramRef.current.append(script);
    return () => {
      script.remove();
      delete window.onTelegramLink;
    };
  }, [onRefresh, user.linked_providers]);

  const linkGoogle = () => {
    if (!providerConfig.googleReady) return setError(t("providerMissing"));
    const run = () => {
      window.google?.accounts.id.initialize({
        client_id: env.VITE_GOOGLE_CLIENT_ID,
        callback: ({ credential }) => {
          void api
            .linkGoogle(credential)
            .then(onRefresh)
            .catch((reason: Error) => setError(reason.message));
        },
      });
      window.google?.accounts.id.prompt();
    };
    if (window.google) return run();
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.onload = run;
    script.onerror = () => setError("Could not load Google linking");
    document.head.append(script);
  };
  return (
    <section className="account-page">
      <header>
        <p className="kicker">One learner record</p>
        <h1>{t("account")}</h1>
        <p>Every sign-in method below opens the same history, settings, and future plan.</p>
      </header>
      {error && <Alert>{error}</Alert>}
      <h2>{t("linked")}</h2>
      <div className="identity-list">
        {rows.map((row) => {
          const linked = user.linked_providers.includes(row.id);
          return (
            <div className="identity-row" key={row.id}>
              <span className="identity-icon">{row.icon}</span>
              <div>
                <strong>{row.label}</strong>
                <span>{linked ? "Connected" : "Not connected"}</span>
              </div>
              {linked ? (
                <span className="connected">
                  <Check weight="bold" />
                  Connected
                </span>
              ) : row.id === "telegram" ? (
                <div ref={telegramRef}>
                  {!providerConfig.telegramReady && (
                    <Button variant="secondary" onClick={() => setError(t("providerMissing"))}>
                      {t("link")}
                    </Button>
                  )}
                </div>
              ) : (
                <Button variant="secondary" onClick={linkGoogle}>
                  {t("link")}
                </Button>
              )}
            </div>
          );
        })}
      </div>
      <aside className="plan-note">
        <span>{user.is_premium ? t("premiumActive") : t("premiumInactive")}</span>
        <strong>{user.is_premium ? "Premium" : "Free trial"}</strong>
        <p>
          {user.is_premium
            ? "Your subscription applies across Telegram and web."
            : t("trialUsage", {
                used: user.billable_usage,
                limit: user.free_trial_limit,
              })}
        </p>
      </aside>
    </section>
  );
}
