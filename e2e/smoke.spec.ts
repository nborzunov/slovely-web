import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("signed-out experience is responsive and keyboard reachable", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "Practice speaking Slovenian. Get better every day.",
    }),
  ).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toBeVisible();
  await expect(page.locator("body")).not.toHaveCSS("overflow-x", "scroll");
  const accessibility = await new AxeBuilder({ page }).analyze();
  expect(
    accessibility.violations.filter((item) => ["critical", "serious"].includes(item.impact ?? "")),
  ).toEqual([]);
});

test("linked learner sees mixed Telegram and web history", async ({ page }) => {
  await page.route("http://localhost:8080/v1/**", async (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === "/v1/auth/refresh")
      return route.fulfill({
        json: { access_token: "access", refresh_token: "rotated", token_type: "bearer" },
      });
    if (path === "/v1/users/me")
      return route.fulfill({
        json: {
          user_id: 42,
          created_at: "2026-07-01T10:00:00Z",
          last_seen_at: "2026-07-15T10:00:00Z",
          is_admin: false,
          linked_providers: ["telegram", "google"],
        },
      });
    if (path === "/v1/me/settings")
      return route.fulfill({
        json: {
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
        },
      });
    if (path === "/v1/users/me/history")
      return route.fulfill({
        json: {
          turns: [
            {
              id: 2,
              user_content: "Danes sem šel v mesto.",
              input_source: "text",
              source_platform: "web",
              ai_reply_text: "Kaj si tam počel?",
              correction: null,
              has_audio: false,
              created_at: "2026-07-15T10:00:00Z",
            },
            {
              id: 1,
              user_content: "Rad bi vadil slovenščino.",
              input_source: "voice",
              source_platform: "telegram",
              ai_reply_text: "Z veseljem. Začniva.",
              correction: null,
              has_audio: false,
              created_at: "2026-07-14T10:00:00Z",
            },
          ],
          next_cursor: null,
        },
      });
    return route.fulfill({ status: 404, json: { detail: "Not mocked" } });
  });

  await page.goto("/");
  await expect(page.getByRole("heading", { name: "A living conversation." })).toBeVisible();
  await expect(page.getByText("Audio message sent via Telegram")).toBeVisible();
  await expect(page.getByText("Danes sem šel v mesto.")).toBeVisible();
});
