"use client";
import { useTheme } from "../useTheme";
export default function Page() {
  const { dark, toggle } = useTheme(false);
  return (
    <>
      <title>{"Counselors & Support | Mindful Haven"}</title>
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
      <link rel={"stylesheet"} href={"/counselors.css"} />{" "}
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
        <button className={"theme-toggle"} id="themeToggle" onClick={toggle}>
          <i className={dark ? "fas fa-moon" : "fas fa-sun"}></i>
          <span>{dark ? "Dark" : "Light"}</span>
        </button>{" "}
      </nav>{" "}
      <div className={"hero-container"}>
        {" "}
        <div className={"mindful-buddies"}></div>{" "}
        <div className={"affirmation-bubble"}>
          {" "}
          <p>
            {
              "💜 You're taking a brave step by seeking support. We're here for you!"
            }
          </p>{" "}
        </div>{" "}
        <div className={"hero-illustration"}>
          {" "}
          <svg
            className={"heart-svg"}
            viewBox={"0 0 100 100"}
            xmlns={"http://www.w3.org/2000/svg"}
          >
            {" "}
            <defs>
              {" "}
              <linearGradient
                id={"heartGrad"}
                x1={"0%"}
                y1={"0%"}
                x2={"100%"}
                y2={"100%"}
              >
                {" "}
                <stop
                  offset={"0%"}
                  style={{ stopColor: "#c9dcc4", stopOpacity: "1" }}
                ></stop>{" "}
                <stop
                  offset={"100%"}
                  style={{ stopColor: "#d4c5e8", stopOpacity: "1" }}
                ></stop>{" "}
              </linearGradient>{" "}
            </defs>{" "}
            <path
              d={
                "M50,85 C50,85 20,65 20,45 C20,30 30,25 40,30 C45,32 50,40 50,40 C50,40 55,32 60,30 C70,25 80,30 80,45 C80,65 50,85 50,85 Z"
              }
              fill={"url(#heartGrad)"}
              stroke={"#5a6b56"}
              strokeWidth={"2"}
            ></path>{" "}
            <circle
              cx={"35"}
              cy={"42"}
              r={"3"}
              fill={"#fff"}
              opacity={"0.6"}
            ></circle>{" "}
            <circle
              cx={"65"}
              cy={"42"}
              r={"3"}
              fill={"#fff"}
              opacity={"0.6"}
            ></circle>{" "}
          </svg>{" "}
        </div>{" "}
        <div className={"hero-text"}>
          {" "}
          <h1>{"Professional Support When You Need It"}</h1>{" "}
          <p>
            {
              "Connect with licensed therapists and counselors who care about your mental well-being."
            }
          </p>{" "}
          <p>
            {"Safe, confidential, and compassionate support available 24/7."}
          </p>{" "}
        </div>{" "}
      </div>{" "}
      <div className={"explore-section"}>
        {" "}
        <h2 className={"section-title"}>{"Support Resources"}</h2>{" "}
        <div className={"explore-grid"}>
          {" "}
          <div className={"explore-card"}>
            {" "}
            <div className={"card-icon"}>{"📞"}</div>{" "}
            <h3 className={"card-title"}>{"Crisis Helpline"}</h3>{" "}
            <p className={"card-desc"}>
              {"24/7 emergency support for immediate assistance"}
            </p>{" "}
            <a href={"/crisis"} className={"card-btn"}>
              {"Get Help Now"}
            </a>{" "}
          </div>{" "}
          <div className={"explore-card"}>
            {" "}
            <div className={"card-icon"}>{"💬"}</div>{" "}
            <h3 className={"card-title"}>{"Chat Support"}</h3>{" "}
            <p className={"card-desc"}>
              {"Anonymous text-based counseling sessions"}
            </p>{" "}
            <a href={"/chatbot"} className={"card-btn"}>
              {"Start Chat"}
            </a>{" "}
          </div>{" "}
          <div className={"explore-card"}>
            {" "}
            <div className={"card-icon"}>{"📚"}</div>{" "}
            <h3 className={"card-title"}>{"Resources"}</h3>{" "}
            <p className={"card-desc"}>
              {"Self-help guides and mental health information"}
            </p>{" "}
            <a href={"/journey"} className={"card-btn"}>
              {"Explore"}
            </a>{" "}
          </div>{" "}
        </div>{" "}
      </div>{" "}
      <div className={"counselors-section"}>
        {" "}
        <h2 className={"section-title"}>{"Available Counselors"}</h2>{" "}
        <div className={"counselors-list"}>
          {" "}
          <div className={"counselor-card"}>
            {" "}
            <div className={"counselor-header"}>
              {" "}
              <img
                src={
                  "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop"
                }
                alt={"Dr. Priya Sharma"}
                className={"counselor-avatar avatar-purple"}
              />{" "}
              <div className={"counselor-basic"}>
                {" "}
                <h3 className={"counselor-name"}>{"Dr. Priya Sharma"}</h3>{" "}
                <p className={"counselor-title"}>{"Clinical Psychologist"}</p>{" "}
                <div className={"rating"}>
                  {" "}
                  <i className={"fas fa-star star"}></i>{" "}
                  <span className={"review-count"}>{"(234 reviews)"}</span>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"info-badges"}>
              {" "}
              <div className={"info-badge badge-blue"}>
                {" "}
                <i className={"fas fa-graduation-cap"}></i>{" "}
                <span>{"10+ years"}</span>{" "}
              </div>{" "}
              <div className={"info-badge badge-green"}>
                {" "}
                <i className={"fas fa-calendar-check"}></i>{" "}
                <span>{"Available Today"}</span>{" "}
              </div>{" "}
            </div>{" "}
            <p className={"counselor-desc"}>
              {
                "\n          Specializes in stress management, anxiety, and cognitive behavioral therapy. Expert in helping individuals\n          cope with daily challenges.\n        "
              }
            </p>{" "}
            <div className={"languages"}>
              {" "}
              <i className={"fas fa-globe lang-icon"}></i>{" "}
              <span className={"lang-tag"}>{"English"}</span>{" "}
              <span className={"lang-tag"}>{"Hindi"}</span>{" "}
              <span className={"lang-tag"}>{"Marathi"}</span>{" "}
            </div>{" "}
            <div className={"counselor-footer"}>
              {" "}
              <div className={"session-fee"}>
                {" "}
                <span className={"fee-label"}>{"Session Fee"}</span>{" "}
                <div>
                  {" "}
                  <span className={"fee-amount"}>{"₹200"}</span>{" "}
                  <span className={"fee-per"}>{"/session"}</span>{" "}
                </div>{" "}
              </div>{" "}
              <button
                className={"book-btn"}
                onClick={() => {
                  alert(
                    "📅 Booking session with " +
                      "Dr. Priya Sharma" +
                      "!\n\nYou will be redirected to the booking page.",
                  );
                }}
              >
                {" "}
                <i className={"fas fa-calendar"}></i>
                {"\n            Book Now\n          "}
              </button>{" "}
            </div>{" "}
          </div>{" "}
          <div className={"counselor-card"}>
            {" "}
            <div className={"counselor-header"}>
              {" "}
              <img
                src={
                  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop"
                }
                alt={"Dr. Rajesh Kumar"}
                className={"counselor-avatar avatar-blue"}
              />{" "}
              <div className={"counselor-basic"}>
                {" "}
                <h3 className={"counselor-name"}>{"Dr. Rajesh Kumar"}</h3>{" "}
                <p className={"counselor-title"}>{"Mental Health Counselor"}</p>{" "}
                <div className={"rating"}>
                  {" "}
                  <i className={"fas fa-star star"}></i>{" "}
                  <span className={"review-count"}>{"(312 reviews)"}</span>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"info-badges"}>
              {" "}
              <div className={"info-badge badge-blue"}>
                {" "}
                <i className={"fas fa-graduation-cap"}></i>{" "}
                <span>{"15+ years"}</span>{" "}
              </div>{" "}
              <div className={"info-badge badge-yellow"}>
                {" "}
                <i className={"fas fa-calendar-check"}></i>{" "}
                <span>{"Available Tomorrow"}</span>{" "}
              </div>{" "}
            </div>{" "}
            <p className={"counselor-desc"}>
              {
                "\n          Expert in depression, work-related stress, and relationship counseling. Provides compassionate and\n          evidence-based support.\n        "
              }
            </p>{" "}
            <div className={"languages"}>
              {" "}
              <i className={"fas fa-globe lang-icon"}></i>{" "}
              <span className={"lang-tag"}>{"English"}</span>{" "}
              <span className={"lang-tag"}>{"Hindi"}</span>{" "}
              <span className={"lang-tag"}>{"Tamil"}</span>{" "}
            </div>{" "}
            <div className={"counselor-footer"}>
              {" "}
              <div className={"session-fee"}>
                {" "}
                <span className={"fee-label"}>{"Session Fee"}</span>{" "}
                <div>
                  {" "}
                  <span className={"fee-amount"}>{"₹250"}</span>{" "}
                  <span className={"fee-per"}>{"/session"}</span>{" "}
                </div>{" "}
              </div>{" "}
              <button
                className={"book-btn"}
                onClick={() => {
                  alert(
                    "📅 Booking session with " +
                      "Dr. Rajesh Kumar" +
                      "!\n\nYou will be redirected to the booking page.",
                  );
                }}
              >
                {" "}
                <i className={"fas fa-calendar"}></i>
                {"\n            Book Now\n          "}
              </button>{" "}
            </div>{" "}
          </div>{" "}
          <div className={"counselor-card"}>
            {" "}
            <div className={"counselor-header"}>
              {" "}
              <img
                src={
                  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop"
                }
                alt={"Dr. Ananya Patel"}
                className={"counselor-avatar avatar-green"}
              />{" "}
              <div className={"counselor-basic"}>
                {" "}
                <h3 className={"counselor-name"}>{"Dr. Ananya Patel"}</h3>{" "}
                <p className={"counselor-title"}>{"Family Therapist"}</p>{" "}
                <div className={"rating"}>
                  {" "}
                  <i className={"fas fa-star star"}></i>{" "}
                  <span className={"review-count"}>{"(189 reviews)"}</span>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"info-badges"}>
              {" "}
              <div className={"info-badge badge-blue"}>
                {" "}
                <i className={"fas fa-graduation-cap"}></i>{" "}
                <span>{"8+ years"}</span>{" "}
              </div>{" "}
              <div className={"info-badge badge-green"}>
                {" "}
                <i className={"fas fa-calendar-check"}></i>{" "}
                <span>{"Available Today"}</span>{" "}
              </div>{" "}
            </div>{" "}
            <p className={"counselor-desc"}>
              {
                "\n          Specializes in family dynamics, parenting support, and adolescent mental health. Creates a safe space for\n          healing and growth.\n        "
              }
            </p>{" "}
            <div className={"languages"}>
              {" "}
              <i className={"fas fa-globe lang-icon"}></i>{" "}
              <span className={"lang-tag"}>{"English"}</span>{" "}
              <span className={"lang-tag"}>{"Gujarati"}</span>{" "}
              <span className={"lang-tag"}>{"Hindi"}</span>{" "}
            </div>{" "}
            <div className={"counselor-footer"}>
              {" "}
              <div className={"session-fee"}>
                {" "}
                <span className={"fee-label"}>{"Session Fee"}</span>{" "}
                <div>
                  {" "}
                  <span className={"fee-amount"}>{"₹220"}</span>{" "}
                  <span className={"fee-per"}>{"/session"}</span>{" "}
                </div>{" "}
              </div>{" "}
              <button
                className={"book-btn"}
                onClick={() => {
                  alert(
                    "📅 Booking session with " +
                      "Dr. Ananya Patel" +
                      "!\n\nYou will be redirected to the booking page.",
                  );
                }}
              >
                {" "}
                <i className={"fas fa-calendar"}></i>
                {"\n            Book Now\n          "}
              </button>{" "}
            </div>{" "}
          </div>{" "}
          <div className={"counselor-card"}>
            {" "}
            <div className={"counselor-header"}>
              {" "}
              <img
                src={
                  "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop"
                }
                alt={"Dr. Arjun Mehta"}
                className={"counselor-avatar avatar-purple"}
              />{" "}
              <div className={"counselor-basic"}>
                {" "}
                <h3 className={"counselor-name"}>{"Dr. Arjun Mehta"}</h3>{" "}
                <p className={"counselor-title"}>{"Trauma Specialist"}</p>{" "}
                <div className={"rating"}>
                  {" "}
                  <i className={"fas fa-star star"}></i>{" "}
                  <span className={"review-count"}>{"(276 reviews)"}</span>{" "}
                </div>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"info-badges"}>
              {" "}
              <div className={"info-badge badge-blue"}>
                {" "}
                <i className={"fas fa-graduation-cap"}></i>{" "}
                <span>{"12+ years"}</span>{" "}
              </div>{" "}
              <div className={"info-badge badge-green"}>
                {" "}
                <i className={"fas fa-calendar-check"}></i>{" "}
                <span>{"Available Today"}</span>{" "}
              </div>{" "}
            </div>{" "}
            <p className={"counselor-desc"}>
              {
                "\n          Expert in PTSD, trauma recovery, and EMDR therapy. Helps individuals process difficult experiences and build\n          resilience.\n        "
              }
            </p>{" "}
            <div className={"languages"}>
              {" "}
              <i className={"fas fa-globe lang-icon"}></i>{" "}
              <span className={"lang-tag"}>{"English"}</span>{" "}
              <span className={"lang-tag"}>{"Hindi"}</span>{" "}
              <span className={"lang-tag"}>{"Punjabi"}</span>{" "}
            </div>{" "}
            <div className={"counselor-footer"}>
              {" "}
              <div className={"session-fee"}>
                {" "}
                <span className={"fee-label"}>{"Session Fee"}</span>{" "}
                <div>
                  {" "}
                  <span className={"fee-amount"}>{"₹300"}</span>{" "}
                  <span className={"fee-per"}>{"/session"}</span>{" "}
                </div>{" "}
              </div>{" "}
              <button
                className={"book-btn"}
                onClick={() => {
                  alert(
                    "📅 Booking session with " +
                      "Dr. Arjun Mehta" +
                      "!\n\nYou will be redirected to the booking page.",
                  );
                }}
              >
                {" "}
                <i className={"fas fa-calendar"}></i>
                {"\n            Book Now\n          "}
              </button>{" "}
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
