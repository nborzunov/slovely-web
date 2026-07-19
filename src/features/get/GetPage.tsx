import {
  AppleLogo,
  ArrowRight,
  Globe,
  GooglePlayLogo,
  TelegramLogo,
} from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { telegramBotUrl } from "../../shared/config/env";
import { LandingFooter } from "../auth/LandingChrome";
import { LandingMotion } from "../auth/LandingMotion";

type Platform = {
  id: string;
  name: string;
  description: string;
  icon: ReactNode;
  status: "available" | "coming-soon";
  href?: string | null;
  cta?: string;
};

function platforms(): Platform[] {
  return [
    {
      id: "telegram",
      name: "Telegram",
      description: "Practise Slovenian in chat with voice and text.",
      icon: <TelegramLogo size={28} weight="fill" />,
      status: "available",
      href: telegramBotUrl,
      cta: "Open in Telegram",
    },
    {
      id: "web",
      name: "Web",
      description: "Full practice experience in the browser.",
      icon: <Globe size={28} weight="duotone" />,
      status: "coming-soon",
    },
    {
      id: "ios",
      name: "iOS",
      description: "Native app for iPhone and iPad.",
      icon: <AppleLogo size={28} weight="fill" />,
      status: "coming-soon",
    },
    {
      id: "android",
      name: "Android",
      description: "Native app for Android phones and tablets.",
      icon: <GooglePlayLogo size={28} weight="fill" />,
      status: "coming-soon",
    },
  ];
}

export function GetPage() {
  return (
    <LandingMotion>
      <div className="landing-page get-page">
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <header className="landing-nav get-nav">
          <Link className="landing-wordmark" to="/" aria-label="Slovely home">
            Slovely
          </Link>
        </header>

        <main id="main" className="get-main">
          <header className="get-hero">
            <h1>Get Slovely</h1>
            <p>Choose where you want to practise. Telegram is ready now.</p>
          </header>

          <ul className="get-platforms" aria-label="Available platforms">
            {platforms().map((platform) => {
              const available = platform.status === "available" && Boolean(platform.href);
              return (
                <li
                  key={platform.id}
                  className={
                    available
                      ? "get-platform get-platform-available"
                      : "get-platform get-platform-soon"
                  }
                >
                  <span className="get-platform-icon" aria-hidden>
                    {platform.icon}
                  </span>
                  <div className="get-platform-copy">
                    <h2>{platform.name}</h2>
                    <p>{platform.description}</p>
                  </div>
                  {available ? (
                    <a
                      className="landing-cta get-platform-cta"
                      href={platform.href!}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {platform.cta} <ArrowRight size={18} weight="bold" />
                    </a>
                  ) : (
                    <span className="get-platform-badge">Coming soon</span>
                  )}
                </li>
              );
            })}
          </ul>
        </main>

        <LandingFooter />
      </div>
    </LandingMotion>
  );
}
