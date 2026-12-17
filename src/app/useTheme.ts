import { useSyncExternalStore, useEffect } from "react";
import { authorize, currentRecords } from "../lib/session";
function subscribe(change: () => void) {
  window.addEventListener("storage", change);
  window.addEventListener("themechange", change);
  return () => {
    window.removeEventListener("storage", change);
    window.removeEventListener("themechange", change);
  };
}
export function useTheme(protectedPage: boolean) {
  const dark = useSyncExternalStore(
    subscribe,
    () => currentRecords().getItem("mh_theme") === "dark",
    () => false,
  );
  useEffect(() => {
    if (protectedPage && !authorize()) return;
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [protectedPage, dark]);
  function toggle() {
    currentRecords().setItem("mh_theme", dark ? "light" : "dark");
    window.dispatchEvent(new Event("themechange"));
  }
  return { dark, toggle };
}
