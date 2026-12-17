"use client";
import Link from "next/link";
import { Controllers, invoke } from "../Controllers";
const scripts = ["/controllers/auth.js", "/controllers/journey.js"];
export default function Page() {
  return (
    <>
      <title>{"Mindful Haven | Dashboard"}</title>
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
      <link rel={"stylesheet"} href={"/journey.css"} />{" "}
      <nav>
        {" "}
        <Link prefetch={false} href={"/"} className={"logo"}>
          {" "}
          <i className={"fas fa-brain"}></i>
          {" Mindful Haven\n    "}
        </Link>{" "}
        <ul className={"nav-links"}>
          {" "}
          <li>
            <Link prefetch={false} href={"/"}>{"Home"}</Link>
          </li>{" "}
          <li>
            <a href={"/journal"}>{"Journal"}</a>
          </li>{" "}
          <li>
            <a href={"/meditation"}>{"Meditate"}</a>
          </li>{" "}
          <li>
            <a href={"/counselors"}>{"Connect"}</a>
          </li>{" "}
        </ul>{" "}
        <div className={"nav-right"}>
          {" "}
          <button
            className={"theme-toggle"}
            id={"themeToggle"}
            aria-label={"Toggle night mode"}
          >
            {" "}
            <i className={"fas fa-moon"}></i>{" "}
            <span id={"themeLabel"}>{"Dark"}</span>{" "}
          </button>{" "}
          <a
            href={"/settings"}
            className={"theme-toggle"}
            aria-label={"Settings"}
            style={{
              marginLeft: "8px",
              textDecoration: "none",
              color: "inherit",
            }}
          >
            {" "}
            <i className={"fas fa-cog"}></i>{" "}
          </a>{" "}
          <button
            className={"theme-toggle"}
            onClick={() => {
              invoke("signOut");
            }}
            aria-label={"Sign Out"}
            style={{ marginLeft: "8px" }}
          >
            {" "}
            <i className={"fas fa-sign-out-alt"}></i>{" "}
          </button>{" "}
        </div>{" "}
      </nav>{" "}
      <section className={"hero"}>
        {" "}
        <div className={"leaf-left-hero"}></div>{" "}
        <div className={"leaf-right-hero"}></div>{" "}
        <div className={"mindful-buddies"}></div>{" "}
        <div className={"hero-content"}>
          {" "}
          <div>
            {" "}
            <h1 className={"hero-title"}>
              {"Welcome to your calm dashboard"}
            </h1>{" "}
            <p className={"hero-sub"}>
              {
                "\n          Hop between music, games, journaling, and support — all in one soft, leafy space that matches your landing\n          page.\n        "
              }
            </p>{" "}
            <div className={"hero-pill-row"}>
              {" "}
              <div className={"hero-pill"}>
                <i className={"fas fa-face-smile"}></i>
                {" Mood‑based tools"}
              </div>{" "}
              <div className={"hero-pill"}>
                <i className={"fas fa-music"}></i>
                {" Focus & sleep"}
              </div>{" "}
              <div className={"hero-pill"}>
                <i className={"fas fa-gamepad"}></i>
                {" Light games"}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <div className={"hero-right"}>
            {" "}
            <div className={"hero-right-header"}>
              {" "}
              <span>{"Monthly view"}</span>{" "}
              <span
                id={"miniMonthLabel"}
                style={{ fontWeight: "600" }}
              ></span>{" "}
            </div>{" "}
            <div className={"mini-cal-grid"} id={"miniCalendar"}></div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section className={"features-grid"}>
        {" "}
        <div className={"leaf-left-section"}></div>{" "}
        <div className={"leaf-right-section"}></div>{" "}
        <div className={"leaf-left-bottom"}></div>{" "}
        <div className={"leaf-right-bottom"}></div>{" "}
        <div className={"feature-card"}>
          {" "}
          <i className={"fas fa-headphones"}></i> <h3>{"Soothing Sounds"}</h3>{" "}
          <p>
            {
              "Curated ambience and playlists that match your current mood and help you breathe easier."
            }
          </p>{" "}
          <a href={"/music"} className={"blue-btn"}>
            {"\n        Explore Now "}
            <i className={"fas fa-arrow-right"}></i>{" "}
          </a>{" "}
        </div>{" "}
        <div className={"feature-card"}>
          {" "}
          <i className={"fas fa-gamepad"}></i> <h3>{"Mind Games"}</h3>{" "}
          <p>
            {
              "Short, low‑pressure games that gently distract, ground, and train your attention."
            }
          </p>{" "}
          <a href={"/games"} className={"blue-btn"}>
            {"\n        Explore Now "}
            <i className={"fas fa-arrow-right"}></i>{" "}
          </a>{" "}
        </div>{" "}
        <div className={"feature-card"}>
          {" "}
          <i className={"fas fa-hiking"}></i> <h3>{"Healing Journey"}</h3>{" "}
          <p>
            {
              "Guided paths through emotions, recovery steps, and progress tracking for your personal growth."
            }
          </p>{" "}
          <a
            href={"#"}
            onClick={(event) => {
              invoke("checkHealingAccess", event);
            }}
            className={"blue-btn"}
          >
            {"\n        Explore Now "}
            <i className={"fas fa-arrow-right"}></i>{" "}
          </a>{" "}
        </div>{" "}
      </section>{" "}
      <section className={"explore-more"}>
        {" "}
        <h2>{"Explore more"}</h2>{" "}
        <div className={"icon-strip"}>
          {" "}
          <a href={"/meditation"} className={"square-item bg-meditation"}>
            {" "}
            <i className={"fas fa-spa"}></i>
            {" Meditation\n      "}
          </a>{" "}
          <a href={"/pomodoro"} className={"square-item bg-pomodoro"}>
            {" "}
            <i className={"fas fa-clock"}></i>
            {" Pomodoro\n      "}
          </a>{" "}
          <a href={"/yoga"} className={"square-item bg-yoga"}>
            {" "}
            <i className={"fas fa-spa"}></i>
            {" Yoga\n      "}
          </a>{" "}
          <a href={"/counselors"} className={"square-item bg-counselors"}>
            {" "}
            <i className={"fas fa-user-md"}></i>
            {" Counselors\n      "}
          </a>{" "}
          <a href={"/chatbot"} className={"square-item bg-chatbot"}>
            {" "}
            <i className={"fas fa-robot"}></i>
            {" AI Chatbot\n      "}
          </a>{" "}
          <a href={"/positivity"} className={"square-item bg-positivity"}>
            {" "}
            <i className={"fas fa-smile"}></i>
            {" Positivity\n      "}
          </a>{" "}
        </div>{" "}
      </section>{" "}
      <a href={"/crisis"} className={"sos-floating"}>
        {"SOS"}
      </a>{" "}
      <div
        className={"ai-fab"}
        onClick={() => {
          window.location.href = "/chatbot";
        }}
      >
        {" "}
        <i className={"fas fa-robot"} style={{ fontSize: "1.2rem" }}></i>{" "}
      </div>{" "}
      <div className={"mobile-bar"}>
        {" "}
        <Link prefetch={false} href={"/"} className={"nav-item"}>
          <i className={"fas fa-home"}></i>
          {"Home"}
        </Link>{" "}
        <a href={"/journal"} className={"nav-item"}>
          <i className={"fas fa-book"}></i>
          {"Journal"}
        </a>{" "}
        <a href={"/counselors"} className={"nav-item"}>
          <i className={"fas fa-user-circle"}></i>
          {"Therapy"}
        </a>{" "}
        <a href={"/games"} className={"nav-item"}>
          <i className={"fas fa-gamepad"}></i>
          {"Games"}
        </a>{" "}
      </div>{" "}
      <Controllers scripts={scripts} />
    </>
  );
}
