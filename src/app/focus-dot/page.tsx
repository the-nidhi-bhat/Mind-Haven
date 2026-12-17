"use client";
import { useActions } from "../useActions";
import { mount } from "../../features/focus-dot";
export default function Page() {
  const actions = useActions(mount, false);
  return (
    <>
      <title>{"Focus Dots | Mindful Haven"}</title>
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
      <link rel={"stylesheet"} href={"/focus-dot.css"} />{" "}
      <div className={"header-bar"}>
        {" "}
        <a href={"/games"} className={"back-link"}>
          <i className={"fas fa-arrow-left"}></i>
          {" Back to Games"}
        </a>{" "}
      </div>{" "}
      <div className={"hud"}>
        {" "}
        <div className={"hud-item"}>
          {" "}
          <div className={"hud-value"} id={"score"}>
            {"0"}
          </div>{" "}
          <div className={"hud-label"}>{"Score"}</div>{" "}
        </div>{" "}
        <div
          className={"hud-item"}
          style={{
            width: "1px",
            background: "var(--glass-border)",
            margin: "0 10px",
          }}
        ></div>{" "}
        <div className={"hud-item"}>
          {" "}
          <div className={"hud-value"} id={"timer"}>
            {"0:00"}
          </div>{" "}
          <div className={"hud-label"}>{"Time"}</div>{" "}
        </div>{" "}
      </div>{" "}
      <div className={"game-area"} id={"gameArea"}>
        {" "}
      </div>{" "}
      <div className={"controls"}>
        {" "}
        <button
          className={"btn active"}
          id={"btn-slow"}
          onClick={() => {
            actions.current?.setSpeed("slow");
          }}
        >
          {"Zen"}
        </button>{" "}
        <button
          className={"btn"}
          id={"btn-medium"}
          onClick={() => {
            actions.current?.setSpeed("medium");
          }}
        >
          {"Focus"}
        </button>{" "}
        <button
          className={"btn"}
          id={"btn-fast"}
          onClick={() => {
            actions.current?.setSpeed("fast");
          }}
        >
          {"Flow"}
        </button>{" "}
        <div
          style={{
            width: "1px",
            background: "var(--glass-border)",
            margin: "0 5px",
          }}
        ></div>{" "}
        <button
          className={"btn"}
          onClick={() => {
            actions.current?.resetGame();
          }}
        >
          <i className={"fas fa-redo"}></i>
        </button>{" "}
      </div>{" "}
    </>
  );
}
