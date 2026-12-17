"use client";
import { useActions } from "../useActions";
import { mount } from "../../features/kindness";
export default function Page() {
  const actions = useActions(mount, false);
  return (
    <>
      <title>{"Kindness Challenge | Mindful Haven"}</title>
      <link
        rel={"stylesheet"}
        href={
          "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
        }
      />
      <link
        rel={"stylesheet"}
        href={
          "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap"
        }
      />
      <link rel="stylesheet" href="/kindness-inline.css" />{" "}
      <nav>
        {" "}
        <div className={"logo"}>
          <i className={"fas fa-brain"}></i>
          {" Mindful Haven"}
        </div>{" "}
        <ul className={"nav-links"}>
          {" "}
          <li>
            <a href={"/journey"}>{"Home"}</a>
          </li>{" "}
          <li>
            <a href={"/journal"}>{"Journal"}</a>
          </li>{" "}
          <li>
            <a href={"/positivity"}>{"Positivity"}</a>
          </li>{" "}
        </ul>{" "}
        <div
          className={"nav-right"}
          style={{ display: "flex", gap: "16px", alignItems: "center" }}
        >
          {" "}
          <a
            href={"support.html"}
            className={"support-pill"}
            style={{ textDecoration: "none", fontSize: "0.95rem" }}
          >
            {"Support"}
          </a>{" "}
          <div
            className={"theme-toggle"}
            id={"themeToggle"}
            style={{
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 12px",
              borderRadius: "30px",
              background: "rgba(0,0,0,0.05)",
            }}
          >
            {" "}
            <i className={"fas fa-sun"}></i>{" "}
            <span id={"themeLabel"}>{"Light"}</span>{" "}
          </div>{" "}
        </div>{" "}
      </nav>{" "}
      <div className={"hero-container"}>
        {" "}
        <div className={"leaf-left-hero"}></div>{" "}
        <div className={"leaf-right-hero"}></div>{" "}
        <div className={"hero-card"}>
          {" "}
          <p
            style={{
              textTransform: "uppercase",
              fontWeight: "800",
              fontSize: "0.8rem",
              letterSpacing: "2px",
              color: "rgba(255,255,255,0.8)",
            }}
          >
            {"\n                🌟 Today's Challenge 🌟"}
          </p>{" "}
          <h1>{"Spread Kindness"}</h1>{" "}
          <p>{"Small acts create big ripples of positivity"}</p>{" "}
          <div className={"challenge-box"}>
            {" "}
            <div className={"challenge-text"} id={"todayChallenge"}>
              {"Compliment someone genuinely"}
            </div>{" "}
            <button
              className={"complete-btn"}
              onClick={() => {
                actions.current?.completeChallenge();
              }}
            >
              {"✓ Mark as Complete"}
            </button>{" "}
          </div>{" "}
          <div className={"stats-bar"}>
            {" "}
            <div className={"stat-item"}>
              {" "}
              <div className={"stat-number"} id={"streakCount"}>
                {"0"}
              </div>{" "}
              <div className={"stat-label"}>{"Day Streak 🔥"}</div>{" "}
            </div>{" "}
            <div className={"stat-item"}>
              {" "}
              <div className={"stat-number"} id={"totalCount"}>
                {"0"}
              </div>{" "}
              <div className={"stat-label"}>{"Kind Acts"}</div>{" "}
            </div>{" "}
            <div className={"stat-item"}>
              {" "}
              <div className={"stat-number"} id={"weekCount"}>
                {"0"}
              </div>{" "}
              <div className={"stat-label"}>{"This Week"}</div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <div className={"content-area"}>
        {" "}
        <div className={"leaf-left-section"}></div>{" "}
        <div className={"leaf-right-section"}></div>{" "}
        <div className={"leaf-left-bottom"}></div>{" "}
        <div className={"leaf-right-bottom"}></div>{" "}
        <div className={"sec-title"}>
          <i className={"fas fa-history"}></i>
          {" Your Kindness Journey"}
        </div>{" "}
        <div className={"kindness-grid"} id={"historyList"}></div>{" "}
        <div className={"sec-title"}>
          <i className={"fas fa-lightbulb"}></i>
          {" Challenge Ideas"}
        </div>{" "}
        <div className={"kindness-grid"}>
          {" "}
          <div
            className={"kindness-item"}
            onClick={() => {
              actions.current?.setChallenge("Compliment someone genuinely");
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-comment-dots"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Give a Compliment"}</h4>{" "}
              <p>{"Make someone's day with genuine praise"}</p>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"kindness-item"}
            onClick={() => {
              actions.current?.setChallenge("Help a friend with their work");
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-hands-helping"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Offer Help"}</h4>{" "}
              <p>{"Assist someone who needs support"}</p>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"kindness-item"}
            onClick={() => {
              actions.current?.setChallenge("Send a thank you message");
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-envelope-open-text"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Express Gratitude"}</h4>{" "}
              <p>{"Thank someone who helped you"}</p>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"kindness-item"}
            onClick={() => {
              actions.current?.setChallenge("Share your snacks or lunch");
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-cookie-bite"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Share Food"}</h4>{" "}
              <p>{"Sharing a meal brings people together"}</p>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"kindness-item"}
            onClick={() => {
              actions.current?.setChallenge("Listen without interrupting");
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-ear-listen"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Active Listening"}</h4>{" "}
              <p>{"Give someone your full attention"}</p>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"kindness-item"}
            onClick={() => {
              actions.current?.setChallenge("Clean up someone else's mess");
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-broom"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Clean Up"}</h4> <p>{"Make shared spaces better"}</p>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"kindness-item"}
            onClick={() => {
              actions.current?.setChallenge("Smile at 5 strangers");
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-smile"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Share Smiles"}</h4> <p>{"A smile is contagious"}</p>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"kindness-item"}
            onClick={() => {
              actions.current?.setChallenge("Donate something you don't need");
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-gift"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Donate"}</h4>{" "}
              <p>{"Give away items to those in need"}</p>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <div className={"bottom-nav"}>
        {" "}
        <a
          href={"/journey"}
          style={{ textDecoration: "none", color: "#555", textAlign: "center" }}
        >
          <i
            className={"fas fa-home"}
            style={{ display: "block", fontSize: "1.4rem" }}
          ></i>
          {"Home"}
        </a>{" "}
        <div
          style={{
            background: "#ef4444",
            width: "55px",
            height: "55px",
            borderRadius: "50%",
            marginTop: "-35px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontWeight: "800",
          }}
        >
          {"\n            SOS"}
        </div>{" "}
        <a
          href={"/positivity"}
          style={{ textDecoration: "none", color: "#555", textAlign: "center" }}
        >
          <i
            className={"fas fa-smile"}
            style={{ display: "block", fontSize: "1.4rem" }}
          ></i>
          {"Back"}
        </a>{" "}
      </div>{" "}
    </>
  );
}
