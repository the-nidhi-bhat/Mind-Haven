import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page, baseURL }) => {
  await page.route("**/*", (route) =>
    route
      .request()
      .url()
      .startsWith(baseURL + "/")
      ? route.continue()
      : route.abort(),
  );
});
test("protected route and guest session", async ({ page }) => {
  await page.goto("/journey.html");
  await expect(page).toHaveURL(/sign-in$/);
  await expect(page.locator("html")).toHaveAttribute(
    "data-theme",
    /light|dark/,
  );
  await page.locator("#guestBtn").click();
  await expect(page).toHaveURL(/journey$/);
  await expect(page.locator("#miniCalendar")).not.toBeEmpty();
  await page.reload();
  expect(await page.evaluate(() => sessionStorage.mh_user)).toBe("guest_user");
});
test("sign up stores a salted verifier", async ({ page }) => {
  await page.goto("/sign-in");
  await expect(page.locator("html")).toHaveAttribute(
    "data-theme",
    /light|dark/,
  );
  await page.locator("#tabSignUp").click();
  await page.locator("#email").fill("demo@example.invalid");
  await page.locator("#password").fill(crypto.randomUUID());
  await page.locator("#submitBtn").click();
  await expect(page).toHaveURL(/journey$/, { timeout: 12000 });
  const flags = await page.evaluate(() => {
    const [user] = JSON.parse(localStorage.mh_users_db);
    return [!!user.hash, !!user.salt, "password" in user];
  });
  expect(flags).toEqual([true, true, false]);
});
test("local chat handles markup as text", async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.mh_user = "guest_user";
  });
  await page.goto("/chatbot2.html");
  await expect(page.locator(".bot-msg")).toHaveCount(3);
  await page.locator("#user-input").fill("<b>hello</b>");
  await page.locator("#user-input").press("Enter");
  await expect(page.locator(".user-msg")).toContainText("<b>hello</b>");
  await expect(page.locator(".bot-msg")).toHaveCount(4);
});
test("dashboard home link preserves theme interaction", async ({ page }) => {
  await page.addInitScript(() => {
    sessionStorage.mh_user = "guest_user";
  });
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/journey");
  await expect(page.locator("#miniCalendar")).not.toBeEmpty();
  await page.locator("a.logo").click();
  await expect(page).toHaveURL("/");
  await expect(page.locator("html")).toHaveAttribute(
    "data-theme",
    /light|dark/,
  );
  await page.locator("#themeToggle").click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect(errors).toEqual([]);
});
