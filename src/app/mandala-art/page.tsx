"use client";
import { useActions } from "../useActions";
import { mount } from "../../features/mandala-art";
export default function Page() {
  const actions = useActions(mount, false);
  return (
    <>
      <title>{"Mandala Art | Mindful Haven"}</title>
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
      <link rel={"stylesheet"} href={"/mandala-art.css"} />{" "}
      <div className={"header-bar"}>
        <a href={"/games"} className={"back-link"}>
          <i className={"fas fa-arrow-left"}></i>
          {"Back to Games"}
        </a>{" "}
        <div style={{ color: "white", fontWeight: "700", opacity: "0.9" }}>
          {"Mandala Art Creator"}
        </div>{" "}
      </div>
      <canvas id={"canvas"}></canvas>{" "}
      <div className={"info-overlay"} id={"infoText"}>
        {"Draw to create symmetrical flowing art "}
      </div>{" "}
      <div className={"controls"}>
        <button
          className={"control-btn"}
          onClick={() => {
            actions.current?.clearCanvas();
          }}
        >
          <i className={"fas fa-eraser"}></i>
          {"Clear\n        "}
        </button>
        <button
          className={"control-btn"}
          onClick={() => {
            actions.current?.saveArt();
          }}
        >
          <i className={"fas fa-download"}></i>
          {"Save "}
        </button>
      </div>{" "}
      <div className={"symmetry-controls"}>
        <button
          className={"symmetry-btn"}
          onClick={(event) => {
            actions.current?.setSymmetry(2, event.currentTarget);
          }}
        >
          {"2"}
        </button>
        <button
          className={"symmetry-btn"}
          onClick={(event) => {
            actions.current?.setSymmetry(4, event.currentTarget);
          }}
        >
          {"4"}
        </button>
        <button
          className={"symmetry-btn active"}
          onClick={(event) => {
            actions.current?.setSymmetry(6, event.currentTarget);
          }}
        >
          {"6"}
        </button>
        <button
          className={"symmetry-btn"}
          onClick={(event) => {
            actions.current?.setSymmetry(8, event.currentTarget);
          }}
        >
          {"8"}
        </button>
        <button
          className={"symmetry-btn"}
          onClick={(event) => {
            actions.current?.setSymmetry(12, event.currentTarget);
          }}
        >
          {"12"}
        </button>
      </div>{" "}
      <div className={"color-palette"}>
        {" "}
        <div
          className={"color-option active"}
          style={{
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          }}
          data-hue={"250"}
        ></div>{" "}
        <div
          className={"color-option"}
          style={{
            background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
          }}
          data-hue={"330"}
        >
          {" "}
        </div>{" "}
        <div
          className={"color-option"}
          style={{
            background: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
          }}
          data-hue={"190"}
        >
          {" "}
        </div>{" "}
        <div
          className={"color-option"}
          style={{
            background: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
          }}
          data-hue={"160"}
        >
          {" "}
        </div>{" "}
        <div
          className={"color-option"}
          style={{
            background: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
          }}
          data-hue={"30"}
        >
          {" "}
        </div>{" "}
        <div
          className={"color-option"}
          style={{
            background: "linear-gradient(135deg, #ffffff 0%, #e0e0e0 100%)",
          }}
          data-hue={"0"}
        >
          {" "}
        </div>{" "}
      </div>{" "}
      <div className={"mindful-buddies"}></div>{" "}
      <div className={"affirmation-bubble"}>
        {" "}
        <p>{"✨ Express your inner colors 🎨 ✨"}</p>{" "}
      </div>{" "}
    </>
  );
}
