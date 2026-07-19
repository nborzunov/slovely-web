import type { components } from "./generated";

export type TokenPair = components["schemas"]["TokenResponse"];
export type UserMe = components["schemas"]["UserMeResponse"];
export type Settings = components["schemas"]["UserSettings"];
export type SettingsPatch = components["schemas"]["SettingsPatch"];
export type CorrectionResult = components["schemas"]["CorrectionResult"];
export type Mistake = components["schemas"]["Mistake"];
export type FluencyTip = components["schemas"]["FluencyTip"];
export type MessageRequest = components["schemas"]["ProcessMessageRequest"];
export type MessageResponse = components["schemas"]["MessageApiResponse"];
export type TranscribeResponse = components["schemas"]["TranscribeResponse"];
export type HowToSayResponse = {
  query: string;
  phrase_text: string;
  translation: string;
  examples: string[];
  card_html: string;
};
export type SourcePlatform = "telegram" | "web";
export type ChatTurn = Omit<
  components["schemas"]["ChatTurnResponse"],
  "source_platform" | "correction"
> & {
  source_platform?: SourcePlatform;
  correction?: CorrectionResult | null;
};
export type HistoryPage = Omit<components["schemas"]["HistoryResponse"], "turns"> & {
  turns: ChatTurn[];
};

export type ApiErrorKind =
  "auth" | "paywall" | "validation" | "rate-limit" | "offline" | "server" | "unknown";

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly kind: ApiErrorKind,
    public readonly retryAfter?: string,
    public readonly paywall?: { message: string; checkoutUrl: string | null },
  ) {
    super(message);
  }
}
