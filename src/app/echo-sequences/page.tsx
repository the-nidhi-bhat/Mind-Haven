"use client";
import { HomeLink } from "../HomeLink";
import { useActions } from "../useActions";
import { mount } from "../../features/echo-sequences";
export default function Page() {
  const actions = useActions(mount, false);
  return (
    <>
      <title>{"Echo Sequences | Mindful Haven"}</title>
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
      <link rel="stylesheet" href="/echo-sequences-inline.css" />{" "}
      <nav>
        {" "}
        <HomeLink className={"logo"}>
          <i className={"fas fa-brain"}></i>
          {" Mindful Haven"}
        </HomeLink>{" "}
        <a href={"/games"} className={"btn-exit"}>
          {"Back"}
        </a>{" "}
      </nav>{" "}
      <div className={"game-container"}>
        {" "}
        <div className={"ripple-bg"} id={"bgRipple"}></div>{" "}
        <div className={"hud"}>
          {" "}
          <div className={"hud-val"} id={"level"}>
            {"1"}
          </div>{" "}
          <div className={"hud-lbl"}>{"Resonance"}</div>{" "}
        </div>{" "}
        <div className={"tones-circle"}>
          {" "}
          <div className={"bowl t1"} id={"btn-0"}></div>{" "}
          <div className={"bowl t2"} id={"btn-1"}></div>{" "}
          <div className={"bowl t3"} id={"btn-2"}></div>{" "}
          <div className={"bowl t4"} id={"btn-3"}></div>{" "}
          <div className={"bowl t5"} id={"btn-4"}></div>{" "}
          <div className={"center-status"} id={"status"}>
            {"Listen"}
          </div>{" "}
        </div>{" "}
        <button
          className={"btn-start"}
          id={"startBtn"}
          onClick={() => {
            actions.current?.startGame();
          }}
        >
          {"Begin Echo"}
        </button>{" "}
      </div>{" "}
    </>
  );
}
