import { signOut } from "../lib/session";
import { element } from "../lib/session";
import { currentRecords } from "../lib/session";
export function mount() {
  const records = currentRecords();

  // Theme Logic
  function initTheme() {
    const savedTheme = records.getItem("mh_theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
    const toggle = element<HTMLButtonElement>("themeToggle");
    const icon = toggle.querySelector<HTMLElement>("i")!;
    if (savedTheme === "dark") icon.className = "fas fa-moon";
    else icon.className = "fas fa-sun";
  }

  element<HTMLButtonElement>("themeToggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    records.setItem("mh_theme", next);
    const icon =
      element<HTMLButtonElement>("themeToggle").querySelector<HTMLElement>(
        "i",
      )!;
    icon.className = next === "dark" ? "fas fa-moon" : "fas fa-sun";
  });

  initTheme();

  // Data Logic
  // Data Logic
  const email = records.getItem("mh_user") || sessionStorage.getItem("mh_user");
  const userDB: { email: string; name: string; joined: string }[] = JSON.parse(
    records.getItem("mh_users_db") || "[]",
  );
  const currentUser = userDB.find((u) => u.email === email) || {
    name: "Friend",
    joined: new Date().toLocaleDateString(),
  };

  element("userName").textContent = currentUser.name || "Friend";
  element("userEmail").textContent = email;

  // Format join date
  if (currentUser.joined) {
    element("joinDate").textContent = new Date(
      currentUser.joined,
    ).toLocaleDateString();
  }

  // Stats
  function getUserKey(k: string) {
    return email ? `${email}_${k}` : k;
  }

  // Journal Count
  const journals = JSON.parse(
    records.getItem(getUserKey("mh_journal") ?? "null") || "[]",
  );
  element("journalCount").textContent = journals.length;

  // Mood Count
  const moods = JSON.parse(
    records.getItem(getUserKey("mh_moods") ?? "null") || "[]",
  );
  element("moodCount").textContent = moods.length;

  // Export
  function exportData() {
    const data = {
      profile: { name: currentUser.name, email, joined: currentUser.joined },
      journals: journals,
      moods: moods,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `mindful-haven-data-${new Date().toISOString().split("T")[0]}.json`;
    a.click();
  }

  // Delete
  function deleteAccount() {
    if (
      confirm(
        "Are you sure? This removes your local account, journal and moods. Other browser records may remain.",
      )
    ) {
      // Remove user specific keys
      records.removeItem(getUserKey("mh_journal"));
      records.removeItem(getUserKey("mh_moods"));

      // Remove user from DB (simulated)
      const newDB = userDB.filter((u) => u.email !== email);
      records.setItem("mh_users_db", JSON.stringify(newDB));

      // Sign out
      signOut();
    }
  }

  return { deleteAccount, exportData, signOut };
}
