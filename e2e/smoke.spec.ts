import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("signed-out experience is responsive and keyboard reachable", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "Speak Slovenian like you live here.",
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

for (const legalPage of [
  { path: "/terms", heading: "Terms of Use" },
  { path: "/privacy", heading: "Privacy Notice" },
]) {
  test(`${legalPage.heading} is public and accessible`, async ({ page }) => {
    await page.goto(legalPage.path);
    await expect(page.getByRole("heading", { name: legalPage.heading, level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: "Back to Slovely" })).toBeVisible();
    const accessibility = await new AxeBuilder({ page }).analyze();
    expect(
      accessibility.violations.filter((item) =>
        ["critical", "serious"].includes(item.impact ?? ""),
      ),
    ).toEqual([]);
  });
}

test("Try Slovely opens the platforms page", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("link", { name: /Try Slovely/i })
    .first()
    .click();
  await expect(page).toHaveURL(/\/get$/);
  await expect(page.getByRole("heading", { name: "Get Slovely" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Telegram" })).toBeVisible();
  await expect(page.getByText("Coming soon").first()).toBeVisible();
});

test("web app routes are not publicly available", async ({ page }) => {
  await page.goto("/practice");
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Back to home" })).toBeVisible();
});
