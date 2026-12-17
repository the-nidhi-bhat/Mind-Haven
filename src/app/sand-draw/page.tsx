"use client";
import { Controllers, invoke } from "../Controllers";
const scripts = ["/controllers/auth.js", "/controllers/sand-draw.js"];
export default function Page() {
  return (
    <>
      <title>{"Sand Draw | Mindful Haven"}</title>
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
      <link rel={"stylesheet"} href={"/sand-draw.css"} />{" "}
      <div className={"header-bar"}>
        {" "}
        <a href={"/games"} className={"back-link"}>
          <i className={"fas fa-arrow-left"}></i>
          {" Back to Games"}
        </a>{" "}
        <div style={{ color: "white", fontWeight: "700" }}>
          {"Sand Draw"}
        </div>{" "}
      </div>{" "}
      <canvas id={"canvas"}></canvas>{" "}
      <div className={"controls"}>
        {" "}
        <button
          className={"control-btn"}
          onClick={() => {
            invoke("clearGrid");
          }}
        >
          {" "}
          <i className={"fas fa-eraser"}></i>
          {" Clear\n        "}
        </button>{" "}
        <button
          className={"control-btn"}
          onClick={() => {
            invoke("saveArt");
          }}
        >
          {" "}
          <i className={"fas fa-download"}></i>
          {" Save\n        "}
        </button>{" "}
      </div>{" "}
      <div className={"brush-size"}>
        {" "}
        <label>{"Brush Size"}</label>{" "}
        <input
          type={"range"}
          id={"brushSize"}
          min={"1"}
          max={"10"}
          defaultValue={"3"}
        />{" "}
      </div>{" "}
      <div className={"material-palette"}>
        {" "}
        <div
          className={"material-btn active"}
          style={{ background: "#f4a460" }}
          data-type={"sand"}
        >
          {" "}
          <div className={"material-label"}>{"Sand"}</div>{" "}
        </div>{" "}
        <div
          className={"material-btn"}
          style={{ background: "#4a90e2" }}
          data-type={"water"}
        >
          {"\n            💧\n            "}
          <div className={"material-label"}>{"Water"}</div>{" "}
        </div>{" "}
        <div
          className={"material-btn"}
          style={{ background: "#8b4513" }}
          data-type={"wall"}
        >
          {"\n            🧱\n            "}
          <div className={"material-label"}>{"Wall"}</div>{" "}
        </div>{" "}
        <div
          className={"material-btn"}
          style={{ background: "linear-gradient(45deg, #ff6b6b, #feca57)" }}
          data-type={"fire"}
        >
          {"\n            🔥\n            "}
          <div className={"material-label"}>{"Fire"}</div>{" "}
        </div>{" "}
        <div
          className={"material-btn"}
          style={{ background: "#2ecc71" }}
          data-type={"plant"}
        >
          {"\n            🌱\n            "}
          <div className={"material-label"}>{"Plant"}</div>{" "}
        </div>{" "}
        <div
          className={"material-btn"}
          style={{ background: "#95a5a6" }}
          data-type={"stone"}
        >
          {"\n            🪨\n            "}
          <div className={"material-label"}>{"Stone"}</div>{" "}
        </div>{" "}
      </div>{" "}
      <Controllers scripts={scripts} />
    </>
  );
}
