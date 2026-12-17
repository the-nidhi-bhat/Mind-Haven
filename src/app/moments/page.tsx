"use client";
import { useActions } from "../useActions";
import { mount } from "../../features/moments";
export default function Page() {
  const actions = useActions(mount, false);
  return (
    <>
      <title>{"Happy Moments | Mindful Haven"}</title>
      <link
        rel={"stylesheet"}
        href={
          "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
        }
      />
      <link
        rel={"stylesheet"}
        href={
          "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap"
        }
      />
      <link rel="stylesheet" href="/moments-inline.css" />{" "}
      <nav>
        {" "}
        <div className={"logo"}>
          <i className={"fas fa-brain"}></i>
          {" Mindful Haven"}
        </div>{" "}
        <ul className={"nav-links"}>
          {" "}
          <li>
            <a href={"/journey"}>{"Home"}</a>
          </li>{" "}
          <li>
            <a href={"/journal"}>{"Journal"}</a>
          </li>{" "}
          <li>
            <a href={"/positivity"}>{"Positivity"}</a>
          </li>{" "}
        </ul>{" "}
        <div
          className={"nav-right"}
          style={{ display: "flex", gap: "16px", alignItems: "center" }}
        >
          {" "}
          <a
            href={"support.html"}
            className={"support-pill"}
            style={{ textDecoration: "none", fontSize: "0.95rem" }}
          >
            {"Support"}
          </a>{" "}
          <div
            className={"theme-toggle"}
            id={"themeToggle"}
            style={{
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 12px",
              borderRadius: "30px",
              background: "rgba(0,0,0,0.05)",
            }}
          >
            {" "}
            <i className={"fas fa-sun"}></i>{" "}
            <span id={"themeLabel"}>{"Light"}</span>{" "}
          </div>{" "}
        </div>{" "}
      </nav>{" "}
      <div className={"hero-container"}>
        {" "}
        <div className={"leaf-left-hero"}></div>{" "}
        <div className={"leaf-right-hero"}></div>{" "}
        <div className={"hero-card"}>
          {" "}
          <p
            style={{
              textTransform: "uppercase",
              fontWeight: "800",
              fontSize: "0.8rem",
              letterSpacing: "2px",
              color: "rgba(255,255,255,0.8)",
            }}
          >
            {"\n                📸 Capture Joy 📸"}
          </p>{" "}
          <h1>{"Happy Moments"}</h1>{" "}
          <p>{"Collect and cherish the moments that make you smile"}</p>{" "}
          <div className={"input-box"}>
            {" "}
            <input
              type={"text"}
              className={"moment-input"}
              id={"momentInput"}
              placeholder={"What made you smile today?"}
            />{" "}
            <div
              className={"image-upload-area"}
              onClick={() => {
                document.getElementById("imageInput")?.click();
              }}
            >
              {" "}
              <label htmlFor={"imageInput"}>
                {" "}
                <i
                  className={"fas fa-camera"}
                  style={{
                    fontSize: "2rem",
                    display: "block",
                    marginBottom: "8px",
                  }}
                ></i>
                {
                  "\n                        Add Photo (Any Size)\n                    "
                }
              </label>{" "}
              <input type={"file"} id={"imageInput"} accept={"image/*"} />{" "}
              <img
                id={"imagePreview"}
                className={"preview-img"}
                style={{ display: "none" }}
              />{" "}
            </div>{" "}
            <div className={"emoji-picker"}>
              {" "}
              <button
                type={"button"}
                className={"emoji-btn active"}
                onClick={() => {
                  actions.current?.selectEmoji("😊");
                }}
              >
                {"😊"}
              </button>{" "}
              <button
                type={"button"}
                className={"emoji-btn"}
                onClick={() => {
                  actions.current?.selectEmoji("😍");
                }}
              >
                {"😍"}
              </button>{" "}
              <button
                type={"button"}
                className={"emoji-btn"}
                onClick={() => {
                  actions.current?.selectEmoji("😌");
                }}
              >
                {"😌"}
              </button>{" "}
              <button
                type={"button"}
                className={"emoji-btn"}
                onClick={() => {
                  actions.current?.selectEmoji("🥰");
                }}
              >
                {"🥰"}
              </button>{" "}
              <button
                type={"button"}
                className={"emoji-btn"}
                onClick={() => {
                  actions.current?.selectEmoji("✨");
                }}
              >
                {"✨"}
              </button>{" "}
            </div>{" "}
            <button
              type={"button"}
              className={"add-btn"}
              onClick={() => {
                actions.current?.addMoment();
              }}
            >
              {"📷 Capture Moment"}
            </button>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <div className={"content-area"}>
        {" "}
        <div className={"leaf-left-section"}></div>{" "}
        <div className={"leaf-right-section"}></div>{" "}
        <div className={"leaf-left-bottom"}></div>{" "}
        <div className={"leaf-right-bottom"}></div>{" "}
        <div className={"sec-title"}>
          <i className={"fas fa-images"}></i>
          {" Your Happy Gallery ("}
          <span id={"momentCount"}>{"0"}</span>
          {")"}
        </div>{" "}
        <div className={"moments-grid"} id={"momentsList"}></div>{" "}
      </div>{" "}
      <div className={"bottom-nav"}>
        {" "}
        <a
          href={"/journey"}
          style={{ textDecoration: "none", color: "#555", textAlign: "center" }}
        >
          <i
            className={"fas fa-home"}
            style={{ display: "block", fontSize: "1.4rem" }}
          ></i>
          {"Home"}
        </a>{" "}
        <div
          style={{
            background: "#ef4444",
            width: "55px",
            height: "55px",
            borderRadius: "50%",
            marginTop: "-35px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontWeight: "800",
          }}
        >
          {"\n            SOS"}
        </div>{" "}
        <a
          href={"/positivity"}
          style={{ textDecoration: "none", color: "#555", textAlign: "center" }}
        >
          <i
            className={"fas fa-smile"}
            style={{ display: "block", fontSize: "1.4rem" }}
          ></i>
          {"Back"}
        </a>{" "}
      </div>{" "}
    </>
  );
}
