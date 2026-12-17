"use client";
import { Controllers, invoke } from "../Controllers";
const scripts = [
  "/controllers/auth.js",
  "/controllers/chatresponse.js",
  "/controllers/chatlogic_v2.js",
];
export default function Page() {
  return (
    <>
      <title>{"AI Wellness Chatbot"}</title>
      <link rel={"stylesheet"} href={"/chatstyles.css"} />
      <link
        rel={"stylesheet"}
        href={
          "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css"
        }
      />{" "}
      <div className={"mindful-buddies"}></div>{" "}
      <div className={"app-container"}>
        {" "}
        <header>
          {" "}
          <a href={"/journey"} className={"back-btn"} title={"Back to Journey"}>
            {" "}
            <i className={"fas fa-arrow-left"}></i>{" "}
          </a>{" "}
          <h1>{"chat bot"}</h1>{" "}
          <p>{"I'm here to listen and help you relax."}</p>{" "}
          <button
            id={"themeToggle"}
            className={"theme-toggle-header"}
            title={"Toggle Theme"}
          >
            {" "}
            <i className={"fas fa-sun"}></i>{" "}
          </button>{" "}
        </header>{" "}
        <div id={"chat-container"} className={"chat-box"}>
          {" "}
          <div className={"bot-msg"}>
            <b>{"Bot:"}</b>
            {
              " Hello! I'm your mindful companion. How are you feeling right now?"
            }
          </div>{" "}
        </div>{" "}
        <div className={"input-area"}>
          {" "}
          <button
            id={"mic-btn"}
            className={"icon-btn"}
            onClick={() => {
              invoke("startListening");
            }}
            title={"Speak to Bot"}
          >
            {"\n                🎤\n            "}
          </button>{" "}
          <input
            type={"text"}
            id={"user-input"}
            placeholder={"Type your feelings here..."}
            onKeyDown={(event) => {
              if (event.key === "Enter") invoke("handleSendMessage");
            }}
          />{" "}
          <button
            id={"send-btn"}
            className={"icon-btn"}
            onClick={() => {
              invoke("handleSendMessage");
            }}
          >
            {"\n                🚀\n            "}
          </button>{" "}
        </div>{" "}
        <div id={"life-popup"} className={"popup-overlay hidden"}>
          {" "}
          <div className={"popup-content"}>
            {" "}
            <div className={"popup-header"}>
              {" "}
              <h2>{"🏛️ Life Architect"}</h2>{" "}
              <button
                className={"close-btn"}
                onClick={() => {
                  invoke("closePopup");
                }}
              >
                {"×"}
              </button>{" "}
            </div>{" "}
            <div className={"popup-body"}>
              {" "}
              <div className={"popup-section"}>
                {" "}
                <h3>{"📅 Day Planner"}</h3>{" "}
                <ul id={"popup-planner-list"}></ul>{" "}
              </div>{" "}
              <div className={"popup-section"}>
                {" "}
                <h3>{"🌟 Bucket List & Tasks"}</h3>{" "}
                <ul id={"popup-tasks-list"}></ul>{" "}
              </div>{" "}
              <div className={"popup-section"}>
                {" "}
                <h3>{"🔄 Habits"}</h3> <ul id={"popup-habits-list"}></ul>{" "}
              </div>{" "}
              <div className={"popup-section"}>
                {" "}
                <h3>{"💡 Idea Vault"}</h3>{" "}
                <ul id={"popup-ideas-list"}></ul>{" "}
              </div>{" "}
              <div className={"popup-section"}>
                {" "}
                <h3>{"📜 History Log"}</h3>{" "}
                <ul id={"popup-history-list"}></ul>{" "}
              </div>{" "}
              <div className={"popup-section"}>
                {" "}
                <h3>{"🎤 Voice Vault (Notes)"}</h3>{" "}
                <ul id={"popup-voice-list"}></ul>{" "}
              </div>{" "}
              <div className={"popup-section"}>
                {" "}
                <h3>{"🏋️ Offline Section"}</h3>{" "}
                <ul id={"popup-offline-list"}></ul>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <Controllers scripts={scripts} />
    </>
  );
}
