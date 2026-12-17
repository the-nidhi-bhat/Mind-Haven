"use client";
import { useActions } from "../useActions";
import { mount } from "../../features/tap-breathe";
export default function Page() {
  const actions = useActions(mount, false);
  return (
    <>
      <title>{"Tap & Breathe | Mindful Haven"}</title>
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
      <link rel={"stylesheet"} href={"/tap-breathe.css"} />{" "}
      <div className={"header-bar"}>
        {" "}
        <a href={"/games"} className={"back-link"}>
          <i className={"fas fa-arrow-left"}></i>
          {" Back to Games"}
        </a>{" "}
      </div>{" "}
      <div className={"game-container"}>
        {" "}
        <div className={"stats"}>
          {" "}
          <div className={"stat-item"}>
            {" "}
            <div className={"stat-value"} id={"cycles"}>
              {"0"}
            </div>{" "}
            <div className={"stat-label"}>{"Cycles"}</div>{" "}
          </div>{" "}
          <div className={"stat-item"}>
            {" "}
            <div className={"stat-value"} id={"duration"}>
              {"0:00"}
            </div>{" "}
            <div className={"stat-label"}>{"Time"}</div>{" "}
          </div>{" "}
        </div>{" "}
        <div className={"breath-wrapper"}>
          {" "}
          <div
            className={"breath-ring"}
            style={{ transform: "scale(1.2)", opacity: "0.3" }}
          ></div>{" "}
          <div
            className={"breath-ring"}
            style={{ transform: "scale(1.4)", opacity: "0.1" }}
          ></div>{" "}
          <div className={"breath-circle"} id={"breathCircle"}>
            {" "}
            <div className={"breath-text"} id={"breathText"}>
              {"Tap to"}
              <br />
              {"Start"}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className={"instruction"} id={"instruction"}>
          {
            "\n            Find a comfortable position and tap to begin\n        "
          }
        </div>{" "}
        <div className={"controls"}>
          {" "}
          <button
            className={"control-btn active"}
            onClick={() => {
              actions.current?.setPattern("4-4-4-4");
            }}
            id={"btn-4-4-4-4"}
          >
            {"\n                Box (4-4-4-4)\n            "}
          </button>{" "}
          <button
            className={"control-btn"}
            onClick={() => {
              actions.current?.setPattern("4-7-8");
            }}
            id={"btn-4-7-8"}
          >
            {"\n                Relax (4-7-8)\n            "}
          </button>{" "}
          <button
            className={"control-btn"}
            onClick={() => {
              actions.current?.setPattern("5-5");
            }}
            id={"btn-5-5"}
          >
            {"\n                Balance (5-5)\n            "}
          </button>{" "}
        </div>{" "}
      </div>{" "}
    </>
  );
}
