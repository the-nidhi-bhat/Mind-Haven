"use client";
import { useActions } from "../useActions";
import { mount } from "../../features/pomodoro";
export default function Page() {
  const actions = useActions(mount, false);
  return (
    <>
      <title>{"Focus Timer - Pomodoro"}</title>
      <link
        rel={"stylesheet"}
        href={
          "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        }
      />
      <link
        rel={"stylesheet"}
        href={
          "https://fonts.googleapis.com/css2?family=Outfit:wght@200;400;500;600;700;800&display=swap"
        }
      />
      <link rel={"stylesheet"} href={"/pomodoro.css"} />{" "}
      <a href={"/journey"} className={"back-btn"}>
        {" "}
        <i className={"fas fa-arrow-left"}></i> <span>{"Back"}</span>{" "}
      </a>{" "}
      <div className={"mindful-buddies"}></div>{" "}
      <div className={"affirmation-bubble"}>
        {" "}
        <p>{"✨ Focus time! You got this! ⏱️ ✨"}</p>{" "}
      </div>{" "}
      <div className={"glass-card"}>
        {" "}
        <div className={"top-icons"}>
          {" "}
          <i
            className={"fas fa-check-square icon-btn"}
            onClick={() => {
              actions.current?.openTodo();
            }}
            title={"Tasks"}
          ></i>{" "}
          <i
            className={"fas fa-chart-bar icon-btn"}
            onClick={() => {
              actions.current?.openReport();
            }}
            title={"Stats"}
          ></i>{" "}
        </div>{" "}
        <div className={"tabs"}>
          {" "}
          <button
            className={"tab-btn active"}
            onClick={() => {
              actions.current?.switchMode("pomo");
            }}
            id={"btn-pomo"}
          >
            {"Focus"}
          </button>{" "}
          <button
            className={"tab-btn"}
            onClick={() => {
              actions.current?.switchMode("short");
            }}
            id={"btn-short"}
          >
            {"Short"}
          </button>{" "}
          <button
            className={"tab-btn"}
            onClick={() => {
              actions.current?.switchMode("long");
            }}
            id={"btn-long"}
          >
            {"Long"}
          </button>{" "}
        </div>{" "}
        <div className={"timer-row"}>
          {" "}
          <div className={"timer-display"} id={"timer"}>
            {"25:00"}
          </div>{" "}
          <div id={"tree-container"}>
            <span id={"tree-icon"} className={"pixel-tree"}>
              {"🌱"}
            </span>
          </div>{" "}
        </div>{" "}
        <div className={"task-container"}>
          {" "}
          <input
            type={"text"}
            className={"task-input"}
            id={"mainTaskInput"}
            placeholder={"What are you working on?"}
          />{" "}
        </div>{" "}
        <div className={"japanese-controls"}>
          {" "}
          <button
            className={"jp-btn btn-kaizen"}
            onClick={() => {
              actions.current?.activateKaizen();
            }}
          >
            {" "}
            <span className={"jp-title"}>
              <i className={"fas fa-bolt"}></i>
              {" Kaizen"}
            </span>{" "}
            <span className={"jp-desc"}>
              {"Overcome laziness. Start with 1 min."}
            </span>{" "}
          </button>{" "}
          <button
            className={"jp-btn btn-shinrin"}
            onClick={() => {
              actions.current?.activateShinrin();
            }}
          >
            {" "}
            <span className={"jp-title"}>
              <i className={"fas fa-leaf"}></i>
              {" Shinrin-yoku"}
            </span>{" "}
            <span className={"jp-desc"}>
              {"Lower stress. Forest immersion."}
            </span>{" "}
          </button>{" "}
        </div>{" "}
        <button
          className={"btn-main"}
          id={"mainBtn"}
          onClick={() => {
            actions.current?.toggleTimer();
          }}
        >
          {"Start Session"}
        </button>{" "}
        <div className={"controls-grid"}>
          {" "}
          <div className={"music-wrapper"}>
            {" "}
            <i className={"fas fa-music"}></i>{" "}
            <select
              className={"dropdown-style"}
              id={"trackSelect"}
              onChange={() => {
                actions.current?.changeTrack();
              }}
            >
              {" "}
              <option value={"none"}>{"No Music"}</option>{" "}
              <option value={"lofi1"}>{"Lofi Chill"}</option>{" "}
              <option value={"lofi2"}>{"Lofi Jazz"}</option>{" "}
            </select>{" "}
            <i
              className={"fas fa-play"}
              id={"playIcon"}
              onClick={() => {
                actions.current?.toggleMusic();
              }}
              style={{ cursor: "pointer", marginLeft: "auto" }}
            ></i>{" "}
          </div>{" "}
          <div className={"nature-toggles"}>
            {" "}
            <div className={"nature-btn-group"}>
              {" "}
              <button
                className={"nature-btn"}
                onClick={(event) => {
                  actions.current?.toggleNature("rain", event.currentTarget);
                }}
              >
                <i className={"fas fa-cloud-rain"}></i>
              </button>{" "}
              <div className={"vol-slider-container"}>
                {" "}
                <input
                  type={"range"}
                  className={"vol-slider"}
                  min={"0"}
                  max={"1"}
                  step={"0.1"}
                  defaultValue={"0.5"}
                  {...{ orient: "vertical" }}
                  onInput={(event) => {
                    actions.current?.setVolume(
                      "rain",
                      event.currentTarget.value,
                    );
                  }}
                />{" "}
              </div>{" "}
            </div>{" "}
            <div className={"nature-btn-group"}>
              {" "}
              <button
                className={"nature-btn"}
                onClick={(event) => {
                  actions.current?.toggleNature("forest", event.currentTarget);
                }}
              >
                <i className={"fas fa-tree"}></i>
              </button>{" "}
              <div className={"vol-slider-container"}>
                {" "}
                <input
                  type={"range"}
                  className={"vol-slider"}
                  min={"0"}
                  max={"1"}
                  step={"0.1"}
                  defaultValue={"0.5"}
                  {...{ orient: "vertical" }}
                  onInput={(event) => {
                    actions.current?.setVolume(
                      "forest",
                      event.currentTarget.value,
                    );
                  }}
                />{" "}
              </div>{" "}
            </div>{" "}
            <div className={"nature-btn-group"}>
              {" "}
              <button
                className={"nature-btn"}
                onClick={(event) => {
                  actions.current?.toggleNature("fire", event.currentTarget);
                }}
              >
                <i className={"fas fa-fire"}></i>
              </button>{" "}
              <div className={"vol-slider-container"}>
                {" "}
                <input
                  type={"range"}
                  className={"vol-slider"}
                  min={"0"}
                  max={"1"}
                  step={"0.1"}
                  defaultValue={"0.5"}
                  {...{ orient: "vertical" }}
                  onInput={(event) => {
                    actions.current?.setVolume(
                      "fire",
                      event.currentTarget.value,
                    );
                  }}
                />{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <div className={"bg-picker"}>
        {" "}
        <div
          className={"bg-dot"}
          onClick={() => {
            actions.current?.changeBg(
              "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=2070&auto=format&fit=crop",
            );
          }}
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=100&auto=format&fit=crop')",
          }}
        >
          {" "}
        </div>{" "}
        <div
          className={"bg-dot"}
          onClick={() => {
            actions.current?.changeBg(
              "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=2070&auto=format&fit=crop",
            );
          }}
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=100&auto=format&fit=crop')",
          }}
        >
          {" "}
        </div>{" "}
        <div
          className={"bg-dot"}
          onClick={() => {
            actions.current?.changeBg(
              "https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=2070&auto=format&fit=crop",
            );
          }}
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=100&auto=format&fit=crop')",
          }}
        >
          {" "}
        </div>{" "}
        <div
          className={"bg-dot"}
          onClick={() => {
            actions.current?.changeBg(
              "https://images.unsplash.com/photo-1493314894560-5c412a56c17c?q=80&w=2070&auto=format&fit=crop",
            );
          }}
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1493314894560-5c412a56c17c?q=80&w=100&auto=format&fit=crop')",
          }}
        >
          {" "}
        </div>{" "}
      </div>{" "}
      <div className={"modal-overlay"} id={"reportModal"}>
        {" "}
        <div className={"modal-card"}>
          {" "}
          <div className={"modal-header"}>
            {" "}
            <div className={"report-tabs"}>
              {" "}
              <div
                className={"report-tab active"}
                onClick={(event) => {
                  actions.current?.switchView("summary", event.currentTarget);
                }}
              >
                {"Summary"}
              </div>{" "}
              <div
                className={"report-tab"}
                onClick={(event) => {
                  actions.current?.switchView("detail", event.currentTarget);
                }}
              >
                {"Log"}
              </div>{" "}
            </div>{" "}
            <i
              className={"fas fa-times close-modal"}
              onClick={() => {
                actions.current?.closeModals();
              }}
            ></i>{" "}
          </div>{" "}
          <div className={"modal-content"}>
            {" "}
            <div id={"view-summary"}>
              {" "}
              <div className={"summary-row"}>
                {" "}
                <div className={"summary-card"}>
                  {" "}
                  <span className={"sum-val"} id={"disp-hours"}>
                    {"0.0"}
                  </span>{" "}
                  <span className={"sum-label"}>{"Hours"}</span>{" "}
                </div>{" "}
                <div className={"summary-card"}>
                  {" "}
                  <span className={"sum-val"} id={"disp-days"}>
                    {"0"}
                  </span>{" "}
                  <span className={"sum-label"}>{"Days"}</span>{" "}
                </div>{" "}
                <div className={"summary-card"}>
                  {" "}
                  <span className={"sum-val"} id={"disp-streak"}>
                    {"0"}
                  </span>{" "}
                  <span className={"sum-label"}>{"Streak"}</span>{" "}
                </div>{" "}
              </div>{" "}
              <h4>{"Focus Activity"}</h4>{" "}
              <div className={"chart-wrapper"}>
                {" "}
                <canvas id={"activityChart"}></canvas>{" "}
              </div>{" "}
            </div>{" "}
            <div id={"view-detail"} style={{ display: "none" }}>
              {" "}
              <ul id={"logList"} style={{ listStyle: "none" }}></ul>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <div className={"modal-overlay"} id={"todoModal"}>
        {" "}
        <div className={"modal-card"} style={{ height: "600px" }}>
          {" "}
          <div className={"modal-header"}>
            {" "}
            <div className={"modal-title"}>
              {" "}
              <i
                className={"fas fa-check-circle"}
                style={{ color: "#f472b6" }}
              ></i>
              {" Tasks\n                "}
            </div>{" "}
            <i
              className={"fas fa-times close-modal"}
              onClick={() => {
                actions.current?.closeModals();
              }}
            ></i>{" "}
          </div>{" "}
          <div className={"modal-content"}>
            {" "}
            <div className={"todo-input-row"}>
              {" "}
              <input
                type={"text"}
                className={"todo-input"}
                id={"newTodoInput"}
                placeholder={"Add a new task..."}
                onKeyDown={(event) => {
                  if (event.key === "Enter") actions.current?.addTodo();
                }}
              />{" "}
              <button
                className={"todo-add-btn"}
                onClick={() => {
                  actions.current?.addTodo();
                }}
              >
                {"Add"}
              </button>{" "}
            </div>{" "}
            <ul className={"todo-list"} id={"todoListUI"}></ul>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <audio
        id={"music-lofi1"}
        loop={true}
        src={
          "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3"
        }
      ></audio>{" "}
      <audio
        id={"music-lofi2"}
        loop={true}
        src={
          "https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=lofi-chill-medium-version-159456.mp3"
        }
      ></audio>{" "}
      <audio
        id={"nature-rain"}
        loop={true}
        src={"https://actions.google.com/sounds/v1/weather/rain_heavy_loud.ogg"}
      ></audio>{" "}
      <audio
        id={"nature-forest"}
        loop={true}
        src={"https://actions.google.com/sounds/v1/ambiences/forest.ogg"}
      ></audio>{" "}
      <audio
        id={"nature-fire"}
        loop={true}
        src={"https://actions.google.com/sounds/v1/ambiences/fireplace.ogg"}
      ></audio>{" "}
      <audio
        id={"alarm-sound"}
        src={"https://actions.google.com/sounds/v1/alarms/beep_short.ogg"}
      ></audio>{" "}
    </>
  );
}
