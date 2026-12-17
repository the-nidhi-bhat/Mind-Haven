import Chart from "chart.js/auto";
import confetti from "canvas-confetti";
import { element } from "../lib/session";
import { escapeText } from "../lib/records";
import { currentRecords } from "../lib/session";
export function mount() {
  const records = currentRecords();
  // POMODORO LOGIC
  const modes = { pomo: 25, short: 5, long: 15, kaizen: 1 };
  let currentMode = "pomo";
  let timeLeft = modes.pomo * 60;
  let timerId: number | undefined;
  let isRunning = false;
  const sessionData: {
    totalMinutes: number;
    daysAccessed: number;
    streak: number;
    lastDate: string;
    daily: Record<string, number>;
    logs: { name: string; date: string; duration: number }[];
    todos: { text: string; done: boolean }[];
  } = JSON.parse(records.getItem("pomoUlt") ?? "null") || {
    totalMinutes: 0,
    daysAccessed: 1,
    streak: 0,
    lastDate: new Date().toISOString().split("T")[0],
    daily: {},
    logs: [],
    todos: [],
  };

  const timerEl = element("timer");
  const mainBtn = element<HTMLButtonElement>("mainBtn");
  const treeIcon = element("tree-icon");
  const playIcon = element("playIcon");

  // Load saved background
  const savedBg = records.getItem("pomoBg");
  if (savedBg) {
    document.body.style.backgroundImage = `url(${savedBg})`;
  }

  function updateDisplay() {
    const m = Math.floor(timeLeft / 60)
      .toString()
      .padStart(2, "0");
    const s = (timeLeft % 60).toString().padStart(2, "0");
    timerEl.innerText = `${m}:${s}`;
    document.title = isRunning ? `${m}:${s} - Focus` : "Focus Timer";

    const totalTime = modes[currentMode as keyof typeof modes] * 60;
    const progress = 1 - timeLeft / totalTime;

    if (progress < 0.1) {
      treeIcon.innerText = "🌱";
    } else if (progress < 0.5) {
      treeIcon.innerText = "🌿";
    } else if (progress < 0.9) {
      treeIcon.innerText = "🌳";
    } else {
      treeIcon.innerText = "🌲";
    }
  }

  function toggleTimer() {
    if (isRunning) {
      clearInterval(timerId);
      isRunning = false;
      mainBtn.innerText = "Resume";
      mainBtn.classList.remove("running");
    } else {
      if (timeLeft === 0) {
        timeLeft = modes[currentMode as keyof typeof modes] * 60;
      }

      timerId = window.setInterval(() => {
        if (timeLeft > 0) {
          timeLeft--;
          updateDisplay();
        } else {
          completeSession();
        }
      }, 1000);

      isRunning = true;
      mainBtn.innerText = "Pause";
      mainBtn.classList.add("running");
    }
  }

  function completeSession() {
    clearInterval(timerId);
    isRunning = false;

    const alarmSound = element<HTMLAudioElement>("alarm-sound");
    alarmSound.play().catch((e) => console.log("Audio play failed:", e));

    mainBtn.innerText = "Start";
    mainBtn.classList.remove("running");

    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
    });

    if (currentMode === "pomo") {
      logSession(modes.pomo);
    }

    alert("🎉 Session Complete! Great Focus!");
    timeLeft = modes[currentMode as keyof typeof modes] * 60;
    updateDisplay();
  }

  function switchMode(mode: string) {
    if (isRunning) {
      if (!confirm("Timer is running. Switch mode anyway?")) {
        return;
      }
      toggleTimer();
    }

    currentMode = mode;
    document
      .querySelectorAll<HTMLElement>(".tab-btn")
      .forEach((b) => b.classList.remove("active"));

    if (mode !== "kaizen") {
      element(`btn-${mode}`).classList.add("active");
    }

    timeLeft = modes[mode as keyof typeof modes] * 60;
    updateDisplay();
  }

  function activateKaizen() {
    switchMode("kaizen");
    element<HTMLInputElement>("mainTaskInput").value =
      "⚡ Kaizen - Just 1 minute start";
    window.setTimeout(() => toggleTimer(), 100);
  }

  function activateShinrin() {
    changeBg(
      "https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?q=80&w=1920",
    );

    const forest = element<HTMLAudioElement>("nature-forest");
    const rain = element<HTMLAudioElement>("nature-rain");

    if (forest.paused) {
      forest.play().catch((e) => console.log("Forest audio failed:", e));
      document
        .querySelector(".nature-btn:nth-child(1)")!
        .classList.add("active");
    }
    if (rain.paused) {
      rain.play().catch((e) => console.log("Rain audio failed:", e));
      document
        .querySelector(".nature-btn:nth-child(1)")!
        .parentElement!.previousElementSibling!.querySelector<HTMLElement>(
          ".nature-btn",
        )!
        .classList.add("active");
    }

    switchMode("long");
    element<HTMLInputElement>("mainTaskInput").value =
      "🍃 Shinrin-yoku - Forest Bathing";
  }

  function changeBg(url: string) {
    document.body.style.backgroundImage = `url(${url})`;
    records.setItem("pomoBg", url);
  }

  function logSession(mins: number) {
    const today = new Date().toISOString().split("T")[0];

    if (!sessionData.daily[today]) {
      sessionData.daily[today] = 0;
    }
    sessionData.daily[today] += mins;
    sessionData.totalMinutes += mins;

    const taskName =
      element<HTMLInputElement>("mainTaskInput").value || "Focus Session";
    sessionData.logs.unshift({
      name: taskName,
      date: new Date().toLocaleString(),
      duration: mins,
    });

    records.setItem("pomoUlt", JSON.stringify(sessionData));
  }

  // UI & AUDIO FUNCTIONS
  function openTodo() {
    element("todoModal").style.display = "flex";
    renderTodos();
  }

  function addTodo() {
    const input = element<HTMLInputElement>("newTodoInput");
    const text = input.value.trim();

    if (!text) return;

    sessionData.todos.push({ text: text, done: false });
    input.value = "";
    saveAndRenderTodos();
  }

  function toggleTodo(index: number) {
    sessionData.todos[index].done = !sessionData.todos[index].done;
    saveAndRenderTodos();
  }

  function deleteTodo(index: number) {
    if (confirm("Delete this task?")) {
      sessionData.todos.splice(index, 1);
      saveAndRenderTodos();
    }
  }

  function saveAndRenderTodos() {
    records.setItem("pomoUlt", JSON.stringify(sessionData));
    renderTodos();
  }

  function renderTodos() {
    const list = element("todoListUI");

    if (sessionData.todos.length === 0) {
      list.innerHTML =
        '<li style="text-align:center; color:#aaa; padding:40px;">No tasks yet. Add one above!</li>';
      return;
    }

    list.innerHTML = sessionData.todos
      .map(
        (todo, i) => `
        <li class="todo-item ${todo.done ? "done" : ""}">
            <input type="checkbox" class="todo-check" ${todo.done ? "checked" : ""} data-action="toggleTodo" data-index="${i}">
            <span class="todo-text">${escapeText(todo.text)}</span>
            <i class="fas fa-trash todo-del" data-action="deleteTodo" data-index="${i}"></i>
        </li>
    `,
      )
      .join("");
  }

  let chart: Chart | null = null;

  function openReport() {
    element("reportModal").style.display = "flex";
    element("disp-hours").innerText = (sessionData.totalMinutes / 60).toFixed(
      1,
    );
    element("disp-days").innerText = String(sessionData.daysAccessed);
    element("disp-streak").innerText = String(sessionData.streak);

    const ctx = element<HTMLCanvasElement>("activityChart").getContext("2d")!;

    if (chart) {
      chart.destroy();
    }

    const labels = [];
    const data = [];

    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const str = d.toISOString().split("T")[0];
      labels.push(d.toLocaleDateString("en-US", { weekday: "short" }));
      data.push((sessionData.daily[str] || 0) / 60);
    }

    chart = new Chart(ctx, {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            data,
            backgroundColor: "#f472b6",
            borderRadius: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false } },
          y: {
            grid: { color: "#f0f0f0" },
            beginAtZero: true,
          },
        },
      },
    });

    const logList = element("logList");

    if (sessionData.logs.length === 0) {
      logList.innerHTML =
        '<li style="text-align:center; color:#aaa; padding:40px;">No sessions logged yet.</li>';
    } else {
      logList.innerHTML = sessionData.logs
        .map(
          (l) => `
            <li style="padding:10px 0; border-bottom:1px solid #eee;">
                <b>${l.name}</b> 
                <span style="float:right; color:#999;">${l.duration}m</span>
                <div style="font-size:0.8rem; color:#ccc;">${l.date}</div>
            </li>
        `,
        )
        .join("");
    }
  }

  function switchView(view: string, el: HTMLElement) {
    document
      .querySelectorAll<HTMLElement>(".report-tab")
      .forEach((t) => t.classList.remove("active"));
    el.classList.add("active");

    element("view-summary").style.display =
      view === "summary" ? "block" : "none";
    element("view-detail").style.display = view === "detail" ? "block" : "none";
  }

  function closeModals() {
    document
      .querySelectorAll<HTMLElement>(".modal-overlay")
      .forEach((m) => (m.style.display = "none"));
  }

  let currentTrack: HTMLAudioElement | null = null;

  function changeTrack() {
    const val = element<HTMLSelectElement>("trackSelect").value;

    if (currentTrack) {
      currentTrack.pause();
      currentTrack.currentTime = 0;
    }

    if (val !== "none") {
      currentTrack = element<HTMLAudioElement>(`music-${val}`);
      currentTrack.volume = 0.5;
      currentTrack.play().catch((e) => console.log("Music play failed:", e));
      playIcon.classList.remove("fa-play");
      playIcon.classList.add("fa-pause");
    } else {
      currentTrack = null;
      playIcon.classList.remove("fa-pause");
      playIcon.classList.add("fa-play");
    }
  }

  function toggleMusic() {
    if (!currentTrack) {
      element<HTMLSelectElement>("trackSelect").value = "lofi1";
      changeTrack();
      return;
    }

    if (currentTrack.paused) {
      currentTrack.play().catch((e) => console.log("Music play failed:", e));
      playIcon.classList.remove("fa-play");
      playIcon.classList.add("fa-pause");
    } else {
      currentTrack.pause();
      playIcon.classList.remove("fa-pause");
      playIcon.classList.add("fa-play");
    }
  }

  function toggleNature(type: string, btn: HTMLElement) {
    const audio = element<HTMLAudioElement>(`nature-${type}`);

    if (audio.paused) {
      audio.play().catch((e) => console.log(`${type} audio failed:`, e));
      btn.classList.add("active");
    } else {
      audio.pause();
      btn.classList.remove("active");
    }
  }

  function setVolume(type: string, val: string) {
    const audio = element<HTMLAudioElement>(`nature-${type}`);
    audio.volume = Number(val);

    if (audio.paused && Number(val) > 0) {
      audio.play().catch((e) => console.log(`${type} audio failed:`, e));
    }
  }

  // Close modals when clicking outside
  document.querySelectorAll<HTMLElement>(".modal-overlay").forEach((modal) => {
    modal.addEventListener("click", function (e) {
      if (e.target === this) {
        closeModals();
      }
    });
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", function (e) {
    if (
      e.code === "Space" &&
      (e.target as HTMLElement).tagName !== "INPUT" &&
      (e.target as HTMLElement).tagName !== "TEXTAREA"
    ) {
      e.preventDefault();
      toggleTimer();
    }
  });

  // Initialize
  updateDisplay();

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest<HTMLElement>("[data-action]");
    if (!button) return;
    switch (button.dataset.action) {
      case "toggleTodo":
        toggleTodo(Number(button.dataset.index));
        break;
      case "deleteTodo":
        deleteTodo(Number(button.dataset.index));
        break;
    }
  });
  return {
    activateKaizen,
    activateShinrin,
    addTodo,
    changeBg,
    changeTrack,
    closeModals,
    openReport,
    openTodo,
    setVolume,
    switchMode,
    switchView,
    toggleMusic,
    toggleNature,
    toggleTimer,
  };
}
