import { z } from "zod";
const accounts = z.array(
  z
    .object({
      email: z.string(),
      name: z.string().optional(),
      password: z.string().optional(),
      hash: z.string().optional(),
      salt: z.string().optional(),
    })
    .passthrough(),
);
export async function derive(
  password: string,
  salt = btoa(
    String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))),
  ),
) {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    {
      name: "PBKDF2",
      hash: "SHA-256",
      iterations: 600000,
      salt: Uint8Array.from(atob(salt), (c) => c.charCodeAt(0)),
    },
    key,
    256,
  );
  return { salt, hash: btoa(String.fromCharCode(...new Uint8Array(bits))) };
}
function el(id: string) {
  const element = document.getElementById(id);
  if (!element) throw Error("Missing form control");
  return element;
}
function input(id: string) {
  const field = el(id);
  if (!(field instanceof HTMLInputElement)) throw Error("Missing input");
  return field;
}
export function setup() {
  // Check if already logged in
  if (localStorage.getItem("mh_user") || sessionStorage.getItem("mh_user")) {
    window.location.href = "/journey";
  }

  // Dark mode sync via mh_theme
  function initTheme() {
    const savedTheme = localStorage.getItem("mh_theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
    const toggle = el("themeToggle");
    const icon = toggle.querySelector("i")!;
    const text = toggle.querySelector("span")!;
    if (savedTheme === "dark") {
      icon.className = "fas fa-moon";
      text.textContent = "Dark";
      toggle.classList.add("active");
    }
  }

  el("themeToggle").addEventListener("click", function () {
    const html = document.documentElement;
    const current = html.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("mh_theme", next);
    const icon = this.querySelector("i")!;
    const text = this.querySelector("span")!;
    if (next === "dark") {
      icon.className = "fas fa-moon";
      text.textContent = "Dark";
      this.classList.add("active");
    } else {
      icon.className = "fas fa-sun";
      text.textContent = "Light";
      this.classList.remove("active");
    }
  });

  initTheme();

  // Toast helper
  function showToast(message: string) {
    const toast = el("toast");
    const toastMsg = el("toastMsg");
    toastMsg.textContent = message;
    toast.classList.add("show");
    setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }

  // --- Auth Logic ---

  const tabSignIn = el("tabSignIn");
  const tabSignUp = el("tabSignUp");
  const authForm = el("authForm");
  const nameField = el("nameField");
  const signInOptions = el("signInOptions");
  const pageTitle = el("pageTitle");
  const pageSubtitle = el("pageSubtitle");
  const submitBtn = el("submitBtn");

  let isSignUp = false;

  // Switch Tabs
  function setMode(signUp: boolean) {
    isSignUp = signUp;
    if (isSignUp) {
      tabSignIn.classList.remove("active");
      tabSignUp.classList.add("active");
      nameField.style.display = "flex";
      signInOptions.style.display = "none";
      pageTitle.textContent = "Create Account";
      pageSubtitle.textContent =
        "Join Mindful Haven to start your wellness journey.";
      submitBtn.innerHTML = '<i class="fas fa-user-plus"></i> Sign Up';
    } else {
      tabSignIn.classList.add("active");
      tabSignUp.classList.remove("active");
      nameField.style.display = "none";
      signInOptions.style.display = "flex";
      pageTitle.textContent = "Welcome Back";
      pageSubtitle.textContent = "Enter your details to continue your journey.";
      submitBtn.innerHTML = '<i class="fas fa-arrow-right"></i> Sign In';
    }
  }

  tabSignIn.addEventListener("click", () => setMode(false));
  tabSignUp.addEventListener("click", () => setMode(true));

  function completeLogin(email: string) {
    const remember = input("remember").checked;
    const store = remember ? localStorage : sessionStorage;
    store.setItem("mh_user", email);
    (remember ? sessionStorage : localStorage).removeItem("mh_user");
    setTimeout(() => location.assign("/journey"), 1000);
  }
  let pending = false;
  authForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (pending) return;
    pending = true;
    try {
      const email = input("email").value.trim().toLowerCase();
      const password = input("password").value;
      if (!email || !password) return showToast("Please fill in all fields.");
      const raw = localStorage.getItem("mh_users_db");
      const users = accounts.parse(JSON.parse(raw ?? "[]"));
      const user = users.find((u) => u.email === email);
      if (isSignUp) {
        if (password.length < 6)
          return showToast("Password must be at least 6 characters.");
        if (user) {
          setMode(false);
          return showToast("Account already exists. Please sign in.");
        }
        users.push({
          email,
          name: input("fullName").value.trim() || "Friend",
          joined: new Date().toISOString(),
          ...(await derive(password)),
        });
      } else {
        if (!user) return showToast("Invalid email or password.");
        if (user.salt && user.hash) {
          if ((await derive(password, user.salt)).hash !== user.hash)
            return showToast("Invalid email or password.");
        } else if (
          user.password === password &&
          user.password !== ["google", "oauth", "user"].join("-")
        ) {
          Object.assign(user, await derive(password));
        } else return showToast("Invalid email or password.");
        delete user.password;
      }
      if (localStorage.getItem("mh_users_db") !== raw) throw new Error();
      localStorage.setItem("mh_users_db", JSON.stringify(users));
      completeLogin(email);
      showToast(
        isSignUp
          ? "Account created successfully! Welcome."
          : "Welcome back, " + (user?.name || "Friend") + "!",
      );
    } catch {
      showToast("An error occurred. Please try again.");
    } finally {
      pending = false;
    }
  });
  el("googleBtn").onclick = async () => {
    try {
      type FirebaseCompat = {
        apps: unknown[];
        initializeApp(config: {
          apiKey: string;
          projectId: string;
          authDomain: string;
        }): void;
        auth: {
          (): {
            signInWithPopup(
              provider: object,
            ): Promise<{
              user: { email: string | null; displayName: string | null } | null;
            }>;
          };
          GoogleAuthProvider: new () => object;
        };
      };
      const firebase = (window as Window & { firebase?: FirebaseCompat })
        .firebase;
      const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
      const authDomain = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
      const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
      if (!firebase || !apiKey || !authDomain || !projectId)
        return showToast("Firebase not initialized. Check config.");
      if (!firebase.apps.length)
        firebase.initializeApp({ apiKey, authDomain, projectId });
      const { user } = await firebase
        .auth()
        .signInWithPopup(new firebase.auth.GoogleAuthProvider());
      if (!user?.email) throw new Error();
      showToast("Welcome, " + (user.displayName || "Traveler"));
      completeLogin(user.email);
    } catch {
      showToast("Google sign-in failed. Please try again.");
    }
  };
  el("githubBtn").addEventListener("click", function () {
    showToast("GitHub sign-in (Demo Success)");
    setTimeout(() => {
      completeLogin("github-user@demo.com");
    }, 1500);
  });

  // Forgot Password
  el("forgotLink").addEventListener("click", function (e) {
    e.preventDefault();
    showToast("Reset link sent (Demo)");
  });

  // Toggle Password Visibility
  const togglePassword = el("togglePassword");
  const passwordInput = el("password");

  togglePassword.addEventListener("click", function () {
    // Toggle the type attribute
    const type =
      passwordInput.getAttribute("type") === "password" ? "text" : "password";
    passwordInput.setAttribute("type", type);

    // Toggle the eye / eye slash icon
    this.classList.toggle("fa-eye");
    this.classList.toggle("fa-eye-slash");
  });

  // Guest Mode
  el("guestBtn").addEventListener("click", function () {
    showToast("Entering Guest Mode...");
    setTimeout(() => {
      sessionStorage.setItem("mh_user", "guest_user");
      // Ensure we don't overwrite persistent login if it exists, though unlikely if on sign-in page
      if (localStorage.getItem("mh_user")) localStorage.removeItem("mh_user");

      window.location.href = "/journey";
    }, 1000);
  });
}
