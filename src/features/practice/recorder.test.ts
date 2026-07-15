import { describe, expect, it, vi } from "vitest";
import { canRecord, MAX_RECORDING_SECONDS, supportedMimeType } from "./recorder";

describe("voice recording capabilities", () => {
  it("keeps recordings within the product limit", () => expect(MAX_RECORDING_SECONDS).toBe(60));
  it("selects the first browser-supported format", () => {
    vi.stubGlobal("MediaRecorder", { isTypeSupported: (type: string) => type === "audio/mp4" });
    expect(supportedMimeType()).toBe("audio/mp4");
    expect(typeof canRecord()).toBe("boolean");
    vi.unstubAllGlobals();
  });
});
