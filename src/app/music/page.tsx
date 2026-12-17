"use client";
import { useActions } from "../useActions";
import { mount } from "../../features/music";
export default function Page() {
  const actions = useActions(mount, true);
  return (
    <>
      <title>{"Soothing Sounds | Mindful Haven"}</title>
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
      <link rel={"stylesheet"} href={"/music.css"} />{" "}
      <nav>
        {" "}
        <div className={"logo"}>
          <i className={"fas fa-spa"}></i>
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
            <a href={"/meditation"}>{"Meditation"}</a>
          </li>{" "}
          <li>
            <a href={"/counselors"} className={"support-pill"}>
              {"Support"}
            </a>
          </li>{" "}
        </ul>{" "}
        <div className={"nav-right"}>
          {" "}
          <button
            className={"theme-toggle"}
            id={"themeToggle"}
            aria-label={"Toggle dark mode"}
          >
            {" "}
            <i className={"fas fa-moon"}></i>{" "}
            <span id={"themeLabel"}>{"Dark"}</span>{" "}
          </button>{" "}
        </div>{" "}
      </nav>{" "}
      <div className={"hero-container"}>
        {" "}
        <div className={"leaf-left-hero"}></div>{" "}
        <div className={"leaf-right-hero"}></div>{" "}
        <div className={"mindful-buddies"}></div>{" "}
        <div className={"affirmation-bubble"}>
          {" "}
          <p>{"✨ Let the melody heal you 🎵 ✨"}</p>{" "}
        </div>{" "}
        <div className={"player-card"}>
          {" "}
          <div className={"video-wrapper"}>
            {" "}
            <iframe
              id={"main-player"}
              width={"100%"}
              height={"100%"}
              src={"https://www.youtube.com/embed/ggfebQ-5-UE"}
              frameBorder={"0"}
              allow={
                "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              }
              allowFullScreen={true}
            ></iframe>{" "}
          </div>{" "}
          <div className={"player-info"}>
            {" "}
            <p
              style={{
                textTransform: "uppercase",
                fontWeight: "800",
                fontSize: "0.8rem",
                letterSpacing: "2px",
                color: "var(--text-dark)",
                opacity: "0.8",
              }}
            >
              {"\n                    Now Healing"}
            </p>{" "}
            <h1 id={"track-title"}>{"Yaman Drut"}</h1>{" "}
            <p id={"track-artist"}>
              {"Purbayan Chatterjee & Rakesh Chaurasia"}
            </p>{" "}
            <button
              className={"action-btn"}
              onClick={() => {
                actions.current?.addToPlaylist();
              }}
            >
              <i className={"fas fa-plus"}></i>
              {" Add to\n                    Playlist"}
            </button>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <div
        className={"content-area"}
        id={"playlist-container"}
        style={{ display: "none", marginBottom: "40px" }}
      >
        {" "}
        <div className={"sec-title"}>
          <i className={"fas fa-list-ul"}></i>
          {" Your Playlist"}
        </div>{" "}
        <div className={"music-grid"} id={"playlist-grid"}>
          {" "}
        </div>{" "}
      </div>{" "}
      <div className={"content-area"}>
        {" "}
        <div className={"leaf-left-section"}></div>{" "}
        <div className={"leaf-right-section"}></div>{" "}
        <div className={"leaf-left-bottom"}></div>{" "}
        <div className={"leaf-right-bottom"}></div>{" "}
        <div className={"sec-title"}>
          <i className={"fas fa-om"}></i>
          {" Deep Meditation"}
        </div>{" "}
        <div className={"music-grid"}>
          {" "}
          <div
            className={"music-item"}
            onClick={() => {
              actions.current?.play(
                "jqnAaUOFOyE",
                "Insomnia Relief",
                "The Singing Violin",
              );
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-play"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Insomnia Relief"}</h4> <p>{"Violin Meditation"}</p>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"music-item"}
            onClick={() => {
              actions.current?.play(
                "pFenlzgBEns",
                "Monsoon Malhar",
                "Sitar Classical",
              );
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-play"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Monsoon Malhar"}</h4> <p>{"Nature Fusion"}</p>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"music-item"}
            onClick={() => {
              actions.current?.play(
                "6o5npd-KS5s",
                "Sitar for Health",
                "Rishab Sharma",
              );
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-play"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Sitar Wellness"}</h4> <p>{"Mental Health Mix"}</p>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"music-item"}
            onClick={() => {
              actions.current?.play("jMcMLAyddzU", "Morning Raga", "Bhairavi");
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-play"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Morning Raga"}</h4> <p>{"Positive Energy"}</p>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className={"sec-title"}>
          <i className={"fas fa-leaf"}></i>
          {" Stress Relief Journey"}
        </div>{" "}
        <div className={"music-grid"}>
          {" "}
          <div
            className={"music-item"}
            onClick={() => {
              actions.current?.play(
                "1loVfme-8hc",
                "Evening Melody",
                "Subrahmanya Hegde",
              );
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-play"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Evening Melody"}</h4> <p>{"Raag Durga"}</p>
              <span
                className={"tag"}
                style={{
                  background: "var(--lvl-1)",
                  color: "var(--lvl-1-txt)",
                }}
              >
                {"Level\n                        1"}
              </span>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"music-item"}
            onClick={() => {
              actions.current?.play(
                "IaWMS9vmWRM",
                "Stress Reduction",
                "Mindful Sounds",
              );
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-play"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Stress Reduction"}</h4> <p>{"Zen Audio"}</p>
              <span
                className={"tag"}
                style={{
                  background: "var(--lvl-1)",
                  color: "var(--lvl-1-txt)",
                }}
              >
                {"Level\n                        1"}
              </span>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"music-item"}
            onClick={() => {
              actions.current?.play(
                "z0Jpoyv-T7E",
                "Peaceful Guitar",
                "Acoustic",
              );
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-play"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Peaceful Guitar"}</h4> <p>{"Soft Strings"}</p>
              <span
                className={"tag"}
                style={{
                  background: "var(--lvl-1)",
                  color: "var(--lvl-1-txt)",
                }}
              >
                {"Level\n                        1"}
              </span>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"music-item"}
            onClick={() => {
              actions.current?.play("1ZYbU82GVz4", "Deep Calm", "Manish Vyas");
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-play"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Deep Calm"}</h4> <p>{"Raga Darbari"}</p>
              <span
                className={"tag"}
                style={{
                  background: "var(--lvl-2)",
                  color: "var(--lvl-2-txt)",
                }}
              >
                {"Level\n                        2"}
              </span>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"music-item"}
            onClick={() => {
              actions.current?.play(
                "4XluDP8Ob54",
                "Anxiety Relief",
                "Healing Frequencies",
              );
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-play"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Anxiety Relief"}</h4> <p>{"Frequency Healing"}</p>
              <span
                className={"tag"}
                style={{
                  background: "var(--lvl-2)",
                  color: "var(--lvl-2-txt)",
                }}
              >
                {"Level 2"}
              </span>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"music-item"}
            onClick={() => {
              actions.current?.play(
                "nl_7H8UYGDk",
                "Intense Peace",
                "Purbayan Chatterjee",
              );
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-play"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Intense Peace"}</h4> <p>{"Raga Jaunpuri"}</p>
              <span
                className={"tag"}
                style={{
                  background: "var(--lvl-3)",
                  color: "var(--lvl-3-txt)",
                }}
              >
                {"Level\n                        3"}
              </span>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"music-item"}
            onClick={() => {
              actions.current?.play("hNn2tBohjxE", "Om Chanting", "Spiritual");
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-play"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Om Chanting"}</h4> <p>{"Divine Connection"}</p>
              <span
                className={"tag"}
                style={{
                  background: "var(--lvl-3)",
                  color: "var(--lvl-3-txt)",
                }}
              >
                {"Level 3"}
              </span>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className={"sec-title"}>
          <i className={"fas fa-moon"}></i>
          {" Sleep & Nature"}
        </div>{" "}
        <div className={"music-grid"}>
          {" "}
          <div
            className={"music-item"}
            onClick={() => {
              actions.current?.play(
                "yqeirBfn2j4",
                "De-stress & Relax",
                "Flute & Santoor",
              );
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-play"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"De-stress & Relax"}</h4> <p>{"Flute & Santoor"}</p>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"music-item"}
            onClick={() => {
              actions.current?.play("IvjMgVS6kng", "Relaxing River", "Nature");
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-play"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Relaxing River"}</h4> <p>{"Water Sounds"}</p>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"music-item"}
            onClick={() => {
              actions.current?.play("ujyu7tkyxtw", "Tibetan Bowls", "Rain");
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-play"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Rain & Bowls"}</h4> <p>{"10 Hour Sleep"}</p>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"music-item"}
            onClick={() => {
              actions.current?.play(
                "91AcVUR0O8I",
                "Forest Birds",
                "Morning Ambience",
              );
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-play"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Forest Birds"}</h4> <p>{"Morning Ambience"}</p>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <a href={"/crisis"} className={"sos-floating"}>
        {"SOS"}
      </a>{" "}
      <div className={"mobile-bar"}>
        {" "}
        <a href={"/journey"} className={"nav-item"}>
          <i className={"fas fa-home"}></i>
          {"Home"}
        </a>{" "}
        <a href={"/games"} className={"nav-item"}>
          <i className={"fas fa-gamepad"}></i>
          {"Games"}
        </a>{" "}
        <a href={"/journal"} className={"nav-item"}>
          <i className={"fas fa-book"}></i>
          {"Journal"}
        </a>{" "}
        <a href={"/counselors"} className={"nav-item"}>
          <i className={"fas fa-user-circle"}></i>
          {"Therapy"}
        </a>{" "}
      </div>{" "}
    </>
  );
}
