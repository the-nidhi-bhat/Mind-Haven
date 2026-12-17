// @vitest-environment jsdom
import { beforeEach, it, expect } from "vitest";
import { recordStore, escapeText } from "../../src/lib/records";
const a = recordStore("a", localStorage, sessionStorage),
  b = recordStore("b", localStorage, sessionStorage);
beforeEach(() => {
  for (const store of [localStorage, sessionStorage])
    for (const key of Object.keys(store)) store.removeItem(key);
});
it("does not infer planner ownership", () => {
  localStorage.setItem("lifeArchitectState", "old");
  expect(a.getItem("lifeArchitectState")).toBeNull();
  a.setItem("lifeArchitectState", "new");
  expect(b.getItem("lifeArchitectState")).toBeNull();
  expect(localStorage.getItem("lifeArchitectState")).toBe("old");
});
it("keeps legacy journal keys and shared theme", () => {
  localStorage.setItem("a_mh_journal", "[]");
  expect(a.getItem("a_mh_journal")).toBe("[]");
  a.setItem("mh_theme", "dark");
  expect(b.getItem("mh_theme")).toBe("dark");
});
it("validates old assessment owner and score", () => {
  for (const bad of ["{", "null", '{"userEmail":"a"}']) {
    localStorage.setItem("mh_stress_assessment", bad);
    expect(a.getItem("mh_stress_assessment")).toBeNull();
  }
  const saved = JSON.stringify({ userEmail: "a", totalScore: 0 });
  localStorage.setItem("mh_stress_assessment", saved);
  expect(a.getItem("mh_stress_assessment")).toBe(saved);
  expect(b.getItem("mh_stress_assessment")).toBeNull();
});
it("escapes saved markup", () => {
  expect(escapeText('<img src="x">')).toBe("&lt;img src=&quot;x&quot;&gt;");
});
