"use client";
import { useActions } from "../useActions";
import { mount } from "../../features/positivity";
export default function Page() {
  const actions = useActions(mount, true);
  return (
    <>
      <title>{"Positivity Hub | Mindful Haven"}</title>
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
      <link rel={"stylesheet"} href={"/positivity.css"} />{" "}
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
            <a href={"/meditation"}>{"Meditate"}</a>
          </li>{" "}
          <li>
            <a href={"/counselors"} className={"support-pill"}>
              {"Support"}
            </a>
          </li>{" "}
        </ul>{" "}
        <button className={"theme-toggle"} id={"themeToggle"}>
          <i className={"fas fa-sun"}></i>
          <span>{"Light"}</span>
        </button>{" "}
      </nav>{" "}
      <div className={"hero-container"}>
        {" "}
        <div className={"leaf-left-hero"}></div>{" "}
        <div className={"leaf-right-hero"}></div>{" "}
        <div className={"mindful-buddies"}></div>{" "}
        <div className={"hero-card"}>
          {" "}
          <span className={"hero-badge"}>{"✨ Daily Inspiration ✨"}</span>{" "}
          <h1>{"Your Dose of Positivity"}</h1>{" "}
          <p>
            {
              "Celebrate the good, embrace gratitude, and shine brighter every day"
            }
          </p>{" "}
          <div className={"quote-box"}>
            {" "}
            <div className={"quote-text"} id={"dailyQuote"}>
              {'"Believe you can and you\'re halfway there."'}
            </div>{" "}
            <div className={"quote-author"} id={"quoteAuthor"}>
              {"— Theodore Roosevelt"}
            </div>{" "}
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
          <i className={"fas fa-sparkles"}></i>
          {" Daily Affirmations"}
        </div>{" "}
        <div className={"positivity-grid"}>
          {" "}
          <div
            className={"positivity-item"}
            onClick={() => {
              actions.current?.speakAffirmation(
                "I am capable of achieving my goals",
              );
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-star"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"I Am Capable"}</h4>{" "}
              <p>{"You have the strength to achieve anything"}</p>{" "}
              <span
                className={"tag"}
                style={{
                  background: "var(--aff-1)",
                  color: "var(--aff-1-txt)",
                }}
              >
                {"Empowerment"}
              </span>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"positivity-item"}
            onClick={() => {
              actions.current?.speakAffirmation(
                "I am worthy of love and respect",
              );
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-heart"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"I Am Worthy"}</h4>{" "}
              <p>{"You deserve all the love in the world"}</p>{" "}
              <span
                className={"tag"}
                style={{
                  background: "var(--aff-2)",
                  color: "var(--aff-2-txt)",
                }}
              >
                {"Self-Love"}
              </span>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"positivity-item"}
            onClick={() => {
              actions.current?.speakAffirmation(
                "I choose happiness and peace today",
              );
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-smile-beam"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"I Choose Joy"}</h4>{" "}
              <p>{"Happiness is a choice you make today"}</p>{" "}
              <span
                className={"tag"}
                style={{
                  background: "var(--aff-3)",
                  color: "var(--aff-3-txt)",
                }}
              >
                {"Happiness"}
              </span>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"positivity-item"}
            onClick={() => {
              actions.current?.speakAffirmation(
                "I am grateful for this beautiful day",
              );
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-sun"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"I Am Grateful"}</h4>{" "}
              <p>{"Every day brings opportunities to be thankful"}</p>{" "}
              <span
                className={"tag"}
                style={{
                  background: "var(--aff-4)",
                  color: "var(--aff-4-txt)",
                }}
              >
                {"Gratitude"}
              </span>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"positivity-item"}
            onClick={() => {
              actions.current?.speakAffirmation("I am strong and resilient");
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-shield-alt"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"I Am Strong"}</h4> <p>{"You can overcome any challenge"}</p>{" "}
              <span
                className={"tag"}
                style={{
                  background: "var(--aff-1)",
                  color: "var(--aff-1-txt)",
                }}
              >
                {"Strength"}
              </span>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"positivity-item"}
            onClick={() => {
              actions.current?.speakAffirmation(
                "I trust the journey of my life",
              );
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-compass"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"I Trust the Journey"}</h4>{" "}
              <p>{"Everything happens for a reason"}</p>{" "}
              <span
                className={"tag"}
                style={{
                  background: "var(--aff-4)",
                  color: "var(--aff-4-txt)",
                }}
              >
                {"Faith"}
              </span>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className={"sec-title"}>
          <i className={"fas fa-rocket"}></i>
          {" Positivity Boosters"}
        </div>{" "}
        <div className={"positivity-grid"}>
          {" "}
          <div
            className={"positivity-item"}
            onClick={() => {
              location.href = "/kindness";
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-hands-helping"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Kindness Challenge"}</h4>{" "}
              <p>{"Do one small act of kindness today"}</p>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"positivity-item"}
            onClick={() => {
              location.href = "/wins";
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-trophy"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Celebrate Wins"}</h4>{" "}
              <p>{"Big or small, every achievement counts"}</p>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"positivity-item"}
            onClick={() => {
              location.href = "/moments";
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-camera"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Happy Moments"}</h4>{" "}
              <p>{"Capture moments that make you smile"}</p>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"positivity-item"}
            onClick={() => {
              location.href = "/music";
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-music"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Uplifting Playlist"}</h4>{" "}
              <p>{"Music that lifts your spirit"}</p>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className={"sec-title"}>
          <i className={"fas fa-quote-left"}></i>
          {" More Inspiration"}
        </div>{" "}
        <div className={"positivity-grid"}>
          {" "}
          <div
            className={"positivity-item"}
            onClick={() => {
              actions.current?.showQuote(0);
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-lightbulb"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Success Mindset"}</h4>{" "}
              <p>{"Quotes about achieving goals"}</p>{" "}
              <span
                className={"tag"}
                style={{
                  background: "var(--aff-1)",
                  color: "var(--aff-1-txt)",
                }}
              >
                {"Motivation"}
              </span>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"positivity-item"}
            onClick={() => {
              actions.current?.showQuote(1);
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-fire"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Inner Strength"}</h4> <p>{"Quotes about resilience"}</p>{" "}
              <span
                className={"tag"}
                style={{
                  background: "var(--aff-2)",
                  color: "var(--aff-2-txt)",
                }}
              >
                {"Courage"}
              </span>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"positivity-item"}
            onClick={() => {
              actions.current?.showQuote(2);
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-rainbow"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Joy & Happiness"}</h4> <p>{"Quotes about living fully"}</p>{" "}
              <span
                className={"tag"}
                style={{
                  background: "var(--aff-3)",
                  color: "var(--aff-3-txt)",
                }}
              >
                {"Joy"}
              </span>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"positivity-item"}
            onClick={() => {
              actions.current?.showQuote(3);
            }}
          >
            {" "}
            <div className={"icon-box"}>
              <i className={"fas fa-leaf"}></i>
            </div>{" "}
            <div className={"txt"}>
              {" "}
              <h4>{"Peace & Calm"}</h4> <p>{"Quotes about inner peace"}</p>{" "}
              <span
                className={"tag"}
                style={{
                  background: "var(--aff-4)",
                  color: "var(--aff-4-txt)",
                }}
              >
                {"Serenity"}
              </span>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <div className={"bottom-nav"}>
        {" "}
        <a href={"/journey"}>
          <i className={"fas fa-home"}></i>
          {"Home"}
        </a>{" "}
        <a href={"/crisis"} className={"sos-circle"}>
          {"SOS"}
        </a>{" "}
        <a href={"/games"}>
          <i className={"fas fa-gamepad"}></i>
          {"Games"}
        </a>{" "}
      </div>{" "}
    </>
  );
}
