import { z } from "zod";

declare global {
  interface Window {
    __SLOVELY_CONFIG__?: Record<string, string>;
  }
}

const schema = z.object({
  VITE_API_URL: z.string().url().default("http://localhost:8080"),
  VITE_TELEGRAM_BOT_NAME: z.string().default(""),
  VITE_GOOGLE_CLIENT_ID: z.string().default(""),
  VITE_APP_ENV: z.enum(["development", "test", "staging", "production"]).default("development"),
});

export const env = schema.parse({ ...import.meta.env, ...window.__SLOVELY_CONFIG__ });
export const providerConfig = {
  telegramReady: env.VITE_TELEGRAM_BOT_NAME.length > 0,
  googleReady: env.VITE_GOOGLE_CLIENT_ID.length > 0,
};
export const telegramBotUrl = providerConfig.telegramReady
  ? `https://t.me/${env.VITE_TELEGRAM_BOT_NAME}`
  : null;
