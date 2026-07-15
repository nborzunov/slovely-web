import { describe, expect, it } from "vitest";
import type { ChatTurn } from "../../shared/api/types";
import { normalizeTurns } from "./Practice";

const turn = (
  id: number,
  createdAt: string,
  source: "telegram" | "web" = "telegram",
): ChatTurn => ({
  id,
  user_content: `turn ${id}`,
  input_source: id === 1 ? "voice" : "text",
  source_platform: source,
  ai_reply_text: "reply",
  correction: null,
  has_audio: false,
  created_at: createdAt,
});

describe("normalizeTurns", () => {
  it("deduplicates pages and renders mixed platforms chronologically", () => {
    const result = normalizeTurns([
      [turn(3, "2026-01-03T00:00:00Z", "web"), turn(2, "2026-01-02T00:00:00Z")],
      [turn(2, "2026-01-02T00:00:00Z"), turn(1, "2026-01-01T00:00:00Z")],
    ]);
    expect(result.map((item) => item.id)).toEqual([1, 2, 3]);
    expect(result.map((item) => item.source_platform)).toEqual(["telegram", "telegram", "web"]);
    expect(result[0]).not.toHaveProperty("audio_url");
  });
});
