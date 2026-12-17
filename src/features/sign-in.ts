import { setup } from "../lib/auth";
function load(url: string) {
  return new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = url;
    script.onload = () => resolve();
    script.onerror = reject;
    document.head.appendChild(script);
  });
}
export async function mount() {
  if (process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
    try {
      for (const name of ["app", "auth"])
        await load(
          "https://www.gstatic.com/firebasejs/9.23.0/firebase-" +
            name +
            "-compat.js",
        );
    } catch {
      console.warn("Google login unavailable");
    }
  }
  setup();
}
