"use client";
import { Controllers, invoke } from "../Controllers";
const scripts = ["/controllers/auth.js", "/controllers/assessment-inline.js"];
export default function Page() {
  return (
    <>
      <title>{"Assessment | Mindful Haven"}</title>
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
      <link rel="stylesheet" href="/assessment-inline.css" />{" "}
      <nav>
        {" "}
        <div className={"logo"}>
          {" "}
          <i className={"fas fa-brain"}></i>
          {" Mindful Haven\n    "}
        </div>{" "}
        <ul className={"nav-center"}>
          {" "}
          <li>
            <a href={"/journey"}>{"Journey"}</a>
          </li>{" "}
          <li>
            <a href={"/journal"}>{"Journal"}</a>
          </li>{" "}
          <li>
            <a href={"/positivity"}>{"Positivity"}</a>
          </li>{" "}
        </ul>{" "}
        <div className={"nav-right"}>
          {" "}
          <a href={"/counselors"}>
            <i className={"fas fa-user-md"}></i>
            {" Support"}
          </a>{" "}
        </div>{" "}
      </nav>{" "}
      <section className={"hero-strip"}>
        {" "}
        <div className={"botanical-left"}></div>{" "}
        <div className={"botanical-right"}></div>{" "}
        <div className={"mindful-buddies"}></div>{" "}
        <div className={"affirmation-bubble"}>
          {" "}
          <p>{"✨ Be honest with yourself ✨"}</p>{" "}
        </div>{" "}
        <div className={"hero-inner"}>
          {" "}
          <div className={"hero-eyebrow"}>
            <i className={"fas fa-flask"}></i>
            {" Clinical assessment"}
          </div>{" "}
          <h1 className={"hero-title"}>{"Your Healing Assessment"}</h1>{" "}
          <p className={"hero-sub"}>
            {
              "Evidence-based screening using validated PHQ-9 and GAD-7 tools to build your personalized\n        healing plan."
            }
          </p>{" "}
        </div>{" "}
      </section>{" "}
      <div className={"emergency-modal"} id={"emergencyModal"}>
        {" "}
        <div className={"emergency-content"}>
          {" "}
          <div className={"emergency-icon"}>{"🆘"}</div>{" "}
          <div className={"emergency-title"}>{"You Are Not Alone"}</div>{" "}
          <div className={"emergency-text"}>
            {" "}
            <strong>{"Your safety matters."}</strong>
            {
              " Your responses indicate you may be experiencing difficult thoughts.\n        "
            }
            <br />
            <br />
            {
              "\n        We want to make sure you have access to immediate support if you need it:\n      "
            }
          </div>{" "}
          <div className={"helpline-grid"}>
            {" "}
            <div className={"helpline-card"}>
              {" "}
              <div className={"helpline-name"}>
                {"🚨 National Emergency Services"}
              </div>{" "}
              <div className={"helpline-number"}>
                <a href={"tel:112"}>{"112"}</a>
              </div>{" "}
              <div className={"helpline-details"}>
                {"24/7 • All India • Immediate Response"}
              </div>{" "}
            </div>{" "}
            <div className={"helpline-card"}>
              {" "}
              <div className={"helpline-name"}>
                {"💚 KIRAN Mental Health Helpline"}
              </div>{" "}
              <div className={"helpline-number"}>
                <a href={"tel:18005990019"}>{"1800-599-0019"}</a>
              </div>{" "}
              <div className={"helpline-details"}>
                {"24/7 • Government of India • Free • 13 Languages"}
              </div>{" "}
            </div>{" "}
            <div className={"helpline-card"}>
              {" "}
              <div className={"helpline-name"}>
                {"🤝 Vandrevala Foundation"}
              </div>{" "}
              <div className={"helpline-number"}>
                <a href={"tel:9999666555"}>{"9999-666-555"}</a>
              </div>{" "}
              <div className={"helpline-details"}>
                {"24/7 • Call/SMS/WhatsApp • Hindi, English, Gujarati"}
              </div>{" "}
            </div>{" "}
          </div>{" "}
          <div
            className={"emergency-text"}
            style={{ fontSize: "15px", marginBottom: "24px" }}
          >
            {" "}
            <strong>{"Choose what feels right for you:"}</strong>{" "}
          </div>{" "}
          <div className={"emergency-buttons"}>
            {" "}
            <a href={"sos.html"} className={"btn-emergency btn-crisis"}>
              {"🆘 I Need Emergency Help (SOS Page)"}
            </a>{" "}
            <a
              href={"Counselor.html"}
              className={"btn-emergency btn-counselor"}
            >
              {"💬 Find a Professional Counselor"}
            </a>{" "}
            <button
              className={"btn-emergency btn-continue-assessment"}
              onClick={() => {
                invoke("closeEmergencyModal");
              }}
            >
              {"Continue to My\n          Assessment"}
            </button>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <main className={"main"}>
        {" "}
        <div className={"main-inner"}>
          {" "}
          <div className={"progress-wrapper"}>
            {" "}
            <span id={"progressLabel"}>{"Welcome · 0%"}</span>{" "}
            <span id={"questionCounter"}></span>{" "}
          </div>{" "}
          <div className={"progress-bar"}>
            {" "}
            <div className={"progress-fill"} id={"progressFill"}></div>{" "}
          </div>{" "}
          <section className={"card"} id={"profileSection"}>
            {" "}
            <div className={"step-label"}>{"Personalization"}</div>{" "}
            <h2>{"Tell us about yourself"}</h2>{" "}
            <p className={"sub"}>
              {"Age band + profession help us design realistic routines."}
            </p>{" "}
            <div className={"field-row"}>
              {" "}
              <div className={"field"}>
                {" "}
                <label htmlFor={"ageBand"}>{"Age band"}</label>{" "}
                <select id={"ageBand"}>
                  {" "}
                  <option value={""}>{"Select age band"}</option>{" "}
                  <option value={"13-17"}>{"13–17"}</option>{" "}
                  <option value={"18-24"}>{"18–24"}</option>{" "}
                  <option value={"25-34"}>{"25–34"}</option>{" "}
                  <option value={"35-49"}>{"35–49"}</option>{" "}
                  <option value={"50+"}>{"50+"}</option>{" "}
                </select>{" "}
              </div>{" "}
              <div className={"field"}>
                {" "}
                <label htmlFor={"age"}>{"Age (optional)"}</label>{" "}
                <input
                  id={"age"}
                  type={"number"}
                  min={"13"}
                  max={"100"}
                  placeholder={"18"}
                />{" "}
              </div>{" "}
            </div>{" "}
            <div className={"field-row"}>
              {" "}
              <div className={"field"}>
                {" "}
                <label htmlFor={"profession"}>{"Profession"}</label>{" "}
                <select id={"profession"}>
                  {" "}
                  <option value={""}>{"Select your role"}</option>{" "}
                  <option value={"student"}>{"Student"}</option>{" "}
                  <option value={"working_professional"}>
                    {"Working professional"}
                  </option>{" "}
                  <option value={"homemaker"}>{"Homemaker"}</option>{" "}
                  <option value={"entrepreneur"}>{"Entrepreneur"}</option>{" "}
                  <option value={"healthcare"}>{"Healthcare worker"}</option>{" "}
                  <option value={"teacher"}>{"Teacher"}</option>{" "}
                  <option value={"other"}>{"Other"}</option>{" "}
                </select>{" "}
              </div>{" "}
            </div>{" "}
            <div id={"profileError"} className={"error"}>
              {"Please choose an age band and profession to continue."}
            </div>{" "}
            <div className={"footer-actions"}>
              {" "}
              <button
                className={"btn-secondary"}
                onClick={() => {
                  window.location.href = "/journey";
                }}
              >
                {"← Cancel"}
              </button>{" "}
              <button className={"btn-primary"} id={"profileNext"}>
                {"Begin Assessment "}
                <i className={"fas fa-arrow-right"}></i>
              </button>{" "}
            </div>{" "}
          </section>{" "}
          <section
            className={"card"}
            id={"questionContainer"}
            style={{ display: "none" }}
          >
            {" "}
          </section>{" "}
          <section
            className={"card"}
            id={"resultsSection"}
            style={{ display: "none" }}
          >
            {" "}
          </section>{" "}
        </div>{" "}
      </main>{" "}
      <Controllers scripts={scripts} />
    </>
  );
}
