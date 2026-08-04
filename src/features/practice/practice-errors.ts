import type { ApiError } from "../../shared/api/types";

export function practiceErrorMessage(
  error: ApiError,
  t: (key: string, options?: Record<string, unknown>) => string,
): string {
  if (error.kind === "offline") return t("offline");
  if (error.kind === "rate-limit") {
    return error.retryAfter
      ? t("practiceBusyWithWait", { seconds: error.retryAfter })
      : t("practiceBusy");
  }
  if (error.kind === "server" || error.kind === "unknown") {
    return error.message.toLowerCase().includes("voice")
      ? t("voiceUnavailable")
      : t("practiceUnavailable");
  }
  if (error.kind === "paywall") return error.paywall?.message ?? error.message;
  return error.message;
}
