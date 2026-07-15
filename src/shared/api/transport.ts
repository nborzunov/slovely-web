import { env } from "../config/env";
import { sessionController } from "../session/session-controller";
import { ApiError, type ApiErrorKind } from "./types";

function classify(status: number): ApiErrorKind {
  if (status === 401 || status === 403) return "auth";
  if (status === 400 || status === 409 || status === 422) return "validation";
  if (status === 429) return "rate-limit";
  if (status >= 500) return "server";
  return "unknown";
}

async function parseError(response: Response) {
  let message = response.statusText || "Request failed";
  try {
    const data = (await response.json()) as { detail?: string };
    if (typeof data.detail === "string") message = data.detail;
  } catch {
    // A safe status message is enough when an error body is not JSON.
  }
  return new ApiError(
    message,
    response.status,
    classify(response.status),
    response.headers.get("Retry-After") ?? undefined,
  );
}

export async function apiFetch<T>(path: string, init: RequestInit = {}, retry = true): Promise<T> {
  if (!navigator.onLine) throw new ApiError("You are offline", 0, "offline");
  const headers = new Headers(init.headers);
  if (!(init.body instanceof FormData)) headers.set("Content-Type", "application/json");
  if (sessionController.token) headers.set("Authorization", `Bearer ${sessionController.token}`);
  headers.set("X-Request-ID", crypto.randomUUID());

  let response: Response;
  try {
    response = await fetch(`${env.VITE_API_URL}${path}`, {
      ...init,
      headers,
      credentials: "include",
    });
  } catch {
    throw new ApiError("Could not reach Chatty", 0, navigator.onLine ? "unknown" : "offline");
  }

  if (response.status === 401 && retry) {
    await sessionController.refresh();
    return apiFetch<T>(path, init, false);
  }
  if (!response.ok) throw await parseError(response);
  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}
