import { test, expect } from "@playwright/test";
import { readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
test.beforeEach(async ({ page, baseURL }, info) => {
  await page.route("**/*", (r) =>
    r
      .request()
      .url()
      .startsWith(baseURL + "/")
      ? r.continue()
      : r.abort(),
  );
  if (info.title.startsWith("login from")) return;
  await page.addInitScript(() => {
    if (window !== window.top) return;
    sessionStorage.mh_user = "guest_user";
    sessionStorage["haven:guest:mh_stress_assessment"] = JSON.stringify({
      userEmail: "guest_user",
      totalScore: 6,
      level: "low",
    });
  });
});
test("all page modules mount without browser errors", async ({ page }) => {
  test.setTimeout(150000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(page.url() + " " + e.message));
  const routes = [
    "",
    ...readdirSync("src/app").filter((p) =>
      existsSync(join("src/app", p, "page.tsx")),
    ),
  ];
  expect(routes.length).toBeGreaterThanOrEqual(34);
  for (const path of routes) {
    const response = await page.goto("/" + path);
    expect(response?.ok(), path).toBeTruthy();
    await page.waitForTimeout(400);
    await expect(page.locator("body")).not.toContainText("Application error");
  }
  expect(errors).toEqual([]);
});
test("stopping box breathing cancels the phase transition", async ({
  page,
}) => {
  await page.goto("/breathing");
  await page.locator("#startBtn").click();
  await expect(page.locator("#instruction")).toHaveText("Inhale");
  await page.locator("#stopBtn").click();
  await page.waitForTimeout(1100);
  await expect(page.locator("#breathingText")).toBeEmpty();
});
test("saved wins survive reload and can be deleted", async ({ page }) => {
  await page.goto("/wins");
  await expect(page.locator("html")).toHaveAttribute(
    "data-theme",
    /light|dark/,
  );
  await page.locator("#winInput").fill("Finished the demo");
  await page.locator("#winInput").press("Enter");
  await expect(page.locator("#winCount")).toHaveText("1");
  await page.reload();
  await expect(
    page.getByText("Finished the demo", { exact: false }),
  ).toBeVisible();
  page.once("dialog", (d) => d.accept());
  await page.locator(".delete-btn").first().click();
  await expect(page.locator("#winCount")).toHaveText("0");
});
test("assessment can advance and return to a saved answer", async ({
  page,
}) => {
  await page.goto("/assessment");
  await page.locator("#ageBand").selectOption({ index: 1 });
  await page.locator("#profession").selectOption({ index: 1 });
  await page.locator("#profileNext").click();
  await page.locator("#questionContainer label").first().click();
  await page.locator('[data-action="nextQuestion"]').click();
  await page.locator('[data-action="previousQuestion"]').click();
  await expect(page.locator("#questionContainer input").first()).toBeChecked();
});
test("journal text survives reload and renders as plain text", async ({
  page,
}) => {
  await page.goto("/journal");
  await expect(page.locator("html")).toHaveAttribute(
    "data-theme",
    /light|dark/,
  );
  await page.locator('[data-mood="4"]').first().click();
  await page.locator("#journalText").fill("<b>College demo</b>");
  await page.locator("#saveEntry").click();
  await expect(page.locator("#totalEntries")).toHaveText("1");
  await page.reload();
  await expect(page.locator("#entriesHistory")).toContainText(
    "<b>College demo</b>",
  );
});
test("switching focus modes sets the correct duration", async ({ page }) => {
  await page.goto("/pomodoro");
  await page.locator("#btn-short").click();
  await expect(page.locator("#timer")).toHaveText("05:00");
  await page.locator("#btn-long").click();
  await expect(page.locator("#timer")).toHaveText("15:00");
});
test("login from a stored account reaches the dashboard", async ({ page }) => {
  await page.goto("/sign-in");
  await page.evaluate(() => sessionStorage.removeItem("mh_user"));
  await page.goto("/sign-in");
  await expect(page.locator("html")).toHaveAttribute(
    "data-theme",
    /light|dark/,
  );
  const password = crypto.randomUUID();
  await page.locator("#tabSignUp").click();
  await page.locator("#email").fill("college@example.invalid");
  await page.locator("#password").fill(password);
  await page.locator("#submitBtn").click();
  await expect(page).toHaveURL(/journey$/);
  await page.evaluate(() => {
    localStorage.removeItem("mh_user");
    sessionStorage.removeItem("mh_user");
  });
  await page.goto("/sign-in");
  await page.locator("#email").fill("college@example.invalid");
  await page.locator("#password").fill(password);
  await page.locator("#submitBtn").click();
  await expect(page).toHaveURL(/journey$/);
});
