"use client";
import { HomeLink } from "../HomeLink";
import { useActions } from "../useActions";
import { mount } from "../../features/meditation";
export default function Page() {
  const actions = useActions(mount, true);
  return (
    <>
      <title>{"Meditation & Mindfulness | Mindful Haven"}</title>
      <link
        rel={"stylesheet"}
        href={
          "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
        }
      />
      <link
        rel={"stylesheet"}
        href={
          "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        }
      />
      <link rel={"stylesheet"} href={"/meditation.css"} />{" "}
      <nav>
        {" "}
        <HomeLink className={"logo"}>
          {" "}
          <i className={"fas fa-brain"}></i> <span>{"Mindful Haven"}</span>{" "}
        </HomeLink>{" "}
        <div className={"nav-right"}>
          {" "}
          <div
            className={"music-toggle"}
            id={"musicToggle"}
            title={"Toggle Background Music"}
          >
            {" "}
            <i className={"fas fa-music"}></i> <span>{"Calm Music"}</span>{" "}
          </div>{" "}
          <div className={"theme-toggle"} id={"themeToggle"}>
            {" "}
            <i className={"fas fa-sun"}></i> <span>{"Light"}</span>{" "}
          </div>{" "}
          <a
            href={"/journey"}
            className={"control-btn"}
            style={{ textDecoration: "none", padding: "10px 24px" }}
          >
            {"Dashboard"}
          </a>{" "}
        </div>{" "}
      </nav>{" "}
      <audio id={"bgMusic"} loop={true}>
        {" "}
        <source
          src={
            "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3"
          }
          type={"audio/mpeg"}
        />{" "}
      </audio>{" "}
      <section className={"hero"}>
        {" "}
        <div className={"leaf-left-hero"}></div>{" "}
        <div className={"leaf-right-hero"}></div>{" "}
        <div className={"mindful-buddies"}></div>{" "}
        <div className={"affirmation-bubble"}>
          {" "}
          <p>{"✨ Take a deep breath... ✨"}</p>{" "}
        </div>{" "}
        <div className={"hero-content"}>
          {" "}
          <h1 className={"hero-title"}>{"Meditation & Mindfulness"}</h1>{" "}
          <p className={"hero-subtitle"}>
            {
              "\n        Find your inner peace with meditative techniques, habit tracking, and calming visuals.\n      "
            }
          </p>{" "}
        </div>{" "}
      </section>{" "}
      <div className={"container"}>
        {" "}
        <div className={"leaf-left-section"}></div>{" "}
        <div className={"leaf-right-section"}></div>{" "}
        <div className={"leaf-left-bottom"}></div>{" "}
        <div className={"leaf-right-bottom"}></div>{" "}
        <section className={"feature-section"}>
          {" "}
          <div className={"glass-container"}>
            {" "}
            <h2 className={"section-title"}>
              {"Your Meditation Journey"}
            </h2>{" "}
            <p className={"section-subtitle"}>
              {
                "Track your progress and stay consistent with your mindfulness practice."
              }
            </p>{" "}
            <div className={"stats-row"}>
              {" "}
              <div className={"stat-card"}>
                {" "}
                <span className={"stat-value"} id={"statMins"}>
                  {"0"}
                </span>{" "}
                <span className={"stat-label"}>{"Total Minutes"}</span>{" "}
              </div>{" "}
              <div className={"stat-card"}>
                {" "}
                <span className={"stat-value"} id={"statSessions"}>
                  {"0"}
                </span>{" "}
                <span className={"stat-label"}>{"Sessions"}</span>{" "}
              </div>{" "}
              <div className={"stat-card"}>
                {" "}
                <span className={"stat-value"} id={"statStreak"}>
                  {"0"}
                </span>{" "}
                <span className={"stat-label"}>{"Day Streak"}</span>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className={"feature-section"}>
          {" "}
          <h2 className={"section-title"}>{"Meditation Techniques"}</h2>{" "}
          <p className={"section-subtitle"}>
            {
              "Explore different ways to practice mindfulness and find what works for you."
            }
          </p>{" "}
          <div className={"guide-grid"}>
            {" "}
            <div className={"guide-card"}>
              {" "}
              <div className={"guide-icon"}>
                <i className={"fas fa-brain"}></i>
              </div>{" "}
              <h3 className={"guide-title"}>{"Mindfulness (Vipassana)"}</h3>{" "}
              <p className={"guide-content"}>
                {
                  "\n            The practice of non-judgmental awareness. Observe your thoughts and sensations as they arise and pass away,\n            returning gently to your breath each time your mind wanders.\n          "
                }
              </p>{" "}
            </div>{" "}
            <div className={"guide-card"}>
              {" "}
              <div className={"guide-icon"}>
                <i className={"fas fa-heart"}></i>
              </div>{" "}
              <h3 className={"guide-title"}>{"Loving-Kindness (Metta)"}</h3>{" "}
              <p className={"guide-content"}>
                {
                  '\n            Focus on developing feelings of goodwill, kindness, and warmth towards yourself and others by silently\n            repeating phrases like "May I be happy, may I be well."\n          '
                }
              </p>{" "}
            </div>{" "}
            <div className={"guide-card"}>
              {" "}
              <div className={"guide-icon"}>
                <i className={"fas fa-spa"}></i>
              </div>{" "}
              <h3 className={"guide-title"}>{"Body Scan"}</h3>{" "}
              <p className={"guide-content"}>
                {
                  "\n            Mentally scan your body from head to toe, noticing any areas of tension or sensation. This practice builds\n            deep somatic awareness and promotes physical relaxation.\n          "
                }
              </p>{" "}
            </div>{" "}
            <div className={"guide-card"}>
              {" "}
              <div className={"guide-icon"}>
                <i className={"fas fa-eye"}></i>
              </div>{" "}
              <h3 className={"guide-title"}>{"Zen (Zazen)"}</h3>{" "}
              <p className={"guide-content"}>
                {
                  '\n            Simple seated meditation focused on posture and breath. It emphasizes "just sitting" (shikantaza) without\n            seeking any specific state of mind.\n          '
                }
              </p>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className={"breathing-container"}>
          {" "}
          <h2 className={"section-title"}>{"Box Breathing Exercise"}</h2>{" "}
          <p className={"section-subtitle"}>
            {
              "Follow the circle: Inhale for 4 counts, hold for 4, exhale for 4, hold for 4."
            }
          </p>{" "}
          <div className={"breathing-circle"} id={"breathingCircle"}>
            {" "}
            <div className={"visualizer-orb"}></div>{" "}
            <span>{"Inhale"}</span>{" "}
          </div>{" "}
          <div className={"breathing-controls"}>
            {" "}
            <button
              className={"btn-breathing"}
              id={"startBreathing"}
              onClick={() => {
                actions.current?.startBreathing();
              }}
            >
              {" "}
              <i className={"fas fa-play"}></i>
              {" Start\n        "}
            </button>{" "}
            <button
              className={"btn-breathing secondary"}
              id={"stopBreathing"}
              onClick={() => {
                actions.current?.stopBreathing();
              }}
              style={{ display: "none" }}
            >
              {" "}
              <i className={"fas fa-stop"}></i>
              {" Stop\n        "}
            </button>{" "}
          </div>{" "}
        </section>{" "}
        <section className={"timer-container"}>
          {" "}
          <h2 className={"section-title"}>{"Meditation Timer"}</h2>{" "}
          <p className={"section-subtitle"}>
            {
              "Set a timer for silent meditation or use with ambient sounds below."
            }
          </p>{" "}
          <div className={"timer-presets"}>
            {" "}
            <button
              className={"preset-btn"}
              onClick={(event) => {
                actions.current?.setTimer(5, event);
              }}
            >
              {"5 min"}
            </button>{" "}
            <button
              className={"preset-btn active"}
              onClick={(event) => {
                actions.current?.setTimer(10, event);
              }}
            >
              {"10 min"}
            </button>{" "}
            <button
              className={"preset-btn"}
              onClick={(event) => {
                actions.current?.setTimer(15, event);
              }}
            >
              {"15 min"}
            </button>{" "}
            <button
              className={"preset-btn"}
              onClick={(event) => {
                actions.current?.setTimer(20, event);
              }}
            >
              {"20 min"}
            </button>{" "}
            <button
              className={"preset-btn"}
              onClick={(event) => {
                actions.current?.setTimer(30, event);
              }}
            >
              {"30 min"}
            </button>{" "}
          </div>{" "}
          <div className={"timer-display"} id={"timerDisplay"}>
            {"10:00"}
          </div>{" "}
          <div className={"breathing-controls"}>
            {" "}
            <button
              className={"btn-breathing"}
              id={"startTimer"}
              onClick={() => {
                actions.current?.startTimer();
              }}
            >
              {" "}
              <i className={"fas fa-play"}></i>
              {" Start Timer\n        "}
            </button>{" "}
            <button
              className={"btn-breathing secondary"}
              id={"pauseTimer"}
              onClick={() => {
                actions.current?.pauseTimer();
              }}
              style={{ display: "none" }}
            >
              {" "}
              <i className={"fas fa-pause"}></i>
              {" Pause\n        "}
            </button>{" "}
            <button
              className={"btn-breathing secondary"}
              onClick={() => {
                actions.current?.resetTimer();
              }}
            >
              {" "}
              <i className={"fas fa-rotate-right"}></i>
              {" Reset\n        "}
            </button>{" "}
          </div>{" "}
        </section>{" "}
        <section className={"feature-section"}>
          {" "}
          <div className={"wisdom-card"}>
            {" "}
            <div className={"quote-text"} id={"quoteDisplay"}>
              {
                "\n          \"The mind is like water. When it's turbulent, it's difficult to see. When it's calm, everything becomes\n          clear.\"\n        "
              }
            </div>{" "}
            <div className={"quote-author"} id={"quoteAuthor"}>
              {"— Prasad Madura"}
            </div>{" "}
            <button
              className={"new-quote-btn"}
              onClick={() => {
                actions.current?.generateQuote();
              }}
            >
              <i className={"fas fa-sync-alt"}></i>
              {" New Wisdom"}
            </button>{" "}
          </div>{" "}
        </section>{" "}
      </div>{" "}
      <footer>
        {" "}
        <div className={"footer-content"}>
          {" "}
          <span className={"footer-logo"}>
            <i className={"fas fa-brain"}></i>
            {" Mindful Haven"}
          </span>{" "}
          <p>
            {
              "© 2025 Mindful Haven · Your Digital Sanctuary for Mental Wellness"
            }
          </p>{" "}
          <p style={{ marginTop: "10px", fontSize: "0.9rem", opacity: "0.7" }}>
            {"Crafting moments of peace in a busy world."}
          </p>{" "}
        </div>{" "}
      </footer>{" "}
      <div className={"mobile-bar"}>
        {" "}
        <a href={"/journey"} className={"nav-item"}>
          <i className={"fas fa-home"}></i>
          {"Home"}
        </a>{" "}
        <a href={"/meditation"} className={"nav-item active"}>
          <i className={"fas fa-spa"}></i>
          {"Meditate"}
        </a>{" "}
        <a href={"/games"} className={"nav-item"}>
          <i className={"fas fa-gamepad"}></i>
          {"Games"}
        </a>{" "}
        <a href={"/journal"} className={"nav-item"}>
          <i className={"fas fa-pen"}></i>
          {"Journal"}
        </a>{" "}
      </div>{" "}
    </>
  );
}
