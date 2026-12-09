import { expect, test } from "@playwright/test";

test("validates and submits the welcome form", async ({ page }) => {
  await page.goto("/");
  const input = page.getByRole("textbox", { name: "Name" });
  await page.getByRole("button", { name: "Say hello" }).click();
  await expect(input).toHaveAttribute("aria-invalid", "true");
  await expect(page.getByRole("alert")).toBeVisible();
  await input.fill(" Ada ");
  await page.getByRole("button", { name: "Say hello" }).click();
  await expect(page.getByText("Hello, Ada!")).toBeVisible();
  await expect(page.getByRole("alert")).toHaveCount(0);
});
