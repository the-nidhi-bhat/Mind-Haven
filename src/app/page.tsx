"use client";
import { useState, useEffect } from "react";
import { useTheme } from "./useTheme";
export default function Page() {
  const { dark, toggle } = useTheme(false);
  const [open, setOpen] = useState(false);
  const [signed, setSigned] = useState(false);
  useEffect(() => {
    const sync = () =>
      setSigned(Boolean(localStorage.mh_user || sessionStorage.mh_user));
    sync();
    window.addEventListener("pageshow", sync);
    return () => window.removeEventListener("pageshow", sync);
  }, []);
  return (
    <>
      <title>{"Mindful Haven | Your Digital Sanctuary"}</title>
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
      <link rel={"stylesheet"} href={"/index.css"} />{" "}
      <nav>
        {" "}
        <div className={"logo"}>
          {" "}
          <i className={"fas fa-brain"}></i>
          {" Mindful Haven\n    "}
        </div>{" "}
        <div
          className={"hamburger"}
          id="hamburger"
          onClick={() => setOpen(!open)}
        >
          {" "}
          <i className={open ? "fas fa-times" : "fas fa-bars"}></i>{" "}
        </div>{" "}
        <ul
          className={open ? "nav-center active" : "nav-center"}
          onClick={() => setOpen(false)}
        >
          {" "}
          <li>
            <a href={"#overview"}>{"Overview"}</a>
          </li>{" "}
          <li>
            <a href={"#tools"}>{"Tools"}</a>
          </li>{" "}
          <li>
            <a href={"#support"}>{"Support"}</a>
          </li>{" "}
        </ul>{" "}
        <div className={"nav-right"}>
          {" "}
          <div
            className={dark ? "theme-toggle active" : "theme-toggle"}
            id="themeToggle"
            onClick={toggle}
          >
            {" "}
            <i className={dark ? "fas fa-moon" : "fas fa-sun"}></i>{" "}
            <span>{dark ? "Dark" : "Light"}</span>{" "}
          </div>{" "}
          <a
            href={signed ? "/journey" : "/sign-in"}
            className={"btn-learn"}
            id={"navSignInBtn"}
          >
            {signed ? "Dashboard" : "Sign In"}
          </a>{" "}
        </div>{" "}
      </nav>{" "}
      <section id={"overview"} className={"hero"}>
        {" "}
        <div className={"botanical-left"}></div>{" "}
        <div className={"botanical-right"}></div>{" "}
        <div className={"hero-content"}>
          {" "}
          <div>
            {" "}
            <h1 className={"hero-title"}>{"Mental Health Matters"}</h1>{" "}
            <p className={"hero-subtitle"}>
              {
                '\n          This is your Mindful Haven welcome screen. It simply shows what you get—mood tracking, journaling, yoga, and\n          crisis tools. Click "Learn More" to open your full dashboard.\n        '
              }
            </p>{" "}
            <a href={"/journey"} className={"hero-cta"}>
              {"\n          Learn More "}
              <i className={"fas fa-arrow-right"}></i>{" "}
            </a>{" "}
          </div>{" "}
          <div className={"hero-illustration"}>
            {" "}
            <div className={"illustration-container"}>
              {" "}
              <div
                className={"float-element"}
                style={{ top: "20%", left: "10%" }}
              ></div>{" "}
              <div
                className={"float-element"}
                style={{ bottom: "30%", right: "15%" }}
              ></div>{" "}
              <svg
                className={"illustration-svg"}
                viewBox={"0 0 400 300"}
                xmlns={"http://www.w3.org/2000/svg"}
              >
                {" "}
                <g transform={"translate(80, 120)"}>
                  {" "}
                  <ellipse
                    cx={"0"}
                    cy={"0"}
                    rx={"50"}
                    ry={"60"}
                    fill={"#ffc9b5"}
                  ></ellipse>{" "}
                  <circle
                    cx={"0"}
                    cy={"-30"}
                    r={"35"}
                    fill={"#ffc9b5"}
                  ></circle>{" "}
                  <path
                    d={
                      "M-35,-30 Q-40,-50 -30,-60 Q-20,-65 -10,-60 Q0,-65 10,-60 Q20,-65 30,-60 Q40,-50 35,-30"
                    }
                    fill={"#5a6b56"}
                  ></path>{" "}
                  <ellipse
                    cx={"-25"}
                    cy={"-50"}
                    rx={"15"}
                    ry={"8"}
                    fill={"#87a383"}
                    transform={"rotate(-30 -25 -50)"}
                  ></ellipse>{" "}
                  <ellipse
                    cx={"25"}
                    cy={"-50"}
                    rx={"15"}
                    ry={"8"}
                    fill={"#87a383"}
                    transform={"rotate(30 25 -50)"}
                  ></ellipse>{" "}
                  <circle
                    cx={"15"}
                    cy={"-55"}
                    r={"5"}
                    fill={"#d4c5e8"}
                  ></circle>{" "}
                  <circle
                    cx={"-15"}
                    cy={"-55"}
                    r={"5"}
                    fill={"#d4c5e8"}
                  ></circle>{" "}
                  <path
                    d={"M-12,-25 Q-8,-27 -4,-25"}
                    stroke={"#5a6b56"}
                    strokeWidth={"2"}
                    fill={"none"}
                    strokeLinecap={"round"}
                  ></path>{" "}
                  <path
                    d={"M4,-25 Q8,-27 12,-25"}
                    stroke={"#5a6b56"}
                    strokeWidth={"2"}
                    fill={"none"}
                    strokeLinecap={"round"}
                  ></path>{" "}
                </g>{" "}
                <g transform={"translate(280, 130)"}>
                  {" "}
                  <ellipse
                    cx={"0"}
                    cy={"0"}
                    rx={"50"}
                    ry={"60"}
                    fill={"#ffc9b5"}
                  ></ellipse>{" "}
                  <circle
                    cx={"0"}
                    cy={"-30"}
                    r={"35"}
                    fill={"#ffc9b5"}
                  ></circle>{" "}
                  <path
                    d={
                      "M-35,-30 Q-40,-50 -30,-60 Q-20,-70 0,-65 Q20,-70 30,-60 Q40,-50 35,-30"
                    }
                    fill={"#5a6b56"}
                  ></path>{" "}
                  <ellipse
                    cx={"-28"}
                    cy={"-48"}
                    rx={"18"}
                    ry={"10"}
                    fill={"#87a383"}
                    transform={"rotate(-25 -28 -48)"}
                  ></ellipse>{" "}
                  <ellipse
                    cx={"28"}
                    cy={"-48"}
                    rx={"18"}
                    ry={"10"}
                    fill={"#87a383"}
                    transform={"rotate(25 28 -48)"}
                  ></ellipse>{" "}
                  <circle cx={"0"} cy={"-65"} r={"6"} fill={"#d4c5e8"}></circle>{" "}
                  <circle
                    cx={"-20"}
                    cy={"-60"}
                    r={"4"}
                    fill={"#d4c5e8"}
                  ></circle>{" "}
                  <path
                    d={"M-12,-25 Q-8,-28 -4,-25"}
                    stroke={"#5a6b56"}
                    strokeWidth={"2"}
                    fill={"none"}
                    strokeLinecap={"round"}
                  ></path>{" "}
                  <path
                    d={"M4,-25 Q8,-28 12,-25"}
                    stroke={"#5a6b56"}
                    strokeWidth={"2"}
                    fill={"none"}
                    strokeLinecap={"round"}
                  ></path>{" "}
                  <path
                    d={"M-8,-15 Q0,-12 8,-15"}
                    stroke={"#5a6b56"}
                    strokeWidth={"2"}
                    fill={"none"}
                    strokeLinecap={"round"}
                  ></path>{" "}
                </g>{" "}
                <ellipse
                  cx={"50"}
                  cy={"80"}
                  rx={"25"}
                  ry={"12"}
                  fill={"#87a383"}
                  opacity={"0.6"}
                  transform={"rotate(-40 50 80)"}
                ></ellipse>{" "}
                <ellipse
                  cx={"350"}
                  cy={"100"}
                  rx={"28"}
                  ry={"14"}
                  fill={"#87a383"}
                  opacity={"0.6"}
                  transform={"rotate(35 350 100)"}
                ></ellipse>{" "}
                <ellipse
                  cx={"180"}
                  cy={"50"}
                  rx={"20"}
                  ry={"10"}
                  fill={"#d4c5e8"}
                  opacity={"0.5"}
                  transform={"rotate(-15 180 50)"}
                ></ellipse>{" "}
                <ellipse
                  cx={"220"}
                  cy={"260"}
                  rx={"22"}
                  ry={"11"}
                  fill={"#d4c5e8"}
                  opacity={"0.5"}
                  transform={"rotate(20 220 260)"}
                ></ellipse>{" "}
                <circle
                  cx={"120"}
                  cy={"70"}
                  r={"4"}
                  fill={"#d4c5e8"}
                  opacity={"0.7"}
                ></circle>{" "}
                <circle
                  cx={"310"}
                  cy={"85"}
                  r={"3"}
                  fill={"#87a383"}
                  opacity={"0.7"}
                ></circle>{" "}
                <circle
                  cx={"200"}
                  cy={"220"}
                  r={"3"}
                  fill={"#d4c5e8"}
                  opacity={"0.7"}
                ></circle>{" "}
              </svg>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section id={"tools"} className={"features"}>
        {" "}
        <h2 className={"section-title"}>{"What You'll Find Inside"}</h2>{" "}
        <p className={"section-subtitle"}>
          {"These tools become interactive on your Journey dashboard."}
        </p>{" "}
        <div className={"features-grid"}>
          {" "}
          <div className={"feature-card"}>
            {" "}
            <div
              className={"feature-icon"}
              style={{ background: "#f0f9ff", color: "#0284c7" }}
            >
              {" "}
              <i className={"fas fa-face-smile"}></i>{" "}
            </div>{" "}
            <h3 className={"feature-title"}>{"Mood Tracker"}</h3>{" "}
            <p className={"feature-desc"}>
              {
                "Emoji check-ins, notes, and weekly patterns to understand how your days really feel."
              }
            </p>{" "}
            <span className={"feature-tag"}>
              {"Preview • Works inside dashboard"}
            </span>{" "}
          </div>{" "}
          <div className={"feature-card"}>
            {" "}
            <div
              className={"feature-icon"}
              style={{ background: "#fef3c7", color: "#d97706" }}
            >
              {" "}
              <i className={"fas fa-book-open"}></i>{" "}
            </div>{" "}
            <h3 className={"feature-title"}>{"Private Journal"}</h3>{" "}
            <p className={"feature-desc"}>
              {
                "Stress-aware prompts, mood tags, and word count to build a steady reflection habit."
              }
            </p>{" "}
            <span className={"feature-tag"}>{"Preview only"}</span>{" "}
          </div>{" "}
          <div className={"feature-card"}>
            {" "}
            <div
              className={"feature-icon"}
              style={{ background: "#ddd6fe", color: "#7c3aed" }}
            >
              {" "}
              <i className={"fas fa-spa"}></i>{" "}
            </div>{" "}
            <h3 className={"feature-title"}>{"Yoga & Breathing"}</h3>{" "}
            <p className={"feature-desc"}>
              {
                "Micro-practices for anxiety, grounding, and sleep that blend into your routine."
              }
            </p>{" "}
            <span className={"feature-tag"}>{"Unlock via dashboard"}</span>{" "}
          </div>{" "}
          <div className={"feature-card"}>
            {" "}
            <div
              className={"feature-icon"}
              style={{ background: "#d1fae5", color: "#059669" }}
            >
              {" "}
              <i className={"fas fa-route"}></i>{" "}
            </div>{" "}
            <h3 className={"feature-title"}>{"Journey Dashboard"}</h3>{" "}
            <p className={"feature-desc"}>
              {
                "One central place where all tools connect into a clear, personalized plan."
              }
            </p>{" "}
            <span className={"feature-tag"}>
              {"Destination: journey.html"}
            </span>{" "}
          </div>{" "}
          <div className={"feature-card"}>
            {" "}
            <div
              className={"feature-icon"}
              style={{ background: "#fee2e2", color: "#dc2626" }}
            >
              {" "}
              <i className={"fas fa-triangle-exclamation"}></i>{" "}
            </div>{" "}
            <h3 className={"feature-title"}>{"Crisis & SOS"}</h3>{" "}
            <p className={"feature-desc"}>
              {
                "Helplines, safety plan, and location-aware SOS SMS for moments of intense distress."
              }
            </p>{" "}
            <span className={"feature-tag"}>
              {"Accessible from dashboard"}
            </span>{" "}
          </div>{" "}
          <div className={"feature-card"}>
            {" "}
            <div
              className={"feature-icon"}
              style={{ background: "#e0e7ff", color: "#4f46e5" }}
            >
              {" "}
              <i className={"fas fa-user-doctor"}></i>{" "}
            </div>{" "}
            <h3 className={"feature-title"}>{"Counselor Support"}</h3>{" "}
            <p className={"feature-desc"}>
              {
                "Information and guidance to reach professional help when you are ready."
              }
            </p>{" "}
            <span className={"feature-tag"}>
              {"Preview • Full details inside"}
            </span>{" "}
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <section id={"support"} className={"cta-section"}>
        {" "}
        <div className={"cta-content"}>
          {" "}
          <h2 className={"cta-title"}>
            {"Click Once. Your Dashboard Awaits."}
          </h2>{" "}
          <p className={"cta-text"}>
            {
              "\n        This page is just the cover. The real experience is your Journey dashboard where everything becomes interactive\n        and tailored to you.\n      "
            }
          </p>{" "}
          <a href={"/journey"} className={"hero-cta"}>
            {"\n        Learn More "}
            <i className={"fas fa-arrow-right"}></i>{" "}
          </a>{" "}
        </div>{" "}
      </section>{" "}
      <footer>
        {
          "\n    © 2025 Mindful Haven · Landing screen only. All features live in your Journey dashboard.\n  "
        }
      </footer>{" "}
    </>
  );
}
