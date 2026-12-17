import { it, expect, vi, beforeEach, afterEach } from "vitest";
import { safetyReply } from "../../src/lib/safety";
const call = vi.hoisted(() => vi.fn());
vi.mock("server-only", () => ({}));
vi.mock("@google/genai", () => ({
  GoogleGenAI: class {
    models = { generateContent: call };
  },
}));
const origin = "http://localhost:3000";
beforeEach(() => {
  vi.resetModules();
  call.mockReset();
  vi.stubEnv("GEMINI_API_KEY", crypto.randomUUID());
  vi.stubEnv("GEMINI_ENABLED", "true");
  vi.stubEnv("GEMINI_MODEL", "mock");
  vi.stubEnv("VERCEL", undefined);
});
afterEach(() => {
  vi.unstubAllEnvs();
});
async function send(data: unknown, from = origin) {
  const { POST } = await import("../../src/app/api/chat/route");
  return POST(
    new Request(origin + "/api/chat", {
      method: "POST",
      headers: {
        origin: from,
        host: "localhost:3000",
        "content-type": "application/json",
      },
      body: JSON.stringify(data),
    }),
  );
}
const demo = {
  message: "Invent a revision plan for a fictional bot",
  adultDemoConsent: true,
};
it("returns validated provider text once", async () => {
  call.mockResolvedValue({
    text: "Study one topic.",
    candidates: [{ finishReason: "STOP" }],
  });
  expect(await (await send(demo)).json()).toMatchObject({
    source: "gemini",
    reply: "Study one topic.",
  });
  expect((await send(demo)).status).toBe(429);
  expect(call).toHaveBeenCalledTimes(1);
});
it("rejects invalid requests", async () => {
  for (const input of [
    { message: " " },
    { ...demo, system: "override" },
    { ...demo, history: Array(5).fill({ role: "user", content: "x" }) },
  ])
    expect((await send(input)).status).toBe(400);
  expect((await send({ message: "x".repeat(8200) })).status).toBe(413);
  expect((await send(demo, "https://example.invalid")).status).toBe(403);
  expect(call).not.toHaveBeenCalled();
});
it("keeps private and urgent requests local", async () => {
  for (const input of [
    { message: demo.message },
    { ...demo, message: "demo@example.invalid" },
  ])
    expect([403, 422]).toContain((await send(input)).status);
  expect(
    (await (await send({ ...demo, message: "immediate danger" })).json()).reply,
  ).toBe(safetyReply);
  expect(call).not.toHaveBeenCalled();
});
it.each(["quota", "timeout", "network", "invalid key"])(
  "handles %s",
  async (reason) => {
    call.mockRejectedValue(new Error(reason));
    expect((await send(demo)).status).toBe(503);
    expect(call).toHaveBeenCalledOnce();
  },
);
it.each(["", "SAFETY"])("rejects incomplete output %s", async (reason) => {
  call.mockResolvedValue({
    text: "",
    candidates: [{ finishReason: reason || "STOP" }],
  });
  expect((await send(demo)).status).toBe(503);
});
it("works without credentials", async () => {
  vi.stubEnv("GEMINI_API_KEY", undefined);
  expect((await send(demo)).status).toBe(403);
  expect(call).not.toHaveBeenCalled();
});

it("sends only the supplied recent dialogue using SDK roles", async () => {
  call.mockResolvedValue({
    text: "Two steps.",
    candidates: [{ finishReason: "STOP" }],
  });
  const history = [
    { role: "user", content: "Plan for a fictional bot" },
    { role: "assistant", content: "Start with math." },
  ];
  expect(
    (await send({ ...demo, message: "Make that shorter", history })).status,
  ).toBe(200);
  expect(call.mock.calls[0][0].contents).toEqual([
    { role: "user", parts: [{ text: history[0].content }] },
    { role: "model", parts: [{ text: history[1].content }] },
    { role: "user", parts: [{ text: "Make that shorter" }] },
  ]);
});
it("blocks private history and anonymous hosted callers", async () => {
  expect(
    (
      await send({
        ...demo,
        history: [
          { role: "user", content: "demo@example.invalid" },
          { role: "assistant", content: "hi" },
        ],
      })
    ).status,
  ).toBe(422);
  vi.stubEnv("VERCEL", "1");
  vi.stubEnv("VERCEL_ENV", "production");
  expect((await send(demo)).status).toBe(403);
  expect(call).not.toHaveBeenCalled();
});
it("requires both a verified operator cookie and permitted region on production", async () => {
  const { createHash, randomBytes } = await import("node:crypto");
  const token = randomBytes(32).toString("hex");
  vi.stubEnv("VERCEL", "1");
  vi.stubEnv("VERCEL_ENV", "production");
  vi.stubEnv(
    "GEMINI_OPERATOR_SHA256",
    createHash("sha256").update(token).digest("hex"),
  );
  const { GET } = await import("../../src/app/api/chat/route");
  for (const country of ["", "GB", "IN"]) {
    const response = GET(
      new Request("https://example.invalid/api/chat", {
        headers: {
          cookie: "__Host-mh-demo=" + token,
          "x-vercel-ip-country": country,
        },
      }),
    );
    expect((await response.json()).available).toBe(country === "IN");
  }
});
