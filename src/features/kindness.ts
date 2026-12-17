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

  const challenges = [
    "Compliment someone genuinely",
    "Help a friend with their work",
    "Send a thank you message",
    "Share your snacks or lunch",
    "Listen without interrupting",
    "Clean up someone else's mess",
    "Smile at 5 strangers",
    "Hold the door open for someone",
    "Donate something you don't need",
    "Call a friend you haven't talked to",
  ];

  const kindnessData: {
    history: { challenge: string; date: string; timestamp: string }[];
    streak: number;
    total: number;
    lastDate: string | null;
  } = JSON.parse(records.getItem("mh_kindness") ?? "null") || {
    history: [],
    streak: 0,
    total: 0,
    lastDate: null,
  };

  function loadStats() {
    element("streakCount").textContent = String(kindnessData.streak);
    element("totalCount").textContent = String(kindnessData.total);

    const today = new Date().toDateString();
    const thisWeek = kindnessData.history.filter((item) => {
      const itemDate = new Date(item.date);
      const diffDays = Math.floor(
        (Date.now() - itemDate.getTime()) / (1000 * 60 * 60 * 24),
      );
      return diffDays < 7;
    }).length;
    element("weekCount").textContent = String(thisWeek);
  }

  function loadDailyChallenge() {
    const today = new Date().getDate();
    const challenge = challenges[today % challenges.length];
    element("todayChallenge").textContent = challenge;
  }

  function setChallenge(text: string) {
    element("todayChallenge").textContent = text;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function completeChallenge() {
    const challenge = element("todayChallenge").textContent;
    const today = new Date().toDateString();

    if (
      kindnessData.history.length > 0 &&
      kindnessData.history[0].date === today
    ) {
      alert(
        "You already completed a challenge today! 🌟\n\nCome back tomorrow for more kindness!",
      );
      return;
    }

    kindnessData.history.unshift({
      challenge: challenge,
      date: today,
      timestamp: new Date().toISOString(),
    });

    kindnessData.total++;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    if (kindnessData.lastDate === yesterday.toDateString()) {
      kindnessData.streak++;
    } else if (kindnessData.lastDate !== today) {
      kindnessData.streak = 1;
    }
    kindnessData.lastDate = today;

    records.setItem("mh_kindness", JSON.stringify(kindnessData));

    alert(
      "🎉 Amazing! Challenge Complete! 🎉\n\nYou just made the world a little brighter! ✨",
    );

    loadStats();
    renderHistory();
    loadDailyChallenge();
  }

  function renderHistory() {
    const list = element("historyList");
    if (kindnessData.history.length === 0) {
      list.innerHTML =
        '<p style="grid-column: 1/-1; text-align:center; color:#999;">No challenges completed yet. Start spreading kindness today! 🌟</p>';
      return;
    }

    list.innerHTML = kindnessData.history
      .slice(0, 10)
      .map(
        (item) => `
            <div class="kindness-item completed">
                <div class="icon-box completed"><i class="fas fa-check"></i></div>
                <div class="txt">
                    <h4>${escapeText(item.challenge)}</h4>
                    <p class="date-tag">${escapeText(item.date)}</p>
                </div>
            </div>
        `,
      )
      .join("");
  }

  loadStats();
  loadDailyChallenge();
  renderHistory();

  return { completeChallenge, setChallenge };
}
