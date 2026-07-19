import {
  ArrowRight,
  ChatCircleDots,
  Check,
  Microphone,
  Sparkle,
} from "@phosphor-icons/react";
import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import { LandingFooter } from "./LandingChrome";
import { LandingReveal } from "./LandingReveal";
import { LandingMotion } from "./LandingMotion";

/* Web sign-in is temporarily disabled. Uncomment when the web UI ships.
import {
  GoogleLogo,
  TelegramLogo,
  X,
} from "@phosphor-icons/react";
import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useRef, useState } from "react";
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

function SignInMethods() {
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
    <div className="landing-sign-in">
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
      <small>
        Your learning settings and conversations stay together across web and Telegram. By
        continuing, you agree to the <Link to="/terms">Terms of Use</Link> and acknowledge the{" "}
        <Link to="/privacy">Privacy Notice</Link>.
      </small>
    </div>
  );
}
*/

const waveform = Array.from({ length: 34 }, (_, index) => index);

function TutorLoopPreview() {
  return (
    <div className="tutor-preview" aria-label="Example Slovely AI tutor conversation">
      <header className="tutor-preview-header">
        <span className="tutor-avatar" aria-hidden>
          <ChatCircleDots size={20} weight="fill" />
        </span>
        <span>
          <strong>Slovely</strong>
          <small>AI tutor</small>
        </span>
        <span className="preview-topic">At a restaurant</span>
      </header>

      <div className="preview-turn learner-preview-turn">
        <span className="preview-speaker">You</span>
        <div className="preview-audio">
          <span className="preview-play" aria-hidden>
            <Microphone size={16} weight="fill" />
          </span>
          <span className="waveform" aria-hidden>
            {waveform.map((bar) => (
              <i
                key={bar}
                style={{ "--bar": bar, height: `${4 + (bar % 7) * 2}px` } as CSSProperties}
              />
            ))}
          </span>
        </div>
        <p>Živjo! Rad bi rezerviral mizo za dve osebi jutri večer ob sedmih.</p>
      </div>

      <div className="preview-turn slovely-preview-turn">
        <span className="preview-speaker">Slovely</span>
        <p>Seveda, z veseljem pomagam. Kje v Ljubljani bi želel rezervirati mizo?</p>
      </div>

      <div className="preview-feedback">
        <article>
          <span className="feedback-heading">
            <Check size={17} weight="bold" /> Focused correction
          </span>
          <p className="feedback-before">jutri večer</p>
          <p className="feedback-after">jutri zvečer</p>
          <small>Use “zvečer” when you mean in the evening.</small>
        </article>
        <article>
          <span className="feedback-heading">
            <Sparkle size={17} weight="fill" /> More natural
          </span>
          <p className="feedback-before">za dve osebi</p>
          <p className="feedback-after">za dva</p>
          <small>A natural shortcut when booking for two people.</small>
        </article>
      </div>

      <div className="preview-composer">
        <button type="button" aria-label="Record voice">
          <Microphone size={19} weight="fill" />
        </button>
        <span>Speak or type in Slovenian</span>
        <button type="button" aria-label="Send message">
          <ArrowRight size={18} weight="bold" />
        </button>
      </div>
    </div>
  );
}

