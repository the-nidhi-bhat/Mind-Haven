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
  await expect(page).toHaveTitle("Focus Timer");
  await page.locator("#btn-short").click();
  await expect(page.locator("#timer")).toHaveText("05:00");
  await page.locator("#btn-long").click();
  await expect(page.locator("#timer")).toHaveText("15:00");
});
test("login from a stored account reaches the dashboard", async ({ page }) => {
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
  await expect(page.locator("#miniCalendar")).not.toBeEmpty();
  await page.locator('[aria-label="Sign Out"]').click();
  await expect(page).toHaveURL(/sign-in$/);
  await expect(page.locator("html")).toHaveAttribute(
    "data-theme",
    /light|dark/,
  );
  await page.locator("#email").fill("college@example.invalid");
  await page.locator("#password").fill(password);
  await page.locator("#submitBtn").click();
  await expect(page).toHaveURL(/journey$/);
});
test("dashboard calendar and navigation retain their layout", async ({
  page,
}) => {
  await page.goto("/journey");
  await expect(page.locator("#miniCalendar")).toHaveCSS("display", "grid");
  await expect(page.locator("#miniCalendar > div")).toHaveCount(
    await page.evaluate(() => {
      const now = new Date();
      return (
        7 +
        new Date(now.getFullYear(), now.getMonth(), 1).getDay() +
        new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate()
      );
    }),
  );
  await expect(page.locator(".nav-right")).toHaveCSS("gap", "10px");
  await page.locator("#themeToggle").click();
  await expect(page.locator("#themeLabel")).toHaveText("Light");
  await page.goto("/games");
  await expect(page.locator(".nav-right")).toHaveCSS("gap", "16px");
  await expect(page.locator(".nav-right")).toHaveCSS("display", "flex");
});
test("mood note persists and is escaped", async ({ page }) => {
  await page.goto("/mood-tracker");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.locator("#moodScale [data-mood]").first().click();
  await page.locator("#moodNote").fill("<b>fictional study break</b>");
  await page.locator("#saveMood").click();
  await expect(page.locator("#moodHistory")).toContainText(
    "<b>fictional study break</b>",
  );
  await page.reload();
  await expect(page.locator("#moodHistory")).toContainText(
    "<b>fictional study break</b>",
  );
});
test("meditation audio controls handle playback and pause", async ({
  page,
}) => {
  await page.addInitScript(() => {
    HTMLMediaElement.prototype.play = async function () {
      this.dataset.playing = "yes";
    };
    HTMLMediaElement.prototype.pause = function () {
      this.dataset.playing = "no";
    };
  });
  await page.goto("/meditation");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.locator("#musicToggle").click();
  await expect(page.locator("#bgMusic")).toHaveAttribute("data-playing", "yes");
  await page.locator("#musicToggle").click();
  await expect(page.locator("#bgMusic")).toHaveAttribute("data-playing", "no");
});
test("text-only chat keeps local commands", async ({ page }) => {
  await page.goto("/chatbot");
  await expect(page.locator(".bot-msg")).toHaveCount(3);
  await expect(page.locator("#mic-btn")).toHaveCount(0);
  await page.locator("#user-input").fill("show tasks");
  await page.locator("#send-btn").click();
  await expect(page.locator(".bot-msg").last()).toContainText("Task Manager");
});

