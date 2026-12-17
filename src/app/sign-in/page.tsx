"use client";
import Link from "next/link";
import { Controllers } from "../Controllers";
const scripts = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
  ? [
      "https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js",
      "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth-compat.js",
      "/controllers/sign-in.js",
    ]
  : ["/controllers/sign-in.js"];
export default function Page() {
  return (
    <>
      <title>{"Mindful Haven | Sign In"}</title>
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
      <link rel={"stylesheet"} href={"/sign-in.css"} />{" "}
      <div className={"shell"}>
        {" "}
        <div>
          {" "}
          <div className={"sign-header"}>
            {" "}
            <Link prefetch={false} href={"/"} className={"logo"}>
              {" "}
              <i className={"fas fa-brain"}></i>
              {" Mindful Haven\n        "}
            </Link>{" "}
            <button className={"theme-toggle"} id={"themeToggle"}>
              {" "}
              <i className={"fas fa-sun"}></i> <span>{"Light"}</span>{" "}
            </button>{" "}
          </div>{" "}
          <div className={"auth-tabs"}>
            {" "}
            <button
              type={"button"}
              className={"auth-tab active"}
              id={"tabSignIn"}
            >
              {"Sign In"}
            </button>{" "}
            <button type={"button"} className={"auth-tab"} id={"tabSignUp"}>
              {"Sign Up"}
            </button>{" "}
          </div>{" "}
          <h1 className={"title"} id={"pageTitle"}>
            {"Welcome Back"}
          </h1>{" "}
          <p className={"subtitle"} id={"pageSubtitle"}>
            {"Enter your details to continue your journey."}
          </p>{" "}
          <form id={"authForm"}>
            {" "}
            <div
              className={"field"}
              id={"nameField"}
              style={{ display: "none" }}
            >
              {" "}
              <label htmlFor={"fullName"}>{"Full Name"}</label>{" "}
              <div className={"input-wrap"}>
                {" "}
                <i className={"fas fa-user"}></i>{" "}
                <input
                  type={"text"}
                  id={"fullName"}
                  name={"fullName"}
                  placeholder={"Your Name"}
                />{" "}
              </div>{" "}
            </div>{" "}
            <div className={"field"}>
              {" "}
              <label htmlFor={"email"}>{"Email"}</label>{" "}
              <div className={"input-wrap"}>
                {" "}
                <i className={"fas fa-envelope"}></i>{" "}
                <input
                  type={"email"}
                  id={"email"}
                  name={"email"}
                  placeholder={"you@example.com"}
                  required={true}
                />{" "}
              </div>{" "}
            </div>{" "}
            <div className={"field"}>
              {" "}
              <label htmlFor={"password"}>{"Password"}</label>{" "}
              <div className={"input-wrap"}>
                {" "}
                <i className={"fas fa-lock"}></i>{" "}
                <input
                  type={"password"}
                  id={"password"}
                  name={"password"}
                  placeholder={"••••••••"}
                  required={true}
                  style={{ paddingRight: "40px" }}
                />{" "}
                <i
                  className={"fas fa-eye"}
                  id={"togglePassword"}
                  style={{
                    position: "absolute",
                    left: "auto",
                    right: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    cursor: "pointer",
                    color: "var(--text-muted)",
                    pointerEvents: "auto",
                    zIndex: "5",
                  }}
                ></i>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"row-between"} id={"signInOptions"}>
              {" "}
              <label className={"remember"}>
                {" "}
                <input type={"checkbox"} id={"remember"} />
                {"\n            Remember me\n          "}
              </label>{" "}
              <a href={"#"} className={"link"} id={"forgotLink"}>
                {"Forgot password?"}
              </a>{" "}
            </div>{" "}
            <button type={"submit"} className={"btn-primary"} id={"submitBtn"}>
              {" "}
              <i className={"fas fa-arrow-right"}></i>
              {"\n          Sign In\n        "}
            </button>{" "}
            <button
              type={"button"}
              className={"btn-ghost"}
              id={"guestBtn"}
              style={{
                width: "100%",
                marginTop: "12px",
                border: "1px dashed var(--accent)",
              }}
            >
              {" "}
              <i className={"fas fa-user-secret"}></i>
              {" Try as Guest (Free Demo)\n        "}
            </button>{" "}
            <div className={"divider"}>{"or continue with"}</div>{" "}
            <div className={"social-row"}>
              {" "}
              <button
                type={"button"}
                className={"btn-ghost"}
                id={"googleBtn"}
                style={{
                  borderColor: "#dadce0",
                  color: "#3c4043",
                  fontWeight: "600",
                }}
              >
                {" "}
                <img
                  src={
                    "https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                  }
                  alt={"G"}
                  style={{ width: "18px", height: "18px" }}
                />
                {"\n            Sign in with Google\n          "}
              </button>{" "}
              <button type={"button"} className={"btn-ghost"} id={"githubBtn"}>
                {" "}
                <i className={"fab fa-github"}></i>
                {"\n            GitHub\n          "}
              </button>{" "}
            </div>{" "}
          </form>{" "}
        </div>{" "}
        <aside className={"side"}>
          {" "}
          <div>
            {" "}
            <div className={"side-pill"}>
              {" "}
              <i className={"fas fa-shield-heart"}></i>
              {"\n          Your data stays private\n        "}
            </div>{" "}
            <h2 className={"side-title"}>{"A safe place for your mind"}</h2>{" "}
            <p className={"side-text"}>
              {
                "\n          Your check‑ins, journals, and exercises are meant just for you. Sign in to sync progress across devices and\n          keep your routine steady.\n        "
              }
            </p>{" "}
          </div>{" "}
          <div className={"side-text"} style={{ fontSize: "0.8rem" }}>
            {
              "\n        Need immediate help? Reach out to trusted contacts or local helplines in your area.\n      "
            }
          </div>{" "}
          <div className={"bubble b1"}></div>{" "}
          <div className={"bubble b2"}></div>{" "}
          <div className={"bubble b3"}></div>{" "}
        </aside>{" "}
      </div>{" "}
      <div className={"toast"} id={"toast"}>
        {" "}
        <i className={"fas fa-circle-check"}></i>{" "}
        <span id={"toastMsg"}>{"Success!"}</span>{" "}
      </div>{" "}
      <Controllers scripts={scripts} />
    </>
  );
}
