import { it, expect, vi, beforeEach, afterEach } from "vitest";
import { demoQuestions, safetyReply } from "../../src/lib/safety";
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
const demo = { message: demoQuestions[0], adultDemoConsent: true };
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
  expect((await send({ message: "x".repeat(4100) })).status).toBe(413);
  expect((await send(demo, "https://example.invalid")).status).toBe(403);
  expect(call).not.toHaveBeenCalled();
});
it("keeps private and urgent requests local", async () => {
  for (const input of [
    { message: demo.message },
    { ...demo, message: "demo@example.invalid" },
  ])
    expect((await (await send(input)).json()).source).toBe("local");
  expect(
    (await (await send({ ...demo, message: "immediate danger" })).json()).reply,
  ).toBe(safetyReply);
  expect(call).not.toHaveBeenCalled();
});
it.each(["quota", "timeout", "network", "invalid key"])(
  "handles %s",
  async (reason) => {
    call.mockRejectedValue(new Error(reason));
    expect((await (await send(demo)).json()).source).toBe("local");
    expect(call).toHaveBeenCalledOnce();
  },
);
it.each(["", "SAFETY"])(
  "falls back on incomplete output %s",
  async (reason) => {
    call.mockResolvedValue({
      text: "",
      candidates: [{ finishReason: reason || "STOP" }],
    });
    expect((await (await send(demo)).json()).source).toBe("local");
  },
);
it("works without credentials", async () => {
  vi.stubEnv("GEMINI_API_KEY", undefined);
  expect((await (await send(demo)).json()).source).toBe("local");
  expect(call).not.toHaveBeenCalled();
});
