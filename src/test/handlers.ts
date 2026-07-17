import { delay, http, HttpResponse } from "msw";
import { env } from "../shared/config/env";

export const mockSettings = {
  user_id: 42,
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
};

export const handlers = [
  http.post(`${env.VITE_API_URL}/v1/auth/refresh`, () =>
    HttpResponse.json({ access_token: "access", refresh_token: "cookie", token_type: "bearer" }),
  ),
  http.get(`${env.VITE_API_URL}/v1/users/me`, () =>
    HttpResponse.json({
      user_id: 42,
      created_at: new Date().toISOString(),
      last_seen_at: new Date().toISOString(),
      is_admin: false,
      linked_providers: ["telegram", "google"],
      is_premium: false,
      billable_usage: 4,
      free_trial_limit: 10,
    }),
  ),
  http.get(`${env.VITE_API_URL}/v1/me/settings`, () => HttpResponse.json(mockSettings)),
  http.patch(`${env.VITE_API_URL}/v1/me/settings`, async ({ request }) =>
    HttpResponse.json({ ...mockSettings, ...((await request.json()) as object) }),
  ),
  http.get(`${env.VITE_API_URL}/v1/users/me/history`, () =>
    HttpResponse.json({ turns: [], next_cursor: null }),
  ),
  http.post(`${env.VITE_API_URL}/v1/me/messages`, () =>
    HttpResponse.json({
      reply: "Zelo dobro.",
      correction: null,
      timings: {},
      integration_errors: [],
      tts_failed: false,
      idempotent_replay: false,
      replay_status: "none",
      voice_degraded: false,
    }),
  ),
];

export const scenarioHandlers = {
  loading: http.get(`${env.VITE_API_URL}/v1/users/me/history`, async () => {
    await delay("infinite");
    return HttpResponse.json({});
  }),
  validation: http.patch(`${env.VITE_API_URL}/v1/me/settings`, () =>
    HttpResponse.json({ detail: "Invalid setting" }, { status: 422 }),
  ),
  auth: http.get(`${env.VITE_API_URL}/v1/users/me`, () =>
    HttpResponse.json({ detail: "Unauthorized" }, { status: 401 }),
  ),
  rateLimit: http.post(`${env.VITE_API_URL}/v1/me/messages`, () =>
    HttpResponse.json({ detail: "Try later" }, { status: 429, headers: { "Retry-After": "12" } }),
  ),
  paywall: http.post(`${env.VITE_API_URL}/v1/me/messages`, () =>
    HttpResponse.json(
      {
        detail: "You've used all 10 free practice messages.",
        paywall: {
          message: "You've used all 10 free practice messages.",
          checkout_url: "https://checkout.stripe.com/test",
        },
      },
      { status: 403 },
    ),
  ),
  server: http.get(`${env.VITE_API_URL}/v1/users/me/history`, () =>
    HttpResponse.json({ detail: "Unavailable" }, { status: 503 }),
  ),
};
