import { env } from "../config/env";
import { ApiError, type TokenPair } from "../api/types";

type SessionExpired = () => void;

class SessionController {
  private accessToken: string | null = null;
  private refreshPromise: Promise<string> | null = null;
  private listeners = new Set<SessionExpired>();

  get token() {
    return this.accessToken;
  }

  establish(tokens: TokenPair) {
    this.accessToken = tokens.access_token;
  }

  clear() {
    this.accessToken = null;
  }

  subscribe(listener: SessionExpired) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  async refresh(notifyExpiry = true): Promise<string> {
    if (this.refreshPromise) return this.refreshPromise;
    this.refreshPromise = fetch(`${env.VITE_API_URL}/v1/auth/refresh`, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    })
      .then(async (response) => {
        if (!response.ok) throw new ApiError("Session expired", response.status, "auth");
        const tokens = (await response.json()) as TokenPair;
        this.establish(tokens);
        return tokens.access_token;
      })
      .catch((error: unknown) => {
        this.clear();
        if (notifyExpiry) this.listeners.forEach((listener) => listener());
        throw error;
      })
      .finally(() => {
        this.refreshPromise = null;
      });
    return this.refreshPromise;
  }
}

export const sessionController = new SessionController();
