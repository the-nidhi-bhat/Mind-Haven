"use client";
import { Controllers } from "../Controllers";
const scripts = ["/controllers/login-inline.js"];
export default function Page() {
  return (
    <>
      <title>{"Redirecting..."}</title>{" "}
      <p>
        {"Redirecting to "}
        <a href={"/sign-in"}>{"Sign In"}</a>
        {"..."}
      </p>{" "}
      <Controllers scripts={scripts} />
    </>
  );
}
