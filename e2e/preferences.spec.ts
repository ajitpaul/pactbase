import { expect, test } from "@playwright/test";

test("preference toggle preserves accessible keyboard behavior", async ({ page }) => {
  await page.goto("/");
  const button = page.getByRole("button", { name: "Compact layout" });
  await expect(button).toHaveAttribute("aria-pressed", "false");
  await page.keyboard.press("Tab");
  await expect(button).toBeFocused();
  await page.keyboard.press("Space");
  await expect(button).toHaveAttribute("aria-pressed", "true");
  await page.keyboard.press("Enter");
  await expect(button).toHaveAttribute("aria-pressed", "false");
  await expect(button).toHaveAttribute("type", "button");
});
