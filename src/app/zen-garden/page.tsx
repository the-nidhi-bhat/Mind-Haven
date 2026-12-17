"use client";
import { useActions } from "../useActions";
import { mount } from "../../features/zen-garden";
export default function Page() {
  const actions = useActions(mount, false);
  return (
    <>
      <title>{"Zen Garden | Mindful Haven"}</title>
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
      <link rel={"stylesheet"} href={"/zen-garden.css"} />{" "}
      <div className={"header-bar"}>
        {" "}
        <a href={"/games"} className={"back-link"}>
          <i className={"fas fa-arrow-left"}></i>
          {" Back to Games"}
        </a>{" "}
        <div
          style={{ fontWeight: "700", fontSize: "1.1rem", color: "#e8d5b7" }}
        >
          {"Zen Garden Designer"}
        </div>{" "}
      </div>{" "}
      <div className={"game-container"}>
        {" "}
        <div className={"sidebar"}>
          {" "}
          <div className={"element-category"}>
            {" "}
            <div className={"category-title"}>{"Rocks"}</div>{" "}
            <div className={"element-grid"}>
              {" "}
              <div
                className={"element-item"}
                draggable={"true"}
                data-type={"rock"}
                data-emoji={"🪨"}
              >
                {"🪨"}
              </div>{" "}
              <div
                className={"element-item"}
                draggable={"true"}
                data-type={"rock"}
                data-emoji={"🗿"}
              >
                {"🗿"}
              </div>{" "}
              <div
                className={"element-item"}
                draggable={"true"}
                data-type={"rock"}
                data-emoji={"⛰️"}
              >
                {"⛰️"}
              </div>{" "}
              <div
                className={"element-item"}
                draggable={"true"}
                data-type={"rock"}
                data-emoji={"🏔️"}
              >
                {"🏔️"}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <div className={"element-category"}>
            {" "}
            <div className={"category-title"}>{"Plants"}</div>{" "}
            <div className={"element-grid"}>
              {" "}
              <div
                className={"element-item"}
                draggable={"true"}
                data-type={"plant"}
                data-emoji={"🌿"}
              >
                {"🌿"}
              </div>{" "}
              <div
                className={"element-item"}
                draggable={"true"}
                data-type={"plant"}
                data-emoji={"🎋"}
              >
                {"🎋"}
              </div>{" "}
              <div
                className={"element-item"}
                draggable={"true"}
                data-type={"plant"}
                data-emoji={"🌸"}
              >
                {"🌸"}
              </div>{" "}
              <div
                className={"element-item"}
                draggable={"true"}
                data-type={"plant"}
                data-emoji={"🍃"}
              >
                {"🍃"}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <div className={"element-category"}>
            {" "}
            <div className={"category-title"}>{"Decor"}</div>{" "}
            <div className={"element-grid"}>
              {" "}
              <div
                className={"element-item"}
                draggable={"true"}
                data-type={"decor"}
                data-emoji={"🏮"}
              >
                {"🏮"}
              </div>{" "}
              <div
                className={"element-item"}
                draggable={"true"}
                data-type={"decor"}
                data-emoji={"⛩️"}
              >
                {"⛩️"}
              </div>{" "}
              <div
                className={"element-item"}
                draggable={"true"}
                data-type={"decor"}
                data-emoji={"🕯️"}
              >
                {"🕯️"}
              </div>{" "}
              <div
                className={"element-item"}
                draggable={"true"}
                data-type={"decor"}
                data-emoji={"🪷"}
              >
                {"🪷"}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className={"garden-wrapper"} id={"gardenWrapper"}>
          {" "}
          <canvas id={"canvas"} width={"900"} height={"650"}></canvas>{" "}
          <div className={"tools"}>
            {" "}
            <button
              className={"tool-btn active"}
              onClick={() => {
                actions.current?.setTool("rake");
              }}
              id={"btn-rake"}
              title={"Rake"}
            >
              {" "}
              <i className={"fas fa-grip-lines"}></i>{" "}
            </button>{" "}
            <button
              className={"tool-btn"}
              onClick={() => {
                actions.current?.setTool("circles");
              }}
              id={"btn-circles"}
              title={"Circles"}
            >
              {"\n                    ⭕\n                "}
            </button>{" "}
            <button
              className={"tool-btn"}
              onClick={() => {
                actions.current?.setTool("erase");
              }}
              id={"btn-erase"}
              title={"Erase"}
            >
              {" "}
              <i className={"fas fa-eraser"}></i>{" "}
            </button>{" "}
          </div>{" "}
          <div className={"controls"}>
            {" "}
            <button
              className={"control-btn"}
              onClick={() => {
                actions.current?.clearGarden();
              }}
            >
              {" "}
              <i className={"fas fa-broom"}></i>
              {" Clear\n                "}
            </button>{" "}
            <button
              className={"control-btn"}
              onClick={() => {
                actions.current?.saveGarden();
              }}
            >
              {" "}
              <i className={"fas fa-download"}></i>
              {" Save\n                "}
            </button>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
    </>
  );
}