export function AuthScreen() {
  return (
    <LandingMotion>
      <div className="landing-page">
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <header className="landing-nav">
          <a className="landing-wordmark" href="#main" aria-label="Slovely home">
            Slovely
          </a>
          <nav aria-label="Landing page">
            <a href="#how-it-works">How it works</a>
            <a href="#why-slovely">Why Slovely</a>
            <a href="#pricing">Pricing</a>
          </nav>
          <div className="landing-nav-actions">
            {/* <button className="landing-login" type="button">Log in</button> */}
            <Link className="landing-cta landing-cta-small" to="/get">
              Try Slovely
            </Link>
          </div>
        </header>

        <main id="main" className="landing-main">
          <section className="landing-hero">
            <div className="landing-hero-copy">
              <h1>Speak Slovenian like you live here.</h1>
              <p>
                Practice real conversations, get focused corrections, and find the natural words for
                everyday life.
              </p>
              <Link className="landing-cta" to="/get">
                Try Slovely <ArrowRight size={19} weight="bold" />
              </Link>
            </div>

            <div className="landing-hero-product">
              <ol className="tutor-loop-labels" aria-label="How a Slovely practice turn works">
                <li>
                  <Microphone size={18} weight="fill" /> You speak
                </li>
                <li>
                  <ChatCircleDots size={18} weight="fill" /> Slovely replies
                </li>
                <li>
                  <Check size={18} weight="bold" /> Get feedback
                </li>
              </ol>
              <TutorLoopPreview />
            </div>

            <figure className="hero-photo">
              <img
                src="/images/ljubljana-cafe.webp"
                alt="Two people talking over coffee beside the Ljubljanica in central Ljubljana"
                width="1920"
                height="1280"
                fetchPriority="high"
              />
            </figure>
          </section>

          <section className="landing-loop" id="how-it-works">
            <LandingReveal className="landing-section-copy">
              <h2>Conversation is the lesson.</h2>
              <p>
                Choose a situation, speak or type, and keep the exchange moving. Slovely helps after
                every turn without interrupting your train of thought.
              </p>
            </LandingReveal>
            <div className="loop-sequence">
              <LandingReveal as="article" delay={0.04} y={20}>
                <span>Speak</span>
                <h3>Say what you would say outside.</h3>
                <p>
                  Practice by voice or text in situations that matter to your life in Slovenia.
                </p>
              </LandingReveal>
              <LandingReveal as="article" delay={0.1} y={20}>
                <span>Notice</span>
                <h3>Fix what changes the meaning.</h3>
                <p>Get concise corrections with enough explanation to understand the pattern.</p>
              </LandingReveal>
              <LandingReveal as="article" delay={0.16} y={20}>
                <span>Try again</span>
                <h3>Make the better version yours.</h3>
                <p>
                  Use a natural alternative in the next reply and build confidence through use.
                </p>
              </LandingReveal>
            </div>
          </section>

          <section className="landing-places" id="why-slovely">
            <LandingReveal className="places-copy">
              <h2>Built for the life you have here.</h2>
              <p>
                Practice the conversations around work, study, errands, neighbors, and the plans that
                take you across Slovenia.
              </p>
            </LandingReveal>
            <LandingReveal className="place-photo place-photo-bled" as="figure" y={36}>
              <div className="place-photo-media">
                <img
                  src="/images/bled-walk.webp"
                  alt="Two people talking while walking beside Lake Bled"
                  width="1600"
                  height="1200"
                  loading="lazy"
                />
              </div>
              <figcaption>Weekend plans and everyday small talk</figcaption>
            </LandingReveal>
            <LandingReveal
              className="place-photo place-photo-piran"
              as="figure"
              delay={0.08}
              y={36}
            >
              <div className="place-photo-media">
                <img
                  src="/images/piran-market.webp"
                  alt="A shopper speaking with a produce vendor near Tartini Square in Piran"
                  width="1600"
                  height="1200"
                  loading="lazy"
                />
              </div>
              <figcaption>Shopping, questions, and quick exchanges</figcaption>
            </LandingReveal>
          </section>

          <section className="landing-feedback">
            <LandingReveal className="feedback-statement">
              <h2 className="story-text" aria-label="Corrections that stay with you">
                {"Corrections that stay with you".split(" ").map((word) => (
                  <span className="story-word" key={word}>
                    {word}{" "}
                  </span>
                ))}
              </h2>
              <p>
                Slovely separates mistakes from optional fluency tips, so useful feedback never
                becomes a wall of red ink.
              </p>
            </LandingReveal>
            <LandingReveal className="feedback-example" delay={0.08} y={24}>
              <span>What you said</span>
              <p className="feedback-example-old">Danes grem na banka.</p>
              <span>Focused correction</span>
              <p>Danes grem na banko.</p>
              <span>More natural</span>
              <p>Danes skočim do banke.</p>
            </LandingReveal>
          </section>

          <section className="landing-final" id="pricing">
            <LandingReveal y={20}>
              {/* Restore when web is supported:
              <p>
                Start with a free practice allowance. Continue with one subscription across web
                and Telegram.
              </p>
              */}
              <p>Your next Slovenian conversation starts in Telegram.</p>
              <h2>Your next Slovenian conversation can start here.</h2>
              <Link className="landing-cta" to="/get">
                Try Slovely <ArrowRight size={19} weight="bold" />
              </Link>
            </LandingReveal>
          </section>
        </main>

        <LandingFooter />
      </div>
    </LandingMotion>
  );
}

/* Web sign-in dialog temporarily disabled. Uncomment with SignInMethods when the web UI ships.
export function AuthScreenWithSignIn() {
  const [signInOpen, setSignInOpen] = useState(false);
  const openSignIn = () => setSignInOpen(true);
  return (
    <Dialog.Root open={signInOpen} onOpenChange={setSignInOpen}>
      ...landing...
      <Dialog.Portal>
        <Dialog.Overlay className="dialog-overlay landing-dialog-overlay" />
        <Dialog.Content className="dialog-content landing-dialog-content">
          <Dialog.Title>Try Slovely</Dialog.Title>
          <Dialog.Description>
            Choose an account to start or continue your Slovenian practice.
          </Dialog.Description>
          <SignInMethods />
          <Dialog.Close className="icon-button dialog-close" aria-label="Close">
            <X size={20} />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
*/
