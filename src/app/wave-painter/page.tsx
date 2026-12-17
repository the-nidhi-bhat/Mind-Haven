"use client";
import { Controllers, invoke } from "../Controllers";
const scripts = ["/controllers/wave-painter.js"];
export default function Page() {
  return (
    <>
      <title>{"Wave Painter | Mindful Haven"}</title>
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
      <link rel={"stylesheet"} href={"/wave-painter.css"} />{" "}
      <div className={"header-bar"}>
        {" "}
        <a href={"/games"} className={"back-link"}>
          <i className={"fas fa-arrow-left"}></i>
          {" Back to Games"}
        </a>{" "}
        <div style={{ fontWeight: "700", fontSize: "1.1rem" }}>
          {"Wave Painter"}
        </div>{" "}
      </div>{" "}
      <div className={"info-panel"}>
        {" "}
        <div className={"info-text"}>
          {"🌊 Paint flowing waves with your cursor"}
        </div>{" "}
      </div>{" "}
      <div className={"game-container"}>
        {" "}
        <div className={"canvas-wrapper"}>
          {" "}
          <canvas id={"waveCanvas"}></canvas>{" "}
        </div>{" "}
      </div>{" "}
      <div className={"controls"}>
        {" "}
        <div className={"control-group"}>
          {" "}
          <div
            className={"color-picker active"}
            style={{ background: "linear-gradient(135deg, #6366f1, #8b5cf6)" }}
            onClick={() => {
              invoke("setColor", "purple");
            }}
            data-color={"purple"}
          ></div>{" "}
          <div
            className={"color-picker"}
            style={{ background: "linear-gradient(135deg, #3b82f6, #06b6d4)" }}
            onClick={() => {
              invoke("setColor", "blue");
            }}
            data-color={"blue"}
          ></div>{" "}
          <div
            className={"color-picker"}
            style={{ background: "linear-gradient(135deg, #10b981, #34d399)" }}
            onClick={() => {
              invoke("setColor", "green");
            }}
            data-color={"green"}
          ></div>{" "}
          <div
            className={"color-picker"}
            style={{ background: "linear-gradient(135deg, #f59e0b, #fbbf24)" }}
            onClick={() => {
              invoke("setColor", "yellow");
            }}
            data-color={"yellow"}
          ></div>{" "}
          <div
            className={"color-picker"}
            style={{ background: "linear-gradient(135deg, #ec4899, #f472b6)" }}
            onClick={() => {
              invoke("setColor", "pink");
            }}
            data-color={"pink"}
          ></div>{" "}
          <div
            className={"color-picker"}
            style={{ background: "linear-gradient(135deg, #c9dcc4, #d4c5e8)" }}
            onClick={() => {
              invoke("setColor", "sage");
            }}
            data-color={"sage"}
          ></div>{" "}
        </div>{" "}
        <div className={"divider"}></div>{" "}
        <div className={"control-group"}>
          {" "}
          <button
            className={"btn active"}
            onClick={() => {
              invoke("setMode", "calm");
            }}
            id={"btn-calm"}
          >
            {" "}
            <i className={"fas fa-water"}></i>
            {" Calm\n            "}
          </button>{" "}
          <button
            className={"btn"}
            onClick={() => {
              invoke("setMode", "flow");
            }}
            id={"btn-flow"}
          >
            {" "}
            <i className={"fas fa-wind"}></i>
            {" Flow\n            "}
          </button>{" "}
          <button
            className={"btn"}
            onClick={() => {
              invoke("setMode", "energy");
            }}
            id={"btn-energy"}
          >
            {" "}
            <i className={"fas fa-bolt"}></i>
            {" Energy\n            "}
          </button>{" "}
        </div>{" "}
        <div className={"divider"}></div>{" "}
        <button
          className={"btn"}
          onClick={() => {
            invoke("clearCanvas");
          }}
        >
          {" "}
          <i className={"fas fa-redo"}></i>
          {" Clear\n        "}
        </button>{" "}
      </div>{" "}
      <Controllers scripts={scripts} />
    </>
  );
}
