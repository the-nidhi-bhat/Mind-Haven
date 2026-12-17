"use client";
import { HomeLink } from "../HomeLink";
import { useTheme } from "../useTheme";
export default function Page() {
  const { dark, toggle } = useTheme(true);
  return (
    <>
      <title>{"Mind Games | Mindful Haven"}</title>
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
      <link rel={"stylesheet"} href={"/games.css"} />{" "}
      <nav>
        {" "}
        <HomeLink className={"logo"}>
          {" "}
          <i className={"fas fa-brain"}></i>
          {" Mindful Haven\n    "}
        </HomeLink>{" "}
        <div className="nav-right mh:flex mh:items-center mh:gap-[16px]">
          {" "}
          <div className={"theme-toggle"} id="themeToggle" onClick={toggle}>
            {" "}
            <i className={dark ? "fas fa-moon" : "fas fa-sun"}></i>{" "}
            <span>{dark ? "Dark" : "Light"}</span>{" "}
          </div>{" "}
          <a href={"/journey"} className={"btn-back"}>
            {"Dashboard"}
          </a>{" "}
        </div>{" "}
      </nav>{" "}
      <section className={"hero"}>
        {" "}
        <div className={"botanical-left"}>
          {" "}
          <svg viewBox={"0 0 200 400"} xmlns={"http://www.w3.org/2000/svg"}>
            {" "}
            <path
              d={
                "M80,0 Q100,50 80,100 Q70,150 85,200 Q95,250 80,300 Q70,350 80,400"
              }
              stroke={"#5a6b56"}
              strokeWidth={"4"}
              fill={"none"}
              opacity={"0.3"}
            ></path>{" "}
            <ellipse
              cx={"110"}
              cy={"40"}
              rx={"40"}
              ry={"20"}
              fill={"#87a383"}
              opacity={"0.5"}
              transform={"rotate(-30 110 40)"}
            ></ellipse>{" "}
            <ellipse
              cx={"50"}
              cy={"90"}
              rx={"45"}
              ry={"22"}
              fill={"#87a383"}
              opacity={"0.5"}
              transform={"rotate(25 50 90)"}
            ></ellipse>{" "}
            <ellipse
              cx={"115"}
              cy={"140"}
              rx={"38"}
              ry={"18"}
              fill={"#87a383"}
              opacity={"0.5"}
              transform={"rotate(-35 115 140)"}
            ></ellipse>{" "}
            <ellipse
              cx={"45"}
              cy={"190"}
              rx={"42"}
              ry={"20"}
              fill={"#87a383"}
              opacity={"0.5"}
              transform={"rotate(30 45 190)"}
            ></ellipse>{" "}
            <ellipse
              cx={"120"}
              cy={"240"}
              rx={"40"}
              ry={"19"}
              fill={"#87a383"}
              opacity={"0.5"}
              transform={"rotate(-25 120 240)"}
            ></ellipse>{" "}
            <ellipse
              cx={"50"}
              cy={"290"}
              rx={"44"}
              ry={"21"}
              fill={"#87a383"}
              opacity={"0.5"}
              transform={"rotate(28 50 290)"}
            ></ellipse>{" "}
            <ellipse
              cx={"115"}
              cy={"340"}
              rx={"39"}
              ry={"19"}
              fill={"#87a383"}
              opacity={"0.5"}
              transform={"rotate(-32 115 340)"}
            ></ellipse>{" "}
            <ellipse
              cx={"95"}
              cy={"80"}
              rx={"25"}
              ry={"12"}
              fill={"#d4c5e8"}
              opacity={"0.4"}
              transform={"rotate(-15 95 80)"}
            ></ellipse>{" "}
            <ellipse
              cx={"75"}
              cy={"220"}
              rx={"28"}
              ry={"14"}
              fill={"#d4c5e8"}
              opacity={"0.4"}
              transform={"rotate(20 75 220)"}
            ></ellipse>{" "}
          </svg>{" "}
        </div>{" "}
        <div className={"botanical-right"}>
          {" "}
          <svg viewBox={"0 0 200 400"} xmlns={"http://www.w3.org/2000/svg"}>
            {" "}
            <path
              d={
                "M120,0 Q100,50 120,100 Q130,150 115,200 Q105,250 120,300 Q130,350 120,400"
              }
              stroke={"#5a6b56"}
              strokeWidth={"4"}
              fill={"none"}
              opacity={"0.3"}
            ></path>{" "}
            <ellipse
              cx={"90"}
              cy={"40"}
              rx={"40"}
              ry={"20"}
              fill={"#87a383"}
              opacity={"0.5"}
              transform={"rotate(30 90 40)"}
            ></ellipse>{" "}
            <ellipse
              cx={"150"}
              cy={"90"}
              rx={"45"}
              ry={"22"}
              fill={"#87a383"}
              opacity={"0.5"}
              transform={"rotate(-25 150 90)"}
            ></ellipse>{" "}
            <ellipse
              cx={"85"}
              cy={"140"}
              rx={"38"}
              ry={"18"}
              fill={"#87a383"}
              opacity={"0.5"}
              transform={"rotate(35 85 140)"}
            ></ellipse>{" "}
            <ellipse
              cx={"155"}
              cy={"190"}
              rx={"42"}
              ry={"20"}
              fill={"#87a383"}
              opacity={"0.5"}
              transform={"rotate(-30 155 190)"}
            ></ellipse>{" "}
            <ellipse
              cx={"80"}
              cy={"240"}
              rx={"40"}
              ry={"19"}
              fill={"#87a383"}
              opacity={"0.5"}
              transform={"rotate(25 80 240)"}
            ></ellipse>{" "}
            <ellipse
              cx={"150"}
              cy={"290"}
              rx={"44"}
              ry={"21"}
              fill={"#87a383"}
              opacity={"0.5"}
              transform={"rotate(-28 150 290)"}
            ></ellipse>{" "}
            <ellipse
              cx={"85"}
              cy={"340"}
              rx={"39"}
              ry={"19"}
              fill={"#87a383"}
              opacity={"0.5"}
              transform={"rotate(32 85 340)"}
            ></ellipse>{" "}
            <ellipse
              cx={"105"}
              cy={"80"}
              rx={"25"}
              ry={"12"}
              fill={"#d4c5e8"}
              opacity={"0.4"}
              transform={"rotate(15 105 80)"}
            ></ellipse>{" "}
            <ellipse
              cx={"125"}
              cy={"220"}
              rx={"28"}
              ry={"14"}
              fill={"#d4c5e8"}
              opacity={"0.4"}
              transform={"rotate(-20 125 220)"}
            ></ellipse>{" "}
          </svg>{" "}
        </div>{" "}
        <div className={"mindful-buddies"}></div>{" "}
        <div className={"affirmation-bubble"}>
          {" "}
          <p>{"✨ Play & relax 🎮 ✨"}</p>{" "}
        </div>{" "}
        <div className={"hero-content"}>
          {" "}
          <h1 className={"hero-title"}>
            {"Mind Games For Mental Wellness"}
          </h1>{" "}
          <p className={"hero-subtitle"}>
            {
              "\n        Engage your mind with therapeutic games designed to reduce anxiety, improve focus, and bring moments of calm to\n        your day.\n      "
            }
          </p>{" "}
        </div>{" "}
        <div className={"hero-visual"}>
          {" "}
          <i className={"fas fa-gamepad"}></i>{" "}
        </div>{" "}
      </section>{" "}
      <div className={"container"}>
        {" "}
        <section className={"game-section"}>
          {" "}
          <h2 className={"section-title"}>{"Sensory Relief Games"}</h2>{" "}
          <p className={"section-subtitle"}>
            {"Interactive experiences to calm your nervous system."}
          </p>{" "}
          <div className={"games-scroll"}>
            {" "}
            <a href={"/mandala-art"} className={"game-card card-purple"}>
              {" "}
              <div className={"game-icon"}>
                {" "}
                <i className={"fas fa-dharmachakra"}></i>{" "}
              </div>{" "}
              <div className={"game-name"}>{"Mandala Art"}</div>{" "}
            </a>{" "}
            <a href={"/bubble-pop"} className={"game-card card-blue"}>
              {" "}
              <div className={"game-icon"}>
                {" "}
                <i className={"fas fa-certificate"}></i>{" "}
              </div>{" "}
              <div className={"game-name"}>{"Bubble Pop"}</div>{" "}
            </a>{" "}
            <a href={"/wave-painter"} className={"game-card card-pink"}>
              {" "}
              <div className={"game-icon"}>
                {" "}
                <i className={"fas fa-water"}></i>{" "}
              </div>{" "}
              <div className={"game-name"}>{"Wave Painter"}</div>{" "}
            </a>{" "}
            <a href={"/sand-draw"} className={"game-card card-yellow"}>
              {" "}
              <div className={"game-icon"}>
                {" "}
                <i className={"fas fa-hand-point-up"}></i>{" "}
              </div>{" "}
              <div className={"game-name"}>{"Sand Draw"}</div>{" "}
            </a>{" "}
          </div>{" "}
        </section>{" "}
        <section className={"game-section"}>
          {" "}
          <h2 className={"section-title"}>{"Focus & Breathing"}</h2>{" "}
          <p className={"section-subtitle"}>
            {"Mindful games that combine concentration with breath work."}
          </p>{" "}
          <div className={"games-scroll"}>
            {" "}
            <a href={"/maze-runner"} className={"game-card card-sage"}>
              {" "}
              <div className={"game-icon"}>
                {" "}
                <i className={"fas fa-project-diagram"}></i>{" "}
              </div>{" "}
              <div className={"game-name"}>{"Maze Runner"}</div>{" "}
            </a>{" "}
            <a href={"/tap-breathe"} className={"game-card card-blue"}>
              {" "}
              <div className={"game-icon"}>
                {" "}
                <i className={"fas fa-bullseye"}></i>{" "}
              </div>{" "}
              <div className={"game-name"}>{"Tap & Breathe"}</div>{" "}
            </a>{" "}
            <a href={"/focus-dot"} className={"game-card card-peach"}>
              {" "}
              <div className={"game-icon"}>
                {" "}
                <i className={"fas fa-braille"}></i>{" "}
              </div>{" "}
              <div className={"game-name"}>{"Focus Dots"}</div>{" "}
            </a>{" "}
            <a href={"/zen-garden"} className={"game-card card-mint"}>
              {" "}
              <div className={"game-icon"}>
                {" "}
                <i className={"fas fa-yin-yang"}></i>{" "}
              </div>{" "}
              <div className={"game-name"}>{"Zen Garden"}</div>{" "}
            </a>{" "}
          </div>{" "}
        </section>{" "}
        <section className={"game-section"}>
          {" "}
          <h2 className={"section-title"}>{"Brain Training"}</h2>{" "}
          <p className={"section-subtitle"}>
            {"Intellectual challenges to keep your mind engaged and active."}
          </p>{" "}
          <div className={"games-scroll"}>
            {" "}
            <a href={"/word-unwind"} className={"game-card card-blue"}>
              {" "}
              <div className={"game-icon"}>
                {" "}
                <i className={"fas fa-random"}></i>{" "}
              </div>{" "}
              <div className={"game-name"}>{"Word Unwind"}</div>{" "}
            </a>{" "}
            <a href={"/echo-sequences"} className={"game-card card-purple"}>
              {" "}
              <div className={"game-icon"}>
                {" "}
                <i className={"fas fa-music"}></i>{" "}
              </div>{" "}
              <div className={"game-name"}>{"Echo Sequences"}</div>{" "}
            </a>{" "}
            <a href={"/math-harmony"} className={"game-card card-green"}>
              {" "}
              <div className={"game-icon"}>
                {" "}
                <i className={"fas fa-calculator"}></i>{" "}
              </div>{" "}
              <div className={"game-name"}>{"Math Harmony"}</div>{" "}
            </a>{" "}
            <a href={"/memory-flip"} className={"game-card card-yellow"}>
              {" "}
              <div className={"game-icon"}>
                {" "}
                <i className={"fas fa-th-large"}></i>{" "}
              </div>{" "}
              <div className={"game-name"}>{"Memory Flip"}</div>{" "}
            </a>{" "}
          </div>{" "}
        </section>{" "}
      </div>{" "}
      <footer>
        {
          "\n    © 2025 Mindful Haven · Your digital sanctuary for mental wellness\n  "
        }
      </footer>{" "}
      <div className={"mobile-bar"}>
        {" "}
        <a href={"/journey"} className={"nav-item"}>
          <i className={"fas fa-home"}></i>
          {"Home"}
        </a>{" "}
        <a href={"/games"} className={"nav-item active"}>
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
