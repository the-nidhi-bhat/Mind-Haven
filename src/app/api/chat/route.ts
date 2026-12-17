import { z } from "zod";
import { createHash } from "node:crypto";
import { generate } from "../../../lib/gemini";
import { demoQuestions, urgent, safetyReply } from "../../../lib/safety";
export const runtime = "nodejs";
const schema = z
  .object({
    message: z.string().trim().min(1).max(500),
    adultDemoConsent: z.boolean().optional(),
    history: z
      .array(
        z
          .object({
            role: z.enum(["assistant", "user"]),
            content: z.string().trim().min(1).max(300),
          })
          .strict(),
      )
      .max(4)
      .optional(),
  })
  .strict();
const recent = new Map<string, number>();
let reset = 0,
  count = 0;
function respond(status: number, reply?: string, source = "local") {
  return Response.json(
    reply ? { success: true, reply, source } : { success: false },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}
export async function POST(req: Request) {
  const url = new URL(req.url);
  if (
    req.headers.get("origin") !== url.origin ||
    req.headers.get("host") !== url.host
  )
    return respond(403);
  if (
    req.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  )
    return respond(415);
  if (Number(req.headers.get("content-length")) > 4096) return respond(413);
  const reader = req.body?.getReader();
  if (!reader) return respond(400);
  let body = "",
    size = 0;
  const decoder = new TextDecoder("utf8", { fatal: true });
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 4096) {
        void reader.cancel();
        return respond(413);
      }
      body += decoder.decode(value, { stream: true });
    }
    const { message, adultDemoConsent } = schema.parse(
      JSON.parse(body + decoder.decode()),
    );
    if (urgent(message)) return respond(200, safetyReply);
    const fallback = () =>
      respond(
        200,
        "Let’s try one small step. Choose one topic and take a short break after reviewing it.",
      );
    if (
      !adultDemoConsent ||
      !demoQuestions.some((q) => q === message) ||
      !["localhost", "127.0.0.1"].includes(url.hostname)
    )
      return fallback();
    const now = Date.now();
    if (now >= reset) {
      reset = now + 60000;
      count = 0;
      recent.clear();
    }
    const id = createHash("sha256").update(message).digest("hex");
    if (count >= 6 || (recent.get(id) ?? 0) > now) return respond(429);
    count++;
    recent.set(id, now + 10000);
    try {
      const reply = await generate(message, req.signal);
      return reply ? respond(200, reply, "gemini") : fallback();
    } catch {
      return fallback();
    }
  } catch {
    return respond(400);
  }
}
