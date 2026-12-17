import { element } from "../lib/session";
import { escapeText } from "../lib/records";
import { currentRecords } from "../lib/session";
export function mount() {
  const records = currentRecords();

  // Theme Logic
  function syncTheme() {
    const saved = records.getItem("mh_theme") || "light";
    document.documentElement.setAttribute("data-theme", saved);
    const btn = element("themeToggle");
    const icon = btn.querySelector<HTMLElement>("i")!;
    const text = btn.querySelector<HTMLElement>("span")!;
    if (saved === "dark") {
      icon.className = "fas fa-moon";
      text.textContent = "Dark";
    } else {
      icon.className = "fas fa-sun";
      text.textContent = "Light";
    }
  }

  element("themeToggle").addEventListener("click", function () {
    const html = document.documentElement;
    const curr = html.getAttribute("data-theme");
    const next = curr === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    records.setItem("mh_theme", next);
    syncTheme();
  });

  syncTheme();

  let selectedType = "big";
  const winsData: {
    text: string;
    date: string;
    type: string;
    timestamp: string;
  }[] = JSON.parse(records.getItem("mh_wins") ?? "null") || [];

  function selectType(type: string) {
    selectedType = type;
    element<HTMLButtonElement>("bigBtn").classList.toggle(
      "active",
      type === "big",
    );
    element<HTMLButtonElement>("smallBtn").classList.toggle(
      "active",
      type === "small",
    );
  }

  function addWin() {
    const input = element<HTMLInputElement>("winInput");
    const text = input.value.trim();

    if (!text) {
      alert("Please write your win! 💪");
      return;
    }

    winsData.unshift({
      text: text,
      type: selectedType,
      date: new Date().toLocaleDateString(),
      timestamp: new Date().toISOString(),
    });

    records.setItem("mh_wins", JSON.stringify(winsData));
    input.value = "";

    alert("🎉 WIN ADDED! 🎉\n\nYou're doing amazing! Keep going! 💪✨");
    renderWins();
  }

  function deleteWin(index: number) {
    if (confirm("Are you sure you want to delete this win?")) {
      winsData.splice(index, 1);
      records.setItem("mh_wins", JSON.stringify(winsData));
      renderWins();
    }
  }

  function renderWins() {
    const list = element("winsList");
    element("winCount").textContent = String(winsData.length);

    if (winsData.length === 0) {
      list.innerHTML =
        '<p style="grid-column: 1/-1; text-align:center; color:#999;">No wins yet. Add your first achievement! 🌟</p>';
      return;
    }

    list.innerHTML = winsData
      .map(
        (win, index) => `
            <div class="win-item ${escapeText(win.type)}">
                <div class="win-header">
                    <span class="win-badge ${escapeText(win.type)}">${win.type === "big" ? "🏆 Big Win" : "⭐ Small Win"}</span>
                    <button class="delete-btn" data-action="deleteWin" data-index="${index}" title="Delete win">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="win-text">${escapeText(win.text)}</div>
                <div class="win-date">${escapeText(win.date)}</div>
            </div>
        `,
      )
      .join("");
  }

  element<HTMLInputElement>("winInput").addEventListener(
    "keypress",
    function (e) {
      if (e.key === "Enter") addWin();
    },
  );

  renderWins();

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest<HTMLElement>("[data-action]");
    if (!button) return;
    switch (button.dataset.action) {
      case "deleteWin":
        deleteWin(Number(button.dataset.index));
        break;
    }
  });
  return { addWin, selectType };
}
