"use client";
import { Controllers, invoke } from "../Controllers";
const scripts = [
  "/controllers/auth.js",
  "https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js",
  "/controllers/journal.js",
];
export default function Page() {
  return (
    <>
      <title>{"Journal & Worry Jar | Mindful Haven"}</title>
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
      <link rel={"stylesheet"} href={"/journal.css"} />{" "}
      <nav>
        {" "}
        <a
          href={"/journey"}
          className={"logo"}
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <i className={"fas fa-brain"}></i>
          {"\n      Mindful Haven"}
        </a>{" "}
        <ul className={"nav-center"}>
          {" "}
          <li>
            <a href={"/journey"}>{"Dashboard"}</a>
          </li>{" "}
          <li>
            <a href={"/healing-journey"}>{"Journey"}</a>
          </li>{" "}
          <li>
            <a href={"/mood-tracker"}>{"Mood"}</a>
          </li>{" "}
          <li>
            <a href={"/journal"} className={"active"}>
              {"Journal"}
            </a>
          </li>{" "}
          <li>
            <a href={"/crisis"}>{"Crisis"}</a>
          </li>{" "}
        </ul>{" "}
        <div className={"nav-right"}>
          {" "}
          <div
            className={"theme-toggle"}
            id={"themeToggle"}
            data-theme={"light"}
          >
            {" "}
            <i className={"fas fa-sun"}></i> <span>{"Light"}</span>{" "}
          </div>{" "}
          <a href={"/counselors"}>
            <i className={"fas fa-user-md"}></i>
            {" Support"}
          </a>{" "}
        </div>{" "}
      </nav>{" "}
      <section className={"hero-strip"}>
        {" "}
        <div className={"leaf-left-hero"}></div>{" "}
        <div className={"leaf-right-hero"}></div>{" "}
        <div className={"mindful-buddies"}></div>{" "}
        <div className={"affirmation-bubble"}>
          {" "}
          <p>{"✨ Reflect & release... ✨"}</p>{" "}
        </div>{" "}
        <div className={"hero-inner"}>
          {" "}
          <h1 className={"hero-title"}>{"Journal & Worry Jar"}</h1>{" "}
          <p className={"hero-sub"}>
            {
              "A safe space to reflect, process emotions, and store worries for later"
            }
          </p>{" "}
        </div>{" "}
      </section>{" "}
      <main className={"main"}>
        {" "}
        <div className={"leaf-left-section"}></div>{" "}
        <div className={"leaf-right-section"}></div>{" "}
        <div className={"leaf-left-bottom"}></div>{" "}
        <div className={"leaf-right-bottom"}></div>{" "}
        <div className={"main-inner"}>
          {" "}
          <div className={"stats-section"}>
            {" "}
            <div className={"stats-grid"}>
              {" "}
              <div className={"stat-card"}>
                {" "}
                <div className={"stat-number"} id={"totalEntries"}>
                  {"0"}
                </div>{" "}
                <div className={"stat-label"}>{"Total Entries"}</div>{" "}
              </div>{" "}
              <div className={"stat-card"}>
                {" "}
                <div className={"stat-number"} id={"streakDays"}>
                  {"0"}
                </div>{" "}
                <div className={"stat-label"}>{"Writing Streak"}</div>{" "}
              </div>{" "}
              <div className={"stat-card"}>
                {" "}
                <div className={"stat-number"} id={"avgMood"}>
                  {"😐"}
                </div>{" "}
                <div className={"stat-label"}>{"Avg Mood"}</div>{" "}
              </div>{" "}
              <div className={"stat-card"}>
                {" "}
                <div className={"stat-number"} id={"wordsToday"}>
                  {"0"}
                </div>{" "}
                <div className={"stat-label"}>{"Words Today"}</div>{" "}
              </div>{" "}
              <div className={"stat-card"}>
                {" "}
                <div className={"stat-number"} id={"worryCount"}>
                  {"0"}
                </div>{" "}
                <div className={"stat-label"}>{"Worries Stored"}</div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <div className={"journal-column"}>
            {" "}
            <div className={"card"}>
              {" "}
              <h3>{"Today's Reflection"}</h3>{" "}
              <p className={"sub"}>
                {
                  "How are you feeling? Write freely or use the personalized prompt below"
                }
              </p>{" "}
              <div className={"mood-selector"} id={"journalMoodScale"}>
                {" "}
                <div className={"mood-btn"} data-mood={"1"} title={"Very bad"}>
                  {"😢"}
                </div>{" "}
                <div className={"mood-btn"} data-mood={"2"} title={"Bad"}>
                  {"😟"}
                </div>{" "}
                <div className={"mood-btn"} data-mood={"3"} title={"Okay"}>
                  {"😐"}
                </div>{" "}
                <div className={"mood-btn"} data-mood={"4"} title={"Good"}>
                  {"🙂"}
                </div>{" "}
                <div className={"mood-btn"} data-mood={"5"} title={"Great"}>
                  {"😊"}
                </div>{" "}
              </div>{" "}
              <div
                className={"prompt-box"}
                id={"promptBox"}
                onClick={() => {
                  invoke("newPrompt");
                }}
              >
                {" "}
                <i className={"fas fa-lightbulb"}></i>{" "}
                <span id={"todayPrompt"}>
                  {"Click for a new prompt..."}
                </span>{" "}
              </div>{" "}
              <div className={"input-group"}>
                {" "}
                <label>{"Your journal entry"}</label>{" "}
                <textarea
                  id={"journalText"}
                  placeholder={
                    "Let your thoughts flow freely here... What's on your mind today?"
                  }
                ></textarea>{" "}
              </div>{" "}
              <div className={"btn-row"}>
                {" "}
                <button className={"btn-burn"} id={"burnEntry"}>
                  {" "}
                  <i className={"fas fa-fire"}></i>
                  {" Burn Entry\n            "}
                </button>{" "}
                <button className={"btn-primary"} id={"saveEntry"}>
                  {" "}
                  <i className={"fas fa-save"}></i>
                  {" Save Reflection\n            "}
                </button>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"card"}>
              {" "}
              <h3>{"Your Reflections"}</h3>{" "}
              <p className={"sub"}>
                {"Recent entries with mood tracking (last 10)"}
              </p>{" "}
              <div id={"entriesHistory"}></div>{" "}
            </div>{" "}
          </div>{" "}
          <div className={"worry-column"}>
            {" "}
            <div className={"jar-card"}>
              {" "}
              <h3>{"🫙 Worry Jar"}</h3>{" "}
              <p className={"sub"}>
                {"Store worries for later when you're ready to process them"}
              </p>{" "}
              <div
                id={"theJar"}
                className={"jar-container"}
                onClick={() => {
                  invoke("openJar");
                }}
              >
                {" "}
                <div className={"jar-lid"}></div>{" "}
                <div className={"jar-body"}>
                  {" "}
                  <div className={"jar-glass"}></div>{" "}
                  <div
                    id={"firefly-zone"}
                    style={{
                      width: "100%",
                      height: "100%",
                      position: "relative",
                    }}
                  ></div>{" "}
                </div>{" "}
              </div>{" "}
              <div className={"worry-input-row"}>
                {" "}
                <input
                  type={"text"}
                  id={"worryInput"}
                  className={"worry-input"}
                  placeholder={"Type a worry..."}
                />{" "}
                <button
                  className={"btn-add-worry"}
                  onClick={() => {
                    invoke("addWorry");
                  }}
                >
                  {" "}
                  <i className={"fas fa-plus"}></i>{" "}
                </button>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </main>{" "}
      <div className={"modal-overlay"} id={"worryModal"}>
        {" "}
        <div className={"modal-card"}>
          {" "}
          <div className={"modal-header"}>
            {" "}
            <div className={"modal-title"}>
              <i className={"fas fa-book-open"}></i>
              {" Process Your Worries"}
            </div>{" "}
            <i
              className={"fas fa-times close-modal"}
              onClick={() => {
                invoke("closeWorryModal");
              }}
            ></i>{" "}
          </div>{" "}
          <div className={"modal-content"} id={"worryListArea"}></div>{" "}
        </div>{" "}
      </div>{" "}
      <div className={"mobile-bar"}>
        {" "}
        <a href={"/journey"} className={"nav-item"}>
          <i className={"fas fa-home"}></i>
          {"Home"}
        </a>{" "}
        <a href={"/meditation"} className={"nav-item"}>
          <i className={"fas fa-spa"}></i>
          {"Meditate"}
        </a>{" "}
        <a href={"/games"} className={"nav-item"}>
          <i className={"fas fa-gamepad"}></i>
          {"Games"}
        </a>{" "}
        <a href={"/journal"} className={"nav-item active"}>
          <i className={"fas fa-pen"}></i>
          {"Journal"}
        </a>{" "}
      </div>{" "}
      <Controllers scripts={scripts} />
    </>
  );
}
