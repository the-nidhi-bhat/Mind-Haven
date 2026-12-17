"use client";
import { useEffect, useRef } from "react";
export function invoke(key: string, ...args: unknown[]) {
  const handler = Reflect.get(window, key);
  if (typeof handler === "function") handler(...args);
}
function load(src: string) {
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
      if (location.pathname === "/chatbot")
        Reflect.set(window, "havenSafety", await import("../lib/safety"));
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
        } else if (src === "/controllers/sign-in.js") {
          const { setup } = await import("../lib/auth");
          setup();
        } else await load(src);
      }
      document.dispatchEvent(new Event("haven-ready"));
      window.dispatchEvent(new Event("haven-loaded"));
    }
    void mount();
  }, [scripts]);
  return null;
}
