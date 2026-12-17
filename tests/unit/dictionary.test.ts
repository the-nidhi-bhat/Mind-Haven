import { it, expect } from "vitest";
import { lookup, fallbackResponse } from "../../src/lib/dictionary";
it("prefers the longest greeting", () => {
  const result = lookup("hello there");
  expect(result?.bestMatch).toBe("hello there");
  expect(result?.matchedCategory).toBe("greeting");
  expect(result?.response).toBeTruthy();
});
it("retains an offline answer for unmatched input", () => {
  expect(lookup("zzzzzzzz")).toBeNull();
  expect(fallbackResponse.length).toBeGreaterThan(0);
});
