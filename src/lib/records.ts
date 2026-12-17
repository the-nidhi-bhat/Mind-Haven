import { z } from "zod";
const shared = new Set(["mh_user", "mh_users_db", "mh_theme", "theme"]);
const assessment = z.object({ userEmail: z.string(), totalScore: z.number() });
export function recordStore(owner: string, local: Storage, tab: Storage) {
  function target(key: string): [Storage, string] {
    if (shared.has(key)) return [local, key];
    if (!owner || owner === "guest_user") return [tab, "haven:guest:" + key];
    return [
      local,
      key.startsWith(owner + "_")
        ? key
        : "haven:" + encodeURIComponent(owner) + ":" + key,
    ];
  }
  return {
    getItem(key: string) {
      try {
        const [storage, id] = target(key);
        const raw = storage.getItem(id);
        if (
          raw === null &&
          key === "mh_stress_assessment" &&
          owner &&
          owner !== "guest_user"
        ) {
          const old = local.getItem(key);
          if (old && assessment.parse(JSON.parse(old)).userEmail === owner)
            return old;
        }
        return raw;
      } catch {
        return null;
      }
    },
    setItem(key: string, value: string) {
      const [storage, id] = target(key);
      try {
        storage.setItem(id, value);
      } catch {
        window.alert(
          "Browser storage unavailable or full. Your change was not saved.",
        );
        throw new Error("Storage unavailable");
      }
    },
    removeItem(key: string) {
      const [storage, id] = target(key);
      storage.removeItem(id);
    },
  };
}
export function escapeText(value: unknown) {
  const span = document.createElement("span");
  span.textContent = String(value);
  return span.innerHTML.replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}
