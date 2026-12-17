"use client";
import { Controllers, invoke } from "../Controllers";
const scripts = ["/controllers/auth.js", "/controllers/mood-tracker.js"];
export default function Page() {
  return (
    <>
      <title>{"Mood Tracker | Mindful Haven"}</title>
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
      <link rel={"stylesheet"} href={"/mood-tracker.css"} />{" "}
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
            <a href={"/mood-tracker"} className={"active"}>
              {"Mood"}
            </a>
          </li>{" "}
          <li>
            <a href={"/journal"}>{"Journal"}</a>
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
        <div className={"botanical-left"}></div>{" "}
        <div className={"botanical-right"}></div>{" "}
        <div className={"mindful-buddies"}></div>{" "}
        <div className={"affirmation-bubble"}>
          {" "}
          <p>{"✨ How are you feeling today? ✨"}</p>{" "}
        </div>{" "}
        <div className={"hero-inner"}>
          {" "}
          <h1 className={"hero-title"}>{"Daily Mood Tracker"}</h1>{" "}
          <p className={"hero-sub"}>
            {
              "Track your emotions to identify patterns, triggers, and gain self-awareness"
            }
          </p>{" "}
        </div>{" "}
      </section>{" "}
      <main className={"main"}>
        {" "}
        <div className={"main-inner"}>
          {" "}
          <div className={"stats-grid"}>
            {" "}
            <div className={"stat-card"}>
              {" "}
              <div className={"stat-number"} id={"totalEntries"}>
                {"0"}
              </div>{" "}
              <div className={"stat-label"}>{"Total Check-ins"}</div>{" "}
            </div>{" "}
            <div className={"stat-card"}>
              {" "}
              <div className={"stat-number"} id={"avgMood"}>
                {"--"}
              </div>{" "}
              <div className={"stat-label"}>{"Avg Mood (7d)"}</div>{" "}
            </div>{" "}
            <div className={"stat-card"}>
              {" "}
              <div className={"stat-number"} id={"bestDay"}>
                {"--"}
              </div>{" "}
              <div className={"stat-label"}>{"Best Day"}</div>{" "}
            </div>{" "}
            <div className={"stat-card"}>
              {" "}
              <div className={"stat-number"} id={"checkInStreak"}>
                {"0"}
              </div>{" "}
              <div className={"stat-label"}>{"Check-in Days"}</div>{" "}
            </div>{" "}
          </div>{" "}
          <div className={"card"}>
            {" "}
            <h3>{"How are you feeling right now?"}</h3>{" "}
            <p className={"sub"}>
              {"Select the emoji that best represents your current mood"}
            </p>{" "}
            <div className={"mood-scale"} id={"moodScale"}>
              {" "}
              <div className={"mood-btn"} data-mood={"1"} title={"Very bad"}>
                {"\n            😢\n            "}
                <span className={"mood-label"}>{"Very Bad"}</span>{" "}
              </div>{" "}
              <div className={"mood-btn"} data-mood={"2"} title={"Bad"}>
                {"\n            😟\n            "}
                <span className={"mood-label"}>{"Bad"}</span>{" "}
              </div>{" "}
              <div className={"mood-btn"} data-mood={"3"} title={"Okay"}>
                {"\n            😐\n            "}
                <span className={"mood-label"}>{"Okay"}</span>{" "}
              </div>{" "}
              <div className={"mood-btn"} data-mood={"4"} title={"Good"}>
                {"\n            🙂\n            "}
                <span className={"mood-label"}>{"Good"}</span>{" "}
              </div>{" "}
              <div className={"mood-btn"} data-mood={"5"} title={"Great"}>
                {"\n            😊\n            "}
                <span className={"mood-label"}>{"Great"}</span>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"input-group"}>
              {" "}
              <label>{"Energy Level"}</label>{" "}
              <select id={"energyLevel"}>
                {" "}
                <option value={""}>{"Select your energy level"}</option>{" "}
                <option value={"1"}>{"Very Low"}</option>{" "}
                <option value={"2"}>{"Low"}</option>{" "}
                <option value={"3"}>{"Moderate"}</option>{" "}
                <option value={"4"}>{"High"}</option>{" "}
                <option value={"5"}>{"Very High"}</option>{" "}
              </select>{" "}
            </div>{" "}
            <div className={"input-group"}>
              {" "}
              <label>
                {"What influenced your mood? (Select all that apply)"}
              </label>{" "}
              <div className={"factors-grid"} id={"factorsGrid"}>
                {" "}
                <div className={"factor-checkbox"}>
                  {" "}
                  <input
                    type={"checkbox"}
                    id={"sleep"}
                    defaultValue={"sleep"}
                  />{" "}
                  <label htmlFor={"sleep"}>
                    <i className={"fas fa-bed"}></i>
                    {" Sleep Quality"}
                  </label>{" "}
                </div>{" "}
                <div className={"factor-checkbox"}>
                  {" "}
                  <input
                    type={"checkbox"}
                    id={"exercise"}
                    defaultValue={"exercise"}
                  />{" "}
                  <label htmlFor={"exercise"}>
                    <i className={"fas fa-running"}></i>
                    {" Exercise"}
                  </label>{" "}
                </div>{" "}
                <div className={"factor-checkbox"}>
                  {" "}
                  <input
                    type={"checkbox"}
                    id={"social"}
                    defaultValue={"social"}
                  />{" "}
                  <label htmlFor={"social"}>
                    <i className={"fas fa-users"}></i>
                    {" Social Time"}
                  </label>{" "}
                </div>{" "}
                <div className={"factor-checkbox"}>
                  {" "}
                  <input
                    type={"checkbox"}
                    id={"work"}
                    defaultValue={"work"}
                  />{" "}
                  <label htmlFor={"work"}>
                    <i className={"fas fa-briefcase"}></i>
                    {" Work Stress"}
                  </label>{" "}
                </div>{" "}
                <div className={"factor-checkbox"}>
                  {" "}
                  <input
                    type={"checkbox"}
                    id={"weather"}
                    defaultValue={"weather"}
                  />{" "}
                  <label htmlFor={"weather"}>
                    <i className={"fas fa-cloud-sun"}></i>
                    {" Weather"}
                  </label>{" "}
                </div>{" "}
                <div className={"factor-checkbox"}>
                  {" "}
                  <input
                    type={"checkbox"}
                    id={"food"}
                    defaultValue={"food"}
                  />{" "}
                  <label htmlFor={"food"}>
                    <i className={"fas fa-utensils"}></i>
                    {" Meals"}
                  </label>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"input-group"}>
              {" "}
              <label>{"Additional notes (optional)"}</label>{" "}
              <textarea
                id={"moodNote"}
                placeholder={
                  "Any specific thoughts, events, or feelings you want to remember..."
                }
              ></textarea>{" "}
            </div>{" "}
            <button className={"btn-primary"} id={"saveMood"}>
              {"Save Mood Check-in"}
            </button>{" "}
          </div>{" "}
          <div className={"card"}>
            {" "}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "16px",
              }}
            >
              {" "}
              <div>
                {" "}
                <h3>{"Mood Trends"}</h3>{" "}
                <p className={"sub"}>
                  {"Visualize your emotional patterns over time"}
                </p>{" "}
              </div>{" "}
              <div className={"period-selector"}>
                {" "}
                <button
                  className={"period-btn active"}
                  data-period={"7"}
                  onClick={() => {
                    invoke("changePeriod", 7);
                  }}
                >
                  {"7 Days"}
                </button>{" "}
                <button
                  className={"period-btn"}
                  data-period={"14"}
                  onClick={() => {
                    invoke("changePeriod", 14);
                  }}
                >
                  {"14 Days"}
                </button>{" "}
                <button
                  className={"period-btn"}
                  data-period={"30"}
                  onClick={() => {
                    invoke("changePeriod", 30);
                  }}
                >
                  {"30 Days"}
                </button>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"chart-container"}>
              {" "}
              <svg
                className={"chart-svg"}
                id={"moodChart"}
                viewBox={"0 0 800 200"}
                preserveAspectRatio={"none"}
              ></svg>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"card"}
            id={"insightsCard"}
            style={{ display: "none" }}
          >
            {" "}
            <h3>{"Pattern Insights"}</h3>{" "}
            <p className={"sub"}>{"Based on your recent mood logs"}</p>{" "}
            <div id={"insightsContent"}></div>{" "}
          </div>{" "}
          <div className={"card"}>
            {" "}
            <h3>{"Your Mood History"}</h3>{" "}
            <p className={"sub"}>{"Recent check-ins with detailed context"}</p>{" "}
            <div id={"moodHistory"}></div>{" "}
          </div>{" "}
        </div>{" "}
      </main>{" "}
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
        <a href={"/journal"} className={"nav-item"}>
          <i className={"fas fa-pen"}></i>
          {"Journal"}
        </a>{" "}
      </div>{" "}
      <Controllers scripts={scripts} />
    </>
  );
}
