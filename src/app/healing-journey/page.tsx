"use client";
import { Controllers } from "../Controllers";
const scripts = [
  "/controllers/auth.js",
  "/controllers/healing-journey-inline.js",
  "/controllers/healing-journey.js",
];
export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="/healing-journey-inline.css" />
      <title>{"Healing Journey | Mindful Haven"}</title>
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
      <link rel={"stylesheet"} href={"/healing-journey.css"} />{" "}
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
            <a href={"/healing-journey"} className={"active"}>
              {"Journey"}
            </a>
          </li>{" "}
          <li>
            <a href={"/mood-tracker"}>{"Mood"}</a>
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
      <section className={"hero"}>
        {" "}
        <div className={"mindful-buddies"}></div>{" "}
        <div className={"affirmation-bubble"}>
          {" "}
          <p>{"✨ You're doing great! Every step forward counts. ✨"}</p>{" "}
        </div>{" "}
        <div className={"hero-inner"}>
          {" "}
          <div className={"hero-left"}>
            {" "}
            <div className={"mood-checkin"}>
              {" "}
              <div className={"mood-checkin-title"}>
                {"How are you feeling right now?"}
              </div>{" "}
              <div className={"mood-emojis"}>
                {" "}
                <button
                  className={"emoji-btn"}
                  data-mood={"1"}
                  title={"Very Low"}
                >
                  {"😢"}
                </button>{" "}
                <button className={"emoji-btn"} data-mood={"2"} title={"Shaky"}>
                  {"😕"}
                </button>{" "}
                <button className={"emoji-btn"} data-mood={"3"} title={"Okay"}>
                  {"😐"}
                </button>{" "}
                <button className={"emoji-btn"} data-mood={"4"} title={"Calm"}>
                  {"😌"}
                </button>{" "}
                <button className={"emoji-btn"} data-mood={"5"} title={"Good"}>
                  {"😊"}
                </button>{" "}
              </div>{" "}
              <div className={"mood-feedback"} id={"moodFeedback"}>
                {"Thanks for checking in."}
              </div>{" "}
            </div>{" "}
            <div className={"pill"}>
              <i className={"fas fa-seedling"}></i>
              {" The Healing Journey"}
            </div>{" "}
            <h1>{"Your Personalized Path"}</h1>{" "}
            <p id={"heroSubtitle"}>{"Loading your data..."}</p>{" "}
            <div className={"badge-level"} id={"levelBadge"}>
              {" "}
              <span className={"badge-dot"}></span> <span></span>{" "}
            </div>{" "}
            <div className={"progress-card"}>
              {" "}
              <div className={"progress-row"}>
                {" "}
                <span>{"Today's activity completion"}</span>{" "}
                <span id={"journeyPercent"}>{"0%"}</span>{" "}
              </div>{" "}
              <div className={"progress-bar"}>
                {" "}
                <div className={"progress-fill"} id={"journeyBar"}></div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <div className={"hero-right"}>
            {" "}
            <div className={"hero-right-title"}>
              {" "}
              <i className={"fas fa-target"}></i>
              {" Today's focus\n        "}
            </div>{" "}
            <div className={"hero-right-sub"} id={"todayFocus"}>
              {"A short routine to match your current stress level."}
            </div>{" "}
            <div
              style={{
                fontSize: "0.75rem",
                color: "var(--text-muted)",
                marginBottom: "12px",
                opacity: "0.8",
              }}
            >
              {" "}
              <i className={"fas fa-info-circle"}></i>
              {" Small routines help your nervous system feel safer.\n        "}
            </div>{" "}
            <div className={"mini-progress"}>
              {" "}
              <div className={"mini-progress-label"}>
                {" "}
                <span>{"Activities completed"}</span>{" "}
                <span id={"todayPercent"}>{"0%"}</span>{" "}
              </div>{" "}
              <div className={"mini-progress-bar"}>
                {" "}
                <div
                  className={"mini-progress-fill"}
                  id={"todayBar"}
                ></div>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"task-list"} id={"taskList"}></div>{" "}
            <div className={"reflection-box"}>
              {" "}
              <div className={"reflection-prompt"}>
                {"What helped you feel even slightly better today?"}
              </div>{" "}
              <textarea
                className={"reflection-input"}
                id={"reflectionInput"}
                placeholder={"A small win or a calm moment..."}
              ></textarea>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <main className={"main"}>
        {" "}
        <div className={"main-inner"}>
          {" "}
          <div>
            {" "}
            <section className={"section-card"}>
              {" "}
              <div className={"section-title"}>
                <i className={"fas fa-compass"}></i>
                {" Wellness Tools"}
              </div>{" "}
              <div className={"section-sub"}>
                {"Use these anytime — there’s no right order."}
              </div>{" "}
              <div className={"quick-links"}>
                {" "}
                <a href={"/mood-tracker"} className={"quick-link"}>
                  {" "}
                  <div className={"quick-link-icon"}>
                    <i className={"fas fa-heart"}></i>
                  </div>{" "}
                  <div className={"quick-link-text"}>
                    {" "}
                    <div className={"quick-link-title"}>
                      {"Mood Tracking"}
                    </div>{" "}
                    <div className={"quick-link-desc"}>
                      {"Monitor emotional patterns"}
                    </div>{" "}
                  </div>{" "}
                </a>{" "}
                <a href={"/journal"} className={"quick-link"}>
                  {" "}
                  <div className={"quick-link-icon"}>
                    <i className={"fas fa-pen"}></i>
                  </div>{" "}
                  <div className={"quick-link-text"}>
                    {" "}
                    <div className={"quick-link-title"}>
                      {"Reflective Journal"}
                    </div>{" "}
                    <div className={"quick-link-desc"}>
                      {"Process your thoughts"}
                    </div>{" "}
                  </div>{" "}
                </a>{" "}
                <a href={"/breathing"} className={"quick-link"}>
                  {" "}
                  <div className={"quick-link-icon"}>
                    <i className={"fas fa-wind"}></i>
                  </div>{" "}
                  <div className={"quick-link-text"}>
                    {" "}
                    <div className={"quick-link-title"}>
                      {"Breathing Exercise"}
                    </div>{" "}
                    <div className={"quick-link-desc"}>
                      {"Regulate nervous system"}
                    </div>{" "}
                  </div>{" "}
                </a>{" "}
                <a href={"/crisis"} className={"quick-link"}>
                  {" "}
                  <div className={"quick-link-icon"}>
                    <i className={"fas fa-shield-heart"}></i>
                  </div>{" "}
                  <div className={"quick-link-text"}>
                    {" "}
                    <div className={"quick-link-title"}>
                      {"Crisis Resources"}
                    </div>{" "}
                    <div className={"quick-link-desc"}>
                      {"Safety support access"}
                    </div>{" "}
                  </div>{" "}
                </a>{" "}
              </div>{" "}
            </section>{" "}
            <section className={"section-card"}>
              {" "}
              <div
                className={"section-title collapsible-header"}
                id={"weekToggle"}
              >
                {" "}
                <i className={"fas fa-calendar-week"}></i>
                {" Weekly Activity Plan\n            "}
                <i
                  className={"fas fa-chevron-down"}
                  style={{ marginLeft: "auto", fontSize: "0.9rem" }}
                ></i>{" "}
              </div>{" "}
              <div className={"collapsible-content"} id={"weekContent"}>
                {" "}
                <div className={"section-sub"} style={{ marginTop: "10px" }}>
                  {"Structured activities based on your assessment"}
                </div>{" "}
                <div className={"week-grid"} id={"weekPlan"}></div>{" "}
                <div
                  style={{
                    marginTop: "10px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: "0.78rem",
                    color: "var(--text-muted)",
                  }}
                >
                  {" "}
                  <span id={"weekStats"}>
                    {"Weekly engagement: 0/7 days"}
                  </span>{" "}
                  <a href={"#"} id={"regenPlan"} className={"link-btn"}>
                    <i className={"fas fa-rotate"}></i>
                    {" Generate new plan"}
                  </a>{" "}
                </div>{" "}
              </div>{" "}
            </section>{" "}
          </div>{" "}
          <div>
            {" "}
            <section className={"section-card"}>
              {" "}
              <div className={"section-title"}>
                <i className={"fas fa-chart-line"}></i>
                {" Progress Insights"}
              </div>{" "}
              <div className={"section-sub"}>
                {"Therapeutic activity tracking"}
              </div>{" "}
              <div className={"stats-grid"}>
                {" "}
                <div className={"stat-box"}>
                  {" "}
                  <div className={"stat-number"}>
                    {" "}
                    <span id={"totalTasks"}>{"0"}</span>{" "}
                  </div>{" "}
                  <div className={"stat-label"}>
                    {"Activities completed"}
                  </div>{" "}
                </div>{" "}
                <div className={"stat-box"}>
                  {" "}
                  <div className={"stat-number"}>
                    {" "}
                    <span id={"moodCheckins"}>{"0"}</span>{" "}
                    <span id={"moodTrend"} className={"stat-trend"}></span>{" "}
                  </div>{" "}
                  <div className={"stat-label"}>{"Mood check-ins"}</div>{" "}
                </div>{" "}
                <div className={"stat-box"}>
                  {" "}
                  <div className={"stat-number"}>
                    {" "}
                    <span id={"journalEntries"}>{"0"}</span>{" "}
                  </div>{" "}
                  <div className={"stat-label"}>{"Journal entries"}</div>{" "}
                </div>{" "}
                <div className={"stat-box"}>
                  {" "}
                  <div className={"stat-number"}>
                    {" "}
                    <span id={"statsTrend"} className={"stat-trend stable"}>
                      {"stable"}
                    </span>{" "}
                  </div>{" "}
                  <div className={"stat-label"}>{"Stress Trend"}</div>{" "}
                </div>{" "}
              </div>{" "}
            </section>{" "}
            <section className={"section-card"}>
              {" "}
              <div className={"section-title"}>
                <i className={"fas fa-user-circle"}></i>
                {" Assessment Profile"}
              </div>{" "}
              <div className={"section-sub"}>{"Your personalization data"}</div>{" "}
              <div className={"pill-row"} id={"profilePills"}></div>{" "}
              <a href={"/assessment"} className={"link-btn"}>
                <i className={"fas fa-pen"}></i>
                {" Retake assessment"}
              </a>{" "}
            </section>{" "}
            <section className={"section-card"}>
              {" "}
              <div className={"section-title"}>
                <i className={"fas fa-shield-alt"}></i>
                {" Safety Resources"}
              </div>{" "}
              <div id={"safetyBlock"}></div>{" "}
              <a href={"/crisis"} className={"link-btn"}>
                <i className={"fas fa-phone-volume"}></i>
                {" View crisis hotlines"}
              </a>{" "}
              <a href={"/counselors"} className={"link-btn"}>
                <i className={"fas fa-user-md"}></i>
                {" Find professional support"}
              </a>{" "}
            </section>{" "}
          </div>{" "}
        </div>{" "}
      </main>{" "}
      <button
        className={"sos-btn"}
        onClick={() => {
          window.location.href = "/crisis";
        }}
        title={"Emergency Support"}
      >
        {"SOS"}
      </button>{" "}
      <Controllers scripts={scripts} />
    </>
  );
}
