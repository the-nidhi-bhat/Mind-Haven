"use client";
import { Controllers, invoke } from "../Controllers";
const scripts = ["/controllers/auth.js", "/controllers/word-unwind.js"];
export default function Page() {
  return (
    <>
      <title>{"Word Unwind | Mindful Haven"}</title>
      <link
        rel={"stylesheet"}
        href={
          "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
        }
      />
      <link
        rel={"stylesheet"}
        href={
          "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&family=Playfair+Display:wght@700&display=swap"
        }
      />
      <link rel={"stylesheet"} href={"/word-unwind.css"} />{" "}
      <nav>
        {" "}
        <a href={"/journey"} className={"logo"}>
          {" "}
          <i className={"fas fa-brain"}></i>
          {" Mindful Haven\n        "}
        </a>{" "}
        <div className={"nav-right"}>
          {" "}
          <a href={"/games"} className={"btn-back"}>
            {"Back to Games"}
          </a>{" "}
        </div>{" "}
      </nav>{" "}
      <div className={"game-container"}>
        {" "}
        <div className={"header-section"}>
          {" "}
          <h1>{"Word Unwind"}</h1>{" "}
          <p>{"Relax your mind by unscrambling positive words."}</p>{" "}
        </div>{" "}
        <div className={"score-board"}>
          {" "}
          <div className={"score-item"}>
            {" "}
            <span className={"label"}>{"Score"}</span>{" "}
            <span className={"value"} id={"score"}>
              {"0"}
            </span>{" "}
          </div>{" "}
          <div className={"score-item"}>
            {" "}
            <button
              className={"hint-btn"}
              onClick={() => {
                invoke("showHint");
              }}
            >
              {" "}
              <i className={"fas fa-lightbulb"}></i>
              {" Hint\n                "}
            </button>{" "}
          </div>{" "}
        </div>{" "}
        <div className={"word-card"}>
          {" "}
          <div className={"scrambled-text"} id={"scrambleWord"}>
            {"LOADING"}
          </div>{" "}
          <p className={"hint-text"} id={"hintText"}></p>{" "}
          <div className={"input-area"}>
            {" "}
            <input
              type={"text"}
              id={"userGuess"}
              placeholder={"Type answer here..."}
              autoComplete={"off"}
            />{" "}
            <button
              className={"check-btn"}
              onClick={() => {
                invoke("checkWord");
              }}
            >
              {"Check"}
            </button>{" "}
          </div>{" "}
          <div className={"message"} id={"message"}></div>{" "}
        </div>{" "}
        <button
          className={"skip-btn"}
          onClick={() => {
            invoke("nextWord");
          }}
        >
          {"Skip Word "}
          <i className={"fas fa-forward"}></i>
        </button>{" "}
      </div>{" "}
      <Controllers scripts={scripts} />
    </>
  );
}
