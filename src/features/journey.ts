import { signOut } from "../lib/session";
import { element } from "../lib/session";
import { currentRecords } from "../lib/session";
export function mount() {
  const records = currentRecords();
  const rootEl = document.documentElement;
  const toggleBtn = element<HTMLButtonElement>("themeToggle");

  function applyTheme(theme: string) {
    rootEl.setAttribute("data-theme", theme);
    records.setItem("mh_theme", theme);
    if (theme === "dark") {
      toggleBtn.innerHTML =
        '<i class="fas fa-sun"></i><span id="themeLabel">Light</span>';
    } else {
      toggleBtn.innerHTML =
        '<i class="fas fa-moon"></i><span id="themeLabel">Dark</span>';
    }
  }

  applyTheme(records.getItem("mh_theme") || "light");

  toggleBtn.addEventListener("click", () => {
    const next =
      rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  function renderMiniCalendar() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    element("miniMonthLabel").textContent = now.toLocaleString("en-US", {
      month: "long",
    });
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const weekdays = ["S", "M", "T", "W", "T", "F", "S"];
    let html = weekdays
      .map((d) => `<div class="mini-cal-cell day">${d}</div>`)
      .join("");
    for (let i = 0; i < firstDay; i++)
      html += '<div class="mini-cal-cell"></div>';
    for (let d = 1; d <= daysInMonth; d++) {
      const isToday = d === now.getDate();
      html += `<div class="mini-cal-cell date ${isToday ? "today" : ""}">${d}</div>`;
    }
    element("miniCalendar").innerHTML = html;
  }
  renderMiniCalendar();

  // Check Access Function
  function checkHealingAccess(e: React.MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    const raw = records.getItem("mh_stress_assessment");
    const currentUser =
      records.getItem("mh_user") || sessionStorage.getItem("mh_user");

    if (!raw) {
      window.location.href = "/assessment";
      return;
    }

    try {
      const data = JSON.parse(raw);
      // FORCE RETAKE if email missing or mismatch
      if (!data.userEmail || data.userEmail !== currentUser) {
        records.removeItem("mh_stress_assessment"); // Clean up
        window.location.href = "/assessment";
        return;
      }
      if (typeof data.totalScore !== "number") {
        window.location.href = "/assessment";
        return;
      }

      // Success
      window.location.href = "/healing-journey";
    } catch (err) {
      window.location.href = "/assessment";
    }
  }

  return { checkHealingAccess, signOut };
}
