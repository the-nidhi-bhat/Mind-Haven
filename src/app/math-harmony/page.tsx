"use client";
import Link from "next/link";
import { Controllers } from "../Controllers";
const scripts = [
  "/controllers/auth.js",
  "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js",
  "https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js",
  "/controllers/math-harmony-inline.js",
];
export default function Page() {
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
        <Link prefetch={false} href={"/"} className={"logo"}>
          <i className={"fas fa-brain"}></i>
          {" Mindful Haven"}
        </Link>{" "}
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
      <Controllers scripts={scripts} />
    </>
  );
}
