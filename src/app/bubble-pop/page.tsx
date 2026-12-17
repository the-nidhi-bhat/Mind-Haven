"use client";
import Link from "next/link";
import { Controllers } from "../Controllers";
const scripts = [
  "/controllers/auth.js",
  "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js",
  "/controllers/bubble-pop.js",
];
export default function Page() {
  return (
    <>
      <title>{"Bubble Bliss | Mindful Haven"}</title>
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
      <link rel={"stylesheet"} href={"/bubble-pop.css"} />{" "}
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
      <div className={"game-area"} id={"gameArea"}>
        {" "}
        <div className={"counter"}>
          {"Popped: "}
          <span id={"score"}>{"0"}</span>
        </div>{" "}
        <div className={"instruction"}>
          {"Tap bubbles to pop away stress..."}
        </div>{" "}
      </div>{" "}
      <Controllers scripts={scripts} />
    </>
  );
}
