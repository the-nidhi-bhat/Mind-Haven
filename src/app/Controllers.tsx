"use client";
import { recordStore, escapeText } from "../lib/records";
import { useEffect, useRef } from "react";
export function invoke(key: string, ...args: unknown[]) {
  const handler = Reflect.get(window, key);
  if (typeof handler === "function") handler(...args);
}
async function load(src: string) {
  if (src.includes("/gsap/")) {
    const { gsap } = await import("gsap");
    Reflect.set(window, "gsap", gsap);
    return;
  }
  if (src.endsWith("/chart.js")) {
    const { default: Chart } = await import("chart.js/auto");
    Reflect.set(window, "Chart", Chart);
    return;
  }
  if (src.includes("/html2canvas/")) {
    const { default: capture } = await import("html2canvas");
    Reflect.set(window, "html2canvas", capture);
    return;
  }
  if (src.includes("/canvas-confetti@")) {
    const { default: confetti } = await import("canvas-confetti");
    Reflect.set(window, "confetti", confetti);
    return;
  }
  return new Promise<void>((resolve) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = script.onerror = () => resolve();
    document.body.appendChild(script);
  });
}
export function Controllers({ scripts }: { scripts: string[] }) {
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    async function mount() {
      Reflect.set(
        window,
        "havenRecords",
        recordStore(
          localStorage.mh_user || sessionStorage.mh_user || "",
          localStorage,
          sessionStorage,
        ),
      );
      Reflect.set(window, "havenText", escapeText);
      if (location.pathname === "/chatbot") {
        Reflect.set(
          window,
          "havenDictionary",
          await import("../lib/dictionary"),
        );
        Reflect.set(window, "havenSafety", await import("../lib/safety"));
      }
      for (const src of scripts) {
        if (src === "/controllers/auth.js") {
          Reflect.set(window, "signOut", () => {
            localStorage.removeItem("mh_user");
            sessionStorage.removeItem("mh_user");
            location.assign("/sign-in");
          });
          if (
            location.pathname !== "/" &&
            !localStorage.mh_user &&
            !sessionStorage.mh_user
          ) {
            sessionStorage.mh_redirect = location.href;
            location.replace("/sign-in");
            return;
          }
        } else if (
          src === "/controllers/healing-journey.js" &&
          !Reflect.get(window, "havenRecords").getItem("mh_stress_assessment")
        ) {
          return;
        } else if (src === "/controllers/sign-in.js") {
          const { setup } = await import("../lib/auth");
          setup();
        } else await load(src);
      }
      document.dispatchEvent(new Event("haven-ready", { bubbles: true }));
      window.dispatchEvent(new Event("haven-loaded"));
    }
    void mount();
  }, [scripts]);
  return null;
}
