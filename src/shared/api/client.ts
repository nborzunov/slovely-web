import { apiFetch } from "./transport";
import type {
  HistoryPage,
  HowToSayResponse,
  MessageRequest,
  MessageResponse,
  Settings,
  SettingsPatch,
  TokenPair,
  TranscribeResponse,
  UserMe,
} from "./types";

const json = (value: unknown) => JSON.stringify(value);

export const api = {
  authTelegram: (payload: Record<string, unknown>) =>
    apiFetch<TokenPair>("/v1/auth/telegram", { method: "POST", body: json(payload) }, false),
  authGoogle: (idToken: string) =>
    apiFetch<TokenPair>(
      "/v1/auth/google",
      { method: "POST", body: json({ id_token: idToken }) },
      false,
    ),
  me: () => apiFetch<UserMe>("/v1/users/me"),
  settings: () => apiFetch<Settings>("/v1/me/settings"),
  updateSettings: (values: SettingsPatch) =>
    apiFetch<Settings>("/v1/me/settings", { method: "PATCH", body: json(values) }),
  reset: () => apiFetch<Settings>("/v1/me/reset-conversation", { method: "POST" }),
  history: (before?: number) =>
    apiFetch<HistoryPage>(`/v1/users/me/history?limit=50${before ? `&before=${before}` : ""}`),
  message: (request: MessageRequest) =>
    apiFetch<MessageResponse>("/v1/me/messages", { method: "POST", body: json(request) }),
  howToSay: (text: string) =>
    apiFetch<HowToSayResponse>("/v1/me/how-to-say", { method: "POST", body: json({ text }) }),
  opener: () => apiFetch<MessageResponse>("/v1/me/messages/opener", { method: "POST" }),
  track: (eventName: string, metadata?: Record<string, unknown>) =>
    apiFetch("/v1/analytics/events", {
      method: "POST",
      body: json({
        event_name: eventName,
        source_service: "slovely-web",
        metadata,
      }),
    }),
  transcribe: (file: Blob) => {
    const form = new FormData();
    form.append("file", file, "recording.webm");
    return apiFetch<TranscribeResponse>("/v1/me/voice/transcribe", { method: "POST", body: form });
  },
  linkTelegram: (telegram: Record<string, unknown>) =>
    apiFetch<void>("/v1/auth/link", {
      method: "POST",
      body: json({ provider: "telegram", telegram }),
    }),
  linkGoogle: (idToken: string) =>
    apiFetch<void>("/v1/auth/link", {
      method: "POST",
      body: json({ provider: "google", id_token: idToken }),
    }),
  logout: () => apiFetch<void>("/v1/auth/logout", { method: "POST" }, false),
};
