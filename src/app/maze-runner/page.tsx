"use client";
import { useActions } from "../useActions";
import { mount } from "../../features/maze-runner";
export default function Page() {
  const actions = useActions(mount, false);
  return (
    <>
      <title>{"Maze Runner | Mindful Haven"}</title>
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
      <link rel={"stylesheet"} href={"/maze-runner.css"} />{" "}
      <div className={"header-bar"}>
        {" "}
        <a href={"/games"} className={"back-link"}>
          <i className={"fas fa-arrow-left"}></i>
          {" Back to Games"}
        </a>{" "}
        <div style={{ fontWeight: "700", fontSize: "1.1rem" }}>
          {"Maze Runner"}
        </div>{" "}
      </div>{" "}
      <div className={"game-container"}>
        {" "}
        <div className={"game-info"}>
          {" "}
          <div className={"info-item"}>
            {" "}
            <i className={"fas fa-layer-group"}></i>{" "}
            <span>
              {"Level: "}
              <span id={"levelNum"}>{"1"}</span>
              {"/10"}
            </span>{" "}
          </div>{" "}
          <div className={"info-item"}>
            {" "}
            <i className={"fas fa-clock"}></i>{" "}
            <span>
              {"Time: "}
              <span id={"timer"}>{"0:00"}</span>
            </span>{" "}
          </div>{" "}
        </div>{" "}
        <canvas
          id={"canvas"}
          width={"600"}
          height={"600"}
          tabIndex={0}
        ></canvas>{" "}
        <div className={"mobile-controls"}>
          {" "}
          <button className={"d-pad-btn"} id={"btnUp"}>
            <i className={"fas fa-chevron-up"}></i>
          </button>{" "}
          <button className={"d-pad-btn"} id={"btnLeft"}>
            <i className={"fas fa-chevron-left"}></i>
          </button>{" "}
          <button className={"d-pad-btn"} id={"btnDown"}>
            <i className={"fas fa-chevron-down"}></i>
          </button>{" "}
          <button className={"d-pad-btn"} id={"btnRight"}>
            <i className={"fas fa-chevron-right"}></i>
          </button>{" "}
        </div>{" "}
        <div className={"controls-hint"}>
          {
            "\n            Use Arrow Keys to move • Reach the green goal to win!\n        "
          }
        </div>{" "}
        <div className={"level-complete"} id={"levelComplete"}>
          {" "}
          <h2>{"🎉 Level Complete!"}</h2>{" "}
          <p>{"Great job! Ready for the next challenge?"}</p>{" "}
          <button
            className={"next-btn"}
            onClick={() => {
              actions.current?.nextLevel();
            }}
          >
            {"Next Level"}
          </button>{" "}
        </div>{" "}
        <div className={"game-over"} id={"gameOver"}>
          {" "}
          <h2>{"🏆 Congratulations!"}</h2>{" "}
          <p>{"You completed all 10 levels!"}</p>{" "}
          <p>
            {"Total Time: "}
            <span id={"finalTime"}></span>
          </p>{" "}
          <button
            className={"next-btn"}
            onClick={() => {
              actions.current?.restartGame();
            }}
          >
            {"Play Again"}
          </button>{" "}
        </div>{" "}
      </div>{" "}
    </>
  );
}