test.describe("individual tool controls", () => {
  test("maze keyboard movement redraws the player", async ({ page }) => {
    await page.goto("/maze-runner");
    await expect(page.locator("body")).toHaveAttribute("data-theme", "light");
    const tile = () =>
      page
        .locator("#canvas")
        .evaluate((canvas) =>
          Array.from(
            (canvas as HTMLCanvasElement)
              .getContext("2d")!
              .getImageData(45, 45, 1, 1).data,
          ),
        );
    const initial = await tile();
    await page.keyboard.press("ArrowRight");
    await expect.poll(tile).not.toEqual(initial);
  });
  test("game controls and drawing tools", async ({ page }) => {
    test.setTimeout(120000);
    for (const [route, selector] of [
      ["focus-dot", "#btn-fast"],
      ["mandala-art", ".symmetry-btn:first-of-type"],
      ["sand-draw", '[data-type="water"]'],
      ["tap-breathe", "#btn-4-7-8"],
      ["wave-painter", "#btn-energy"],
      ["zen-garden", "#btn-erase"],
    ]) {
      await page.goto("/" + route);
      if (route === "focus-dot")
        await expect(page.locator("#gameArea .ball").first()).toBeAttached();
      else if (route === "mandala-art" || route === "sand-draw")
        await expect(page.locator("#canvas")).toHaveAttribute(
          "width",
          String(page.viewportSize()!.width),
        );
      else if (route === "zen-garden")
        await expect
          .poll(() =>
            page
              .locator("#canvas")
              .evaluate(
                (el) =>
                  (el as HTMLCanvasElement)
                    .getContext("2d")!
                    .getImageData(1, 1, 1, 1).data[3],
              ),
          )
          .toBeGreaterThan(0);
      else
        await expect(page.locator("html")).toHaveAttribute(
          "data-theme",
          /light|dark/,
        );
      const control = page.locator(selector).first();
      await control.click();
      await expect(control, route).toHaveClass(/active/);
    }
    await page.goto("/memory-flip");
    await page.locator("#gameGrid .card").first().click();
    await expect(page.locator("#gameGrid .flip")).toHaveCount(1);
    await page.goto("/word-unwind");
    await expect(page.locator("#scrambleWord")).not.toBeEmpty();
    await page.locator(".hint-btn").click();
    await expect(page.locator("#hintText")).not.toBeEmpty();
  });
  test("bubble, sequence and arithmetic games keep working without audio", async ({
    page,
  }) => {
    await page.addInitScript(() =>
      Object.defineProperty(window, "AudioContext", { value: undefined }),
    );
    await page.goto("/bubble-pop");
    await page
      .locator("#gameArea .bubble")
      .first()
      .dispatchEvent("pointerdown");
    await expect(page.locator("#score")).toHaveText("1");
    await page.goto("/echo-sequences");
    await page.locator("#startBtn").click();
    await expect(page.locator("#startBtn")).toBeHidden();
    await page.goto("/math-harmony");
    await expect(page.locator("#options button")).toHaveCount(4);
    const [a, op, b] = (await page.locator("#problem").innerText()).split(" ");
    const answer =
      op === "+"
        ? Number(a) + Number(b)
        : op === "-"
          ? Number(a) - Number(b)
          : Number(a) * Number(b);
    await page
      .getByRole("button", { name: String(answer), exact: true })
      .click();
    await expect(page.locator("#score")).toHaveText("10");
  });
  test("healing plan, kindness and moments respond to a guest", async ({
    page,
  }) => {
    await page.goto("/healing-journey");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    const week = page.locator("#weekContent");
    const initial = await week.getAttribute("class");
    await page.locator("#weekToggle").click();
    await expect(week).not.toHaveAttribute("class", initial ?? "");
    await page.goto("/kindness");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.locator(".complete-btn").click();
    await expect(page.locator("#totalCount")).toHaveText("1");
    await page.goto("/moments");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.locator("#momentInput").fill("A fictional garden");
    await page.locator(".add-btn").click();
    await expect(page.locator("#momentsList")).toContainText(
      "A fictional garden",
    );
  });
  test("music selection, yoga and settings", async ({ page }) => {
    await page.goto("/music");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await page.getByText("Insomnia Relief", { exact: true }).first().click();
    await expect(page.locator("#track-title")).toHaveText("Insomnia Relief");
    await page.goto("/yoga");
    await expect(page.locator("body")).toHaveAttribute("data-theme", "light");
    await page.locator("#breathBtn").click();
    await expect(page.locator("#breathBtn")).toHaveText("Stop");
    await page.goto("/settings");
    await expect(page.locator("#userEmail")).toHaveText("guest_user");
  });
  test("support links, login redirect and theme controls", async ({ page }) => {
    await page.goto("/login");
    await expect(page).toHaveURL(/journey$/);
    await page.goto("/crisis");
    await expect(page.locator('a[href^="tel:"]').first()).toHaveAttribute(
      "href",
      /^tel:\d+/,
    );
    for (const path of ["counselors", "positivity", "games"]) {
      await page.goto("/" + path);
      await expect(page.locator("html")).toHaveAttribute(
        "data-theme",
        /light|dark/,
      );
      const initial = await page.locator("html").getAttribute("data-theme");
      await page.locator("#themeToggle").click();
      await expect(page.locator("html")).toHaveAttribute(
        "data-theme",
        initial === "dark" ? "light" : "dark",
      );
    }
  });
});

test("chat requests consent, retries and carries only successful turns", async ({
  page,
}) => {
  let posts = 0;
  const contexts: unknown[] = [];
  await page.route("**/api/chat", async (route) => {
    if (route.request().method() === "GET")
      return route.fulfill({ json: { available: true } });
    posts++;
    contexts.push(route.request().postDataJSON().history);
    return posts === 1
      ? route.fulfill({ status: 503, json: { success: false } })
      : route.fulfill({ json: { source: "gemini", reply: "Answer " + posts } });
  });
  await page.goto("/chatbot");
  await expect(page.locator(".bot-msg")).toHaveCount(3);
  const send = async (message: string, answer: string) => {
    await page.locator("#user-input").fill(message);
    await page.locator("#send-btn").click();
    await expect(page.locator(".bot-msg").last()).toContainText(answer);
  };
  page.once("dialog", (d) => d.dismiss());
  await send("Test prompt", "Nothing sent");
  expect(posts).toBe(0);
  page.on("dialog", (d) => d.accept());
  await send("Plan for a robot", "unavailable");
  await send("Plan for a robot", "Answer 2");
  await send("In Hindi please", "Answer 3");
  expect(contexts).toEqual([
    [],
    [],
    [
      { role: "user", content: "Plan for a robot" },
      { role: "assistant", content: "Answer 2" },
    ],
  ]);
});
