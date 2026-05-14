import { test, expect } from "@playwright/test";

test("generate memes", async ({ page }) => {
  await page.goto("http://localhost:5173");
  await page.click("#generate-btn", { force: true });
  await expect(page.locator("img")).toBeVisible();
});
