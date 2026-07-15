import { afterEach, describe, expect, it, vi } from "vitest";
import { sessionController } from "./session-controller";

afterEach(() => {
  sessionController.clear();
  vi.restoreAllMocks();
});

describe("session refresh", () => {
  it("coordinates concurrent refresh calls", async () => {
    const fetchMock = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(
        JSON.stringify({
          access_token: "new-access",
          refresh_token: "rotated",
          token_type: "bearer",
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );
    const [first, second] = await Promise.all([
      sessionController.refresh(),
      sessionController.refresh(),
    ]);
    expect(first).toBe("new-access");
    expect(second).toBe("new-access");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("clears local session after refresh failure", async () => {
    sessionController.establish({
      access_token: "old",
      refresh_token: "old-refresh",
      token_type: "bearer",
    });
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response(null, { status: 401 }));
    await expect(sessionController.refresh()).rejects.toThrow("Session expired");
    expect(sessionController.token).toBeNull();
  });
});
