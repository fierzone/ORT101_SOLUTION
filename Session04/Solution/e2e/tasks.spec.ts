import { expect, test } from "@playwright/test";

test("create, view, and delete a task on Team Board", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "Team Board" })).toBeVisible();

  const title = `E2E Task ${Date.now()}`;
  await page.getByLabel("Title").fill(title);
  await page.getByLabel("Description").fill("Verify end-to-end flow");
  await page.getByLabel("Assignee").fill("Alex");
  await page.getByRole("button", { name: "Add Task" }).click();

  await expect(page.getByRole("heading", { name: title })).toBeVisible();

  const card = page.locator("article", { hasText: title });
  await card.getByRole("button", { name: "Delete" }).click();

  await expect(page.getByRole("heading", { name: title })).toHaveCount(0);
});
