"use client";
import Link from "next/link";
import { Controllers, invoke } from "../Controllers";
const scripts = ["/controllers/auth.js", "/controllers/settings-inline.js"];
export default function Page() {
  return (
    <>
      <title>{"Settings | Mindful Haven"}</title>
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
      <link rel="stylesheet" href="/settings-inline.css" />{" "}
      <nav>
        {" "}
        <Link prefetch={false} href={"/"} className={"logo"}>
          {" "}
          <i className={"fas fa-brain"}></i>
          {" Mindful Haven\n        "}
        </Link>{" "}
        <ul className={"nav-links"}>
          {" "}
          <li>
            <a href={"/journey"}>{"Dashboard"}</a>
          </li>{" "}
          <li>
            <a href={"/journal"}>{"Journal"}</a>
          </li>{" "}
        </ul>{" "}
        <div className={"nav-right"}>
          {" "}
          <button className={"theme-toggle"} id={"themeToggle"}>
            {" "}
            <i className={"fas fa-moon"}></i>{" "}
          </button>{" "}
          <button
            className={"theme-toggle"}
            onClick={() => {
              invoke("signOut");
            }}
          >
            {" "}
            <i className={"fas fa-sign-out-alt"}></i>{" "}
          </button>{" "}
        </div>{" "}
      </nav>{" "}
      <div className={"container"}>
        {" "}
        <h1 className={"page-title"}>{"Account Settings"}</h1>{" "}
        <div className={"settings-card"}>
          {" "}
          <div className={"profile-header"}>
            {" "}
            <div className={"profile-avatar"}>
              {" "}
              <i className={"fas fa-user"}></i>{" "}
            </div>{" "}
            <div className={"profile-info"}>
              {" "}
              <h3 id={"userName"}>{"User"}</h3>{" "}
              <p id={"userEmail"}>{"user@example.com"}</p>{" "}
              <p
                style={{ fontSize: "0.8rem", marginTop: "4px", opacity: "0.7" }}
              >
                {"Member since "}
                <span id={"joinDate"}>{"today"}</span>
              </p>{" "}
            </div>{" "}
          </div>{" "}
          <div className={"setting-group"}>
            {" "}
            <h4>{"Overview"}</h4>{" "}
            <div className={"stats-row"}>
              {" "}
              <div className={"mini-stat"}>
                {" "}
                <div className={"mini-stat-val"} id={"journalCount"}>
                  {"0"}
                </div>{" "}
                <div className={"mini-stat-label"}>
                  {"Journal Entries"}
                </div>{" "}
              </div>{" "}
              <div className={"mini-stat"}>
                {" "}
                <div className={"mini-stat-val"} id={"moodCount"}>
                  {"0"}
                </div>{" "}
                <div className={"mini-stat-label"}>{"Mood Logs"}</div>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
        <div className={"settings-card"}>
          {" "}
          <div className={"setting-group"}>
            {" "}
            <h4>{"Data Management"}</h4>{" "}
            <div className={"setting-row"}>
              {" "}
              <div className={"setting-label"}>{"Export Data"}</div>{" "}
              <button
                className={"btn-outline"}
                onClick={() => {
                  invoke("exportData");
                }}
              >
                <i className={"fas fa-download"}></i>
                {" Download\n                        JSON"}
              </button>{" "}
            </div>{" "}
            <div className={"setting-row"}>
              {" "}
              <div className={"setting-label"}>{"Delete Account"}</div>{" "}
              <button
                className={"btn-danger"}
                onClick={() => {
                  invoke("deleteAccount");
                }}
              >
                <i className={"fas fa-trash-alt"}></i>
                {"\n                        Delete"}
              </button>{" "}
            </div>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <Controllers scripts={scripts} />
    </>
  );
}
