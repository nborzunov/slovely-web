import { TelegramLogo } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { telegramBotUrl } from "../../shared/config/env";

export function LandingFooter() {
  return (
    <footer className="landing-footer">
      <span className="landing-wordmark">Slovely</span>
      <p>Slovenian practice for the life you live.</p>
      <nav aria-label="Footer">
        <Link to="/terms">Terms</Link>
        <Link to="/privacy">Privacy</Link>
        {telegramBotUrl ? (
          <a
            className="landing-footer-telegram"
            href={telegramBotUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <TelegramLogo size={18} weight="fill" aria-hidden />
            Telegram
          </a>
        ) : null}
      </nav>
    </footer>
  );
}
