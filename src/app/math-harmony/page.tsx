"use client";
import { HomeLink } from "../HomeLink";
import { useActions } from "../useActions";
import { mount } from "../../features/math-harmony";
export default function Page() {
  useActions(mount, true);
  return (
    <>
      <title>{"Math Harmony | Mindful Haven"}</title>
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
      <link rel="stylesheet" href="/math-harmony-inline.css" />{" "}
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
        <div className={"math-card"} id={"card"}>
          {" "}
          <div className={"score-pill"}>
            {"Score: "}
            <span id={"score"}>{"0"}</span>
          </div>{" "}
          <div className={"problem"} id={"problem"}>
            {"2 + 2 = ?"}
          </div>{" "}
          <div className={"options-grid"} id={"options"}>
            {" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </>
  );
}
