import { useEffect, useRef, useState } from "react";
import { GoogleLogo, TelegramLogo } from "@phosphor-icons/react";
import { useTranslation } from "react-i18next";
import { api } from "../../shared/api/client";
import type { ApiError } from "../../shared/api/types";
import { env, providerConfig } from "../../shared/config/env";
import { useSession } from "../../shared/session/SessionProvider";
import { Alert } from "../../shared/ui/Feedback";

declare global {
  interface Window {
    onTelegramAuth?: (user: Record<string, unknown>) => void;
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

export function AuthScreen() {
  const { t } = useTranslation();
  const { establish, message } = useSession();
  const [error, setError] = useState<string | null>(message ? t(message) : null);
  const [pending, setPending] = useState<"telegram" | "google" | null>(null);
  const telegramRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!providerConfig.telegramReady || !telegramRef.current) return;
    window.onTelegramAuth = (payload) => {
      setPending("telegram");
      void api
        .authTelegram(payload)
        .then(establish)
        .catch((reason: ApiError) => setError(reason.message))
        .finally(() => setPending(null));
    };
    const script = document.createElement("script");
    script.src = "https://telegram.org/js/telegram-widget.js?22";
    script.async = true;
    script.dataset.telegramLogin = env.VITE_TELEGRAM_BOT_NAME;
    script.dataset.size = "large";
    script.dataset.onauth = "onTelegramAuth(user)";
    script.dataset.requestAccess = "write";
    telegramRef.current.append(script);
    return () => {
      script.remove();
      delete window.onTelegramAuth;
    };
  }, [establish]);

  const google = () => {
    if (!providerConfig.googleReady) return setError(t("providerMissing"));
    setPending("google");
    const run = () => {
      window.google?.accounts.id.initialize({
        client_id: env.VITE_GOOGLE_CLIENT_ID,
        callback: ({ credential }) =>
          void api
            .authGoogle(credential)
            .then(establish)
            .catch((reason: ApiError) => setError(reason.message))
            .finally(() => setPending(null)),
      });
      window.google?.accounts.id.prompt();
    };
    if (window.google) return run();
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.async = true;
    script.onload = run;
    script.onerror = () => {
      setError("Could not load Google sign-in");
      setPending(null);
    };
    document.head.append(script);
  };

  return (
    <main className="auth-layout" id="main">
      <section className="auth-copy">
        <div className="brand-mark" aria-label="Slovely">
          <span>č</span>
          {t("brand")}
        </div>
        <h1>{t("signInTitle")}</h1>
        <p>{t("signInBody")}</p>
        <div className="language-note">
          slovenščina <span aria-hidden>↗</span>
        </div>
      </section>
      <section className="auth-panel" aria-labelledby="sign-in-heading">
        <h2 id="sign-in-heading">Continue your practice</h2>
        <p>Use the account you already know. Linked accounts share one learning record.</p>
        {error && <Alert>{error}</Alert>}
        <div ref={telegramRef} className="provider-slot">
          {!providerConfig.telegramReady && (
            <button
              className="provider-button"
              onClick={() => setError(t("providerMissing"))}
              disabled={pending !== null}
            >
              <TelegramLogo size={22} weight="fill" />
              {t("telegram")}
            </button>
          )}
        </div>
        <button className="provider-button" onClick={google} disabled={pending !== null}>
          <GoogleLogo size={22} weight="bold" />
          {pending === "google" ? "Connecting..." : t("google")}
        </button>
        <small>By continuing, you agree to keep your practice respectful and personal.</small>
      </section>
    </main>
  );
}
