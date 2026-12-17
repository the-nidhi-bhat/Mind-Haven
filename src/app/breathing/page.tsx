"use client";
import { Controllers } from "../Controllers";
const scripts = ["/controllers/breathing.js"];
export default function Page() {
  return (
    <>
      <title>{"Breathing Exercise | Mindful Haven"}</title>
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
      <link rel={"stylesheet"} href={"/breathing.css"} />{" "}
      <nav>
        {" "}
        <div className={"logo"}>
          <i className={"fas fa-brain"}></i>
          {" Mindful Haven"}
        </div>{" "}
        <ul className={"nav-center"}>
          {" "}
          <li>
            <a href={"/healing-journey"}>{"Journey"}</a>
          </li>{" "}
          <li>
            <a href={"/mood-tracker"}>{"Mood"}</a>
          </li>{" "}
          <li>
            <a href={"/journal"}>{"Journal"}</a>
          </li>{" "}
          <li>
            <a href={"/crisis"}>{"Crisis"}</a>
          </li>{" "}
        </ul>{" "}
        <div className={"nav-right"}>
          {" "}
          <a href={"/counselors"}>
            <i className={"fas fa-user-md"}></i>
            {" Support"}
          </a>{" "}
        </div>{" "}
      </nav>{" "}
      <main className={"main"}>
        {" "}
        <div className={"breathing-container"}>
          {" "}
          <h1 className={"breathing-title"}>{"Box Breathing Exercise"}</h1>{" "}
          <p className={"breathing-sub"}>
            {"Calm your nervous system with a simple 4-4-4-4 pattern"}
          </p>{" "}
          <div className={"breathing-circle"} id={"breathingCircle"}>
            {" "}
            <div className={"breathing-text"} id={"breathingText"}>
              {"4"}
            </div>{" "}
          </div>{" "}
          <div className={"breathing-instruction"} id={"instruction"}>
            {'Click "Start" to begin'}
          </div>{" "}
          <div>
            {" "}
            <button className={"btn-control"} id={"startBtn"}>
              {"Start Exercise"}
            </button>{" "}
            <button
              className={"btn-control btn-secondary"}
              id={"stopBtn"}
              style={{ display: "none" }}
            >
              {"Stop"}
            </button>{" "}
          </div>{" "}
        </div>{" "}
      </main>{" "}
      <Controllers scripts={scripts} />
    </>
  );
}
