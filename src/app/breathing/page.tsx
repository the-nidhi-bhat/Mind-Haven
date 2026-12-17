"use client";
import { useState, useEffect } from "react";
const phases = ["Inhale", "Hold", "Exhale", "Hold"];
export default function Page() {
  const [step, setStep] = useState<number | null>(null);
  const active = step !== null && step >= 0;
  const count = active ? 4 - (step % 5) : 4;
  const phase = active ? Math.floor(step / 5) : 0;
  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(
      () => setStep((n) => (n === null || n < 0 ? n : (n + 1) % 20)),
      count === 0 ? 500 : 1000,
    );
    return () => clearTimeout(timer);
  }, [step, active, count]);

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
          <div
            className={
              "breathing-circle" +
              (active ? (phase < 2 ? " inhale" : " exhale") : "")
            }
            id={"breathingCircle"}
          >
            {" "}
            <div className={"breathing-text"} id={"breathingText"}>
              {step === -1 ? "" : count}
            </div>{" "}
          </div>{" "}
          <div className={"breathing-instruction"} id={"instruction"}>
            {active
              ? phases[phase]
              : step === -1
                ? "Click 'Start' to begin again"
                : 'Click "Start" to begin'}
          </div>{" "}
          <div>
            {" "}
            <button
              className={"btn-control"}
              id="startBtn"
              onClick={() => setStep(0)}
              style={{ display: active ? "none" : undefined }}
            >
              {"Start Exercise"}
            </button>{" "}
            <button
              className={"btn-control btn-secondary"}
              id="stopBtn"
              onClick={() => setStep(-1)}
              style={{ display: active ? "inline-block" : "none" }}
            >
              {"Stop"}
            </button>{" "}
          </div>{" "}
        </div>{" "}
      </main>{" "}
    </>
  );
}
