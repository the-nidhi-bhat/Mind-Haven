"use client";
import { Controllers, invoke } from "../Controllers";
const scripts = ["/controllers/auth.js", "/controllers/memory-flip.js"];
export default function Page() {
  return (
    <>
      <title>{"Memory Flip | Mindful Haven"}</title>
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
      <link rel={"stylesheet"} href={"/memory-flip.css"} />{" "}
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
          <h1>{"Memory Flip"}</h1>{" "}
          <p>
            {
              "Exercise your short-term memory by matching pairs of calming icons."
            }
          </p>{" "}
        </div>{" "}
        <div className={"stats-bar"}>
          {" "}
          <div className={"stat-box"}>
            {" "}
            <span className={"label"}>{"Moves"}</span>{" "}
            <span className={"value"} id={"moveCount"}>
              {"0"}
            </span>{" "}
          </div>{" "}
          <div className={"stat-box"}>
            {" "}
            <span className={"label"}>{"Pairs"}</span>{" "}
            <span className={"value"}>
              <span id={"pairsFound"}>{"0"}</span>
              {" / 8"}
            </span>{" "}
          </div>{" "}
          <button
            className={"btn-restart"}
            onClick={() => {
              invoke("initGame");
            }}
          >
            {" "}
            <i className={"fas fa-redo"}></i>
            {" Restart\n            "}
          </button>{" "}
        </div>{" "}
        <div className={"memory-grid"} id={"gameGrid"}>
          {" "}
        </div>{" "}
        <div className={"message-area"} id={"messageArea"}>
          {"\n            Find all matching pairs!\n        "}
        </div>{" "}
      </div>{" "}
      <div id={"winModal"} className={"modal hidden"}>
        {" "}
        <div className={"modal-content"}>
          {" "}
          <h2>
            <i className={"fas fa-star"} style={{ color: "var(--accent)" }}></i>
            {" Wonderful!"}
          </h2>{" "}
          <p>{"You completed the memory challenge."}</p>{" "}
          <div className={"score-summary"}>
            {" "}
            <p>
              {"Moves taken: "}
              <strong id={"finalMoves"}>{"0"}</strong>
            </p>{" "}
          </div>{" "}
          <button
            className={"btn-primary"}
            onClick={() => {
              invoke("initGame");
              invoke("closeModal");
            }}
          >
            {"Play Again"}
          </button>{" "}
          <button
            className={"btn-secondary"}
            onClick={() => {
              window.location.href = "/games";
            }}
          >
            {"Exit"}
          </button>{" "}
        </div>{" "}
      </div>{" "}
      <Controllers scripts={scripts} />
    </>
  );
}
