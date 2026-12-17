import { escapeText } from "../lib/records";
import { element } from "../lib/session";
import { currentRecords } from "../lib/session";
export function mount() {
  const records = currentRecords();
  // Theme Logic
  const rootEl = document.documentElement;
  const toggleBtn = element<HTMLButtonElement>("themeToggle");

  function applyTheme(theme: string) {
    rootEl.setAttribute("data-theme", theme);
    records.setItem("mh_theme", theme);
    if (theme === "dark") {
      toggleBtn.innerHTML =
        '<i class="fas fa-sun"></i> <span id="themeLabel">Light</span>';
    } else {
      toggleBtn.innerHTML =
        '<i class="fas fa-moon"></i> <span id="themeLabel">Dark</span>';
    }
  }

  // Initialize
  const savedTheme = records.getItem("mh_theme") || "light";
  applyTheme(savedTheme);

  toggleBtn.addEventListener("click", () => {
    const current = rootEl.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  // --- UTILITY FUNCTIONS FOR DATA PRIVACY ---
  function getUserKey(k: string) {
    // Check auth.js session or manual check
    const user =
      records.getItem("mh_user") || sessionStorage.getItem("mh_user");
    return user ? `${user}_${k}` : k;
  }

  function safeReadPlaylist() {
    try {
      const key = getUserKey("mh_playlist");
      return JSON.parse(records.getItem(key) ?? "null") || [];
    } catch {
      return [];
    }
  }

  function savePlaylist(data: unknown) {
    const key = getUserKey("mh_playlist");
    records.setItem(key, JSON.stringify(data));
  }

  // --- PLAYLIST LOGIC ---
  let currentTrack = {
    id: "ggfebQ-5-UE",
    title: "Yaman Drut",
    artist: "Purbayan Chatterjee & Rakesh Chaurasia",
  };

  let playlist: { id: string; title: string; artist: string }[] =
    safeReadPlaylist();

  // --- STORAGE MANAGEMENT ---
  function clearAppData() {
    if (
      confirm(
        "This will clear your saved playlist to fix the storage error. Continue?",
      )
    ) {
      records.removeItem(getUserKey("mh_playlist"));

      alert("Storage cleared! The page will now reload.");
      window.location.reload();
    }
  }

  function addToPlaylist() {
    try {
      playlist = safeReadPlaylist();
      // Check if already exists
      const exists = playlist.some((t) => t.id === currentTrack.id);
      if (!exists) {
        playlist.push({ ...currentTrack });
        savePlaylist(playlist);
        renderPlaylist();

        // Visual feedback
        const btn = document.querySelector<HTMLElement>(".action-btn")!;
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-check"></i> Added!';
        window.setTimeout(() => (btn.innerHTML = originalText), 2000);

        // Scroll to playlist so user sees it
        element("playlist-container").scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      } else {
        const btn = document.querySelector<HTMLElement>(".action-btn")!;
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-info-circle"></i> Already Added';
        window.setTimeout(() => (btn.innerHTML = originalText), 2000);
      }
    } catch (e) {
      console.error(e);
      if (
        (e instanceof Error && e.name === "QuotaExceededError") ||
        (e instanceof Error && e.message.includes("quota"))
      ) {
        if (
          confirm(
            "Your browser storage is full! Would you like to clear old data to fix this?",
          )
        ) {
          clearAppData();
        }
      } else {
        alert("Error adding to playlist: " + String(e));
      }
    }
  }

  function removeFromPlaylist(index: number) {
    try {
      playlist = safeReadPlaylist();
      playlist.splice(index, 1);
      savePlaylist(playlist);
      renderPlaylist();
    } catch (e) {
      console.error(e);
    }
  }

  // Escape helper

  function renderPlaylist() {
    const container = element("playlist-container");
    const grid = element("playlist-grid");

    // Refresh playlist from storage to ensure sync
    playlist = safeReadPlaylist();

    if (playlist.length === 0) {
      container.style.display = "none";
      return;
    }

    container.style.display = "block";
    grid.innerHTML = "";

    playlist.forEach((track, index) => {
      // Determine if this is the currently playing track
      const isPlaying = track.id === currentTrack.id;
      const borderStyle = isPlaying
        ? "border-color: var(--accent); background: var(--accent-soft);"
        : "";
      const item = document.createElement("div");
      item.className = "music-item";
      item.style = borderStyle;
      item.innerHTML = `
            <div class="icon-box" data-play><i class="fas fa-play"></i></div>
            <div class="txt" data-play style="flex:1;">
                <h4>${escapeText(track.title)}</h4>
                <p>${escapeText(track.artist)}</p>
            </div>
            <button data-remove style="background:none; border:none; color:var(--text-muted); cursor:pointer; padding:5px;"><i class="fas fa-trash"></i></button>
        `;
      item
        .querySelectorAll("[data-play]")
        .forEach((node) =>
          node.addEventListener("click", () =>
            play(track.id, track.title, track.artist),
          ),
        );
      item
        .querySelector("[data-remove]")
        ?.addEventListener("click", () => removeFromPlaylist(index));
      grid.appendChild(item);
    });
  }

  // --- CORE PLAY FUNCTION ---
  function play(id: string, title: string, artist: string) {
    currentTrack = { id, title, artist };
    const player = element<HTMLIFrameElement>("main-player");
    const titleEl = element("track-title");
    const artistEl = element("track-artist");

    // Force reload iframe to ensure playback starts
    if (player) {
      const src = "https://www.youtube.com/embed/" + id + "?autoplay=1";
      player.src = src;
    }
    if (titleEl) titleEl.innerText = title;
    if (artistEl) artistEl.innerText = artist;

    window.scrollTo({ top: 0, behavior: "smooth" });
    renderPlaylist();
  }

  // Initial Render
  renderPlaylist();

  return { addToPlaylist, play };
}
