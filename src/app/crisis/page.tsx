"use client";
import { Controllers } from "../Controllers";
const scripts = ["/controllers/crisis.js"];
export default function Page() {
  return (
    <>
      <title>{"Crisis Support - You're Not Alone | Mindful Haven"}</title>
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
      <link rel={"stylesheet"} href={"/crisis.css"} />{" "}
      <div className={"mobile-dial-banner"}>
        {" "}
        <a href={"tel:18005990019"} className={"mobile-dial-btn"}>
          {"📞 KIRAN"}
        </a>{" "}
        <a href={"tel:112"} className={"mobile-dial-btn"}>
          {"🚨 Emergency 112"}
        </a>{" "}
      </div>{" "}
      <div className={"top-bar"}>
        {" "}
        <a href={"/journey"} className={"back-btn"}>
          {" "}
          <i className={"fas fa-arrow-left"}></i>
          {" Back to Journey\n    "}
        </a>{" "}
      </div>{" "}
      <section className={"hero"}>
        {" "}
        <div className={"botanical-left"}></div>{" "}
        <div className={"botanical-right"}></div>{" "}
        <div className={"hero-icon"}>{"💚"}</div> <h1>{"You Are Not Alone"}</h1>{" "}
        <p className={"hero-subtitle"}>
          {
            "\n      If you're in crisis or having thoughts of self-harm, help is available right now.\n      You deserve support, and there are people ready to listen—24 hours a day, 7 days a week.\n    "
          }
        </p>{" "}
        <div className={"hero-cta-group"}>
          {" "}
          <a href={"tel:18005990019"} className={"hero-cta"}>
            {" "}
            <i className={"fas fa-phone-alt"}></i>
            {" Call KIRAN (Free)\n      "}
          </a>{" "}
          <a href={"tel:112"} className={"hero-cta secondary"}>
            {" "}
            <i className={"fas fa-ambulance"}></i>
            {" Emergency 112\n      "}
          </a>{" "}
        </div>{" "}
        <div className={"breathing-card"}>
          {" "}
          <div
            className={"breathing-circle"}
            onClick={() => {
              alert(
                "Breathe with the circle:\n• Inhale (4 seconds)\n• Hold (7 seconds)\n• Exhale (8 seconds)\n\nRepeat 3-5 times",
              );
            }}
          >
            {"\n        Breathe\n      "}
          </div>{" "}
          <div className={"breathing-instructions"}>
            {"Take a moment to breathe"}
          </div>{" "}
          <div className={"breathing-desc"}>
            {
              "\n        Watch the circle expand and contract. Breathe in slowly as it grows,\n        hold briefly, then exhale as it shrinks. This can help calm your nervous system.\n      "
            }
          </div>{" "}
        </div>{" "}
      </section>{" "}
      <main className={"main"}>
        {" "}
        <section className={"section"}>
          {" "}
          <div className={"section-label"}>
            {" "}
            <i
              className={"fas fa-circle"}
              style={{ color: "var(--crisis-red)", fontSize: "0.6rem" }}
            ></i>
            {"\n        Immediate Support · Available 24/7\n      "}
          </div>{" "}
          <h2>{"National Crisis Helplines"}</h2>{" "}
          <p className={"section-intro"}>
            {
              "Free, confidential support from trained mental health professionals. You can call or text\n        anytime."
            }
          </p>{" "}
          <div className={"crisis-grid"}>
            {" "}
            <div className={"crisis-card"}>
              {" "}
              <div className={"crisis-card-header"}>
                {" "}
                <div className={"crisis-icon"}>{"💚"}</div>{" "}
                <h3>{"KIRAN Helpline"}</h3>{" "}
              </div>{" "}
              <div className={"crisis-number"}>
                {" "}
                <a href={"tel:18005990019"}>{"1800-599-0019"}</a>{" "}
              </div>{" "}
              <div className={"crisis-details"}>
                {" "}
                <strong>{"Government of India"}</strong>
                {
                  " official mental health helpline. Free counseling, crisis intervention,\n            and referrals to mental health services.\n          "
                }
              </div>{" "}
              <div className={"crisis-languages"}>
                {
                  "\n            📞 Available in 13 languages including Hindi, English, Tamil, Telugu, Marathi, Gujarati, Punjabi, Kannada,\n            Bengali, Malayalam\n          "
                }
              </div>{" "}
              <a href={"tel:18005990019"} className={"call-btn"}>
                {" "}
                <i className={"fas fa-phone-alt"}></i>
                {" Call Now (Toll-Free)\n          "}
              </a>{" "}
              <div className={"text-option"}>
                {" "}
                <i className={"fas fa-comment"}></i>
                {"\n            Prefer text? SMS available\n          "}
              </div>{" "}
            </div>{" "}
            <div className={"crisis-card"}>
              {" "}
              <div className={"crisis-card-header"}>
                {" "}
                <div className={"crisis-icon"}>{"🚨"}</div>{" "}
                <h3>{"Emergency Services"}</h3>{" "}
              </div>{" "}
              <div className={"crisis-number"}>
                {" "}
                <a href={"tel:112"}>{"112"}</a>{" "}
              </div>{" "}
              <div className={"crisis-details"}>
                {" "}
                <strong>{"National Emergency Number"}</strong>
                {
                  " for immediate police, ambulance, or fire services. Call if you're\n            in immediate danger or need urgent medical help.\n          "
                }
              </div>{" "}
              <div className={"crisis-languages"}>
                {
                  "\n            ⚡ Immediate response · GPS-enabled location tracking\n          "
                }
              </div>{" "}
              <a href={"tel:112"} className={"call-btn"}>
                {" "}
                <i className={"fas fa-phone-alt"}></i>
                {" Call 112 Emergency\n          "}
              </a>{" "}
            </div>{" "}
            <div className={"crisis-card"}>
              {" "}
              <div className={"crisis-card-header"}>
                {" "}
                <div className={"crisis-icon"}>{"🤝"}</div>{" "}
                <h3>{"Vandrevala Foundation"}</h3>{" "}
              </div>{" "}
              <div className={"crisis-number"}>
                {" "}
                <a href={"tel:9999666555"}>{"9999-666-555"}</a>{" "}
              </div>{" "}
              <div className={"crisis-details"}>
                {" "}
                <strong>{"24/7 Crisis Support"}</strong>
                {
                  " via call, SMS, or WhatsApp. Professional counseling for depression,\n            anxiety, and mental health concerns.\n          "
                }
              </div>{" "}
              <div className={"crisis-languages"}>
                {
                  "\n            💬 Call, SMS, or WhatsApp · Hindi, English, Gujarati\n          "
                }
              </div>{" "}
              <a href={"tel:9999666555"} className={"call-btn"}>
                {" "}
                <i className={"fas fa-phone-alt"}></i>
                {" Call Vandrevala\n          "}
              </a>{" "}
              <div className={"text-option"}>
                {" "}
                <i className={"fab fa-whatsapp"}></i>
                {"\n            WhatsApp: "}
                <a href={"https://wa.me/919999666555"}>{"9999-666-555"}</a>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"crisis-card"}>
              {" "}
              <div className={"crisis-card-header"}>
                {" "}
                <div className={"crisis-icon"}>{"🏥"}</div>{" "}
                <h3>{"Tele-MANAS"}</h3>{" "}
              </div>{" "}
              <div className={"crisis-number"}>
                {" "}
                <a href={"tel:14416"}>{"14416"}</a>{" "}
              </div>{" "}
              <div className={"crisis-details"}>
                {" "}
                <strong>{"Government Initiative"}</strong>
                {
                  " connecting you with state-specific trained counselors. Free mental\n            health support and referrals across India.\n          "
                }
              </div>{" "}
              <div className={"crisis-languages"}>
                {
                  "\n            📱 Available in English + 20 regional languages\n          "
                }
              </div>{" "}
              <a href={"tel:14416"} className={"call-btn"}>
                {" "}
                <i className={"fas fa-phone-alt"}></i>
                {" Call Tele-MANAS\n          "}
              </a>{" "}
            </div>{" "}
            <div className={"crisis-card"}>
              {" "}
              <div className={"crisis-card-header"}>
                {" "}
                <div className={"crisis-icon"}>{"⚕️"}</div>{" "}
                <h3>{"Fortis Helpline"}</h3>{" "}
              </div>{" "}
              <div className={"crisis-number"}>
                {" "}
                <a href={"tel:918376804102"}>{"+91-8376804102"}</a>{" "}
              </div>{" "}
              <div className={"crisis-details"}>
                {" "}
                <strong>{"24/7 Mental Health Support"}</strong>
                {
                  " by expert psychologists from Fortis Healthcare. Crisis\n            intervention and professional guidance.\n          "
                }
              </div>{" "}
              <div className={"crisis-languages"}>
                {
                  "\n            🌐 Multilingual support · Expert clinical team\n          "
                }
              </div>{" "}
              <a href={"tel:918376804102"} className={"call-btn"}>
                {" "}
                <i className={"fas fa-phone-alt"}></i>
                {" Call Fortis\n          "}
              </a>{" "}
            </div>{" "}
            <div className={"crisis-card"}>
              {" "}
              <div className={"crisis-card-header"}>
                {" "}
                <div className={"crisis-icon"}>{"💙"}</div>{" "}
                <h3>{"Mpower Minds"}</h3>{" "}
              </div>{" "}
              <div className={"crisis-number"}>
                {" "}
                <a href={"tel:18001208200"}>{"1800-120-8200"}</a>{" "}
              </div>{" "}
              <div className={"crisis-details"}>
                {" "}
                <strong>{"Free 24/7 Counseling"}</strong>
                {
                  " for depression, anxiety, and mental health concerns. Partnership with\n            Mumbai BMC.\n          "
                }
              </div>{" "}
              <div className={"crisis-languages"}>
                {
                  "\n            🆓 Toll-free · Confidential support\n          "
                }
              </div>{" "}
              <a href={"tel:18001208200"} className={"call-btn"}>
                {" "}
                <i className={"fas fa-phone-alt"}></i>
                {" Call Mpower\n          "}
              </a>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className={"section"}>
          {" "}
          <div className={"section-label"}>
            {" "}
            <i className={"fas fa-map-marker-alt"}></i>
            {"\n        City-Specific Support\n      "}
          </div>{" "}
          <h2>{"Regional Crisis Helplines"}</h2>{" "}
          <p className={"section-intro"}>
            {
              "Local organizations providing culturally-sensitive support in your area."
            }
          </p>{" "}
          <div className={"regional-grid"}>
            {" "}
            <div className={"regional-card"}>
              {" "}
              <div className={"regional-city"}>{"Mumbai"}</div>{" "}
              <div className={"regional-name"}>{"AASRA"}</div>{" "}
              <div className={"regional-number"}>
                <a href={"tel:9820466726"}>{"98204-66726"}</a>
              </div>{" "}
              <div className={"regional-hours"}>
                {"24/7 · Hindi, English, Marathi"}
              </div>{" "}
            </div>{" "}
            <div className={"regional-card"}>
              {" "}
              <div className={"regional-city"}>{"Chennai"}</div>{" "}
              <div className={"regional-name"}>{"Jeevan Helpline"}</div>{" "}
              <div className={"regional-number"}>
                <a href={"tel:04426564444"}>{"044-2656-4444"}</a>
              </div>{" "}
              <div className={"regional-hours"}>
                {"24/7 · Tamil, English"}
              </div>{" "}
            </div>{" "}
            <div className={"regional-card"}>
              {" "}
              <div className={"regional-city"}>{"Mumbai"}</div>{" "}
              <div className={"regional-name"}>{"iCall (TISS)"}</div>{" "}
              <div className={"regional-number"}>
                <a href={"tel:02225521111"}>{"022-2552-1111"}</a>
              </div>{" "}
              <div className={"regional-hours"}>{"Mon-Sat 8AM-10PM"}</div>{" "}
            </div>{" "}
            <div className={"regional-card"}>
              {" "}
              <div className={"regional-city"}>{"Hyderabad"}</div>{" "}
              <div className={"regional-name"}>{"1Life"}</div>{" "}
              <div className={"regional-number"}>
                <a href={"tel:7893078930"}>{"78930-78930"}</a>
              </div>{" "}
              <div className={"regional-hours"}>
                {"24/7 · Telugu, English"}
              </div>{" "}
            </div>{" "}
            <div className={"regional-card"}>
              {" "}
              <div className={"regional-city"}>{"Bangalore"}</div>{" "}
              <div className={"regional-name"}>{"SAHAI"}</div>{" "}
              <div className={"regional-number"}>
                <a href={"tel:08025497777"}>{"080-2549-7777"}</a>
              </div>{" "}
              <div className={"regional-hours"}>
                {"Daily · Kannada, English"}
              </div>{" "}
            </div>{" "}
            <div className={"regional-card"}>
              {" "}
              <div className={"regional-city"}>{"Bangalore"}</div>{" "}
              <div className={"regional-name"}>{"Connecting India"}</div>{" "}
              <div className={"regional-number"}>
                <a href={"tel:9922001122"}>{"9922-001-122"}</a>
              </div>{" "}
              <div className={"regional-hours"}>
                {"24/7 · Multiple languages"}
              </div>{" "}
            </div>{" "}
            <div className={"regional-card"}>
              {" "}
              <div className={"regional-city"}>{"Kochi"}</div>{" "}
              <div className={"regional-name"}>{"Maithri"}</div>{" "}
              <div className={"regional-number"}>
                <a href={"tel:914842540530"}>{"0484-2540530"}</a>
              </div>{" "}
              <div className={"regional-hours"}>
                {"Daily · Malayalam, English"}
              </div>{" "}
            </div>{" "}
            <div className={"regional-card"}>
              {" "}
              <div className={"regional-city"}>{"Delhi"}</div>{" "}
              <div className={"regional-name"}>{"Sumaitri"}</div>{" "}
              <div className={"regional-number"}>
                <a href={"tel:01123389090"}>{"011-2338-9090"}</a>
              </div>{" "}
              <div className={"regional-hours"}>
                {"2PM-10PM · Hindi, English"}
              </div>{" "}
            </div>{" "}
            <div className={"regional-card"}>
              {" "}
              <div className={"regional-city"}>{"Kolkata"}</div>{" "}
              <div className={"regional-name"}>{"SERVE"}</div>{" "}
              <div className={"regional-number"}>
                <a href={"tel:9830785060"}>{"9830-785-060"}</a>
              </div>{" "}
              <div className={"regional-hours"}>
                {"Daily · Bengali, English"}
              </div>{" "}
            </div>{" "}
            <div className={"regional-card"}>
              {" "}
              <div className={"regional-city"}>{"Nagpur"}</div>{" "}
              <div className={"regional-name"}>{"Suicide Prevention"}</div>{" "}
              <div className={"regional-number"}>
                <a href={"tel:8888817666"}>{"8888-817-666"}</a>
              </div>{" "}
              <div className={"regional-hours"}>
                {"24/7 · Marathi, Hindi"}
              </div>{" "}
            </div>{" "}
            <div className={"regional-card"}>
              {" "}
              <div className={"regional-city"}>{"Goa"}</div>{" "}
              <div className={"regional-name"}>{"COOJ"}</div>{" "}
              <div className={"regional-number"}>
                <a href={"tel:9822562522"}>{"9822-562-522"}</a>
              </div>{" "}
              <div className={"regional-hours"}>
                {"Daily · Konkani, English"}
              </div>{" "}
            </div>{" "}
            <div className={"regional-card"}>
              {" "}
              <div className={"regional-city"}>{"Kerala"}</div>{" "}
              <div className={"regional-name"}>{"THANAL"}</div>{" "}
              <div className={"regional-number"}>
                <a href={"tel:04952371100"}>{"0495-237-1100"}</a>
              </div>{" "}
              <div className={"regional-hours"}>{"Daily · Malayalam"}</div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className={"section"}>
          {" "}
          <div className={"section-label"}>
            {" "}
            <i className={"fas fa-shield-alt"}></i>
            {"\n        Right Now · Immediate Actions\n      "}
          </div>{" "}
          <h2>{"Crisis Safety Plan"}</h2>{" "}
          <p className={"section-intro"}>
            {
              "If you're experiencing a mental health crisis, follow these steps to keep yourself safe.\n      "
            }
          </p>{" "}
          <div className={"safety-steps"}>
            {" "}
            <div className={"safety-step"}>
              {" "}
              <div className={"step-number"}>{"1"}</div>{" "}
              <div className={"step-content"}>
                {" "}
                <h4>{"Remove immediate danger"}</h4>{" "}
                <p>
                  {
                    "Move away from any means of self-harm. Put physical distance between you and anything that could be\n              dangerous. Go to a safe, comfortable space."
                  }
                </p>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"safety-step"}>
              {" "}
              <div className={"step-number"}>{"2"}</div>{" "}
              <div className={"step-content"}>
                {" "}
                <h4>{"Call a crisis helpline immediately"}</h4>{" "}
                <p>
                  {
                    "Dial 1800-599-0019 (KIRAN), 9999-666-555 (Vandrevala), or 112 (Emergency). Trained professionals are\n              available 24/7 to help you through this moment."
                  }
                </p>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"safety-step"}>
              {" "}
              <div className={"step-number"}>{"3"}</div>{" "}
              <div className={"step-content"}>
                {" "}
                <h4>{"Contact someone you trust"}</h4>{" "}
                <p>
                  {
                    "Call or message a family member, friend, teacher, or counselor. Don't face this alone—let someone know\n              how you're feeling right now."
                  }
                </p>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"safety-step"}>
              {" "}
              <div className={"step-number"}>{"4"}</div>{" "}
              <div className={"step-content"}>
                {" "}
                <h4>{"Go to a safe environment"}</h4>{" "}
                <p>
                  {
                    "Move to a public place, be with others, or go to the nearest hospital emergency department. Being around\n              people can help you feel safer."
                  }
                </p>{" "}
              </div>{" "}
            </div>{" "}
            <div className={"safety-step"}>
              {" "}
              <div className={"step-number"}>{"5"}</div>{" "}
              <div className={"step-content"}>
                {" "}
                <h4>{"Use grounding techniques"}</h4>{" "}
                <p>
                  {
                    "Try the 5-4-3-2-1 method: Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste.\n              This helps bring you back to the present moment."
                  }
                </p>{" "}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className={"section"}>
          {" "}
          <div className={"section-label"}>
            {" "}
            <i className={"fas fa-exclamation-triangle"}></i>
            {"\n        Recognition\n      "}
          </div>{" "}
          <h2>{"When to Seek Immediate Help"}</h2>{" "}
          <p className={"section-intro"}>
            {
              "Reach out for professional support if you or someone you know is experiencing any of\n        these warning signs:"
            }
          </p>{" "}
          <div className={"warning-list"}>
            {" "}
            <div className={"warning-item"}>
              {" "}
              <i className={"fas fa-exclamation-triangle"}></i>{" "}
              <span>{"Thoughts of suicide or self-harm"}</span>{" "}
            </div>{" "}
            <div className={"warning-item"}>
              {" "}
              <i className={"fas fa-exclamation-triangle"}></i>{" "}
              <span>
                {"Making plans to end your life or researching methods"}
              </span>{" "}
            </div>{" "}
            <div className={"warning-item"}>
              {" "}
              <i className={"fas fa-exclamation-triangle"}></i>{" "}
              <span>
                {"Feeling trapped, hopeless, or like there's no way out"}
              </span>{" "}
            </div>{" "}
            <div className={"warning-item"}>
              {" "}
              <i className={"fas fa-exclamation-triangle"}></i>{" "}
              <span>
                {
                  "Severe anxiety, panic attacks, or overwhelming emotional pain"
                }
              </span>{" "}
            </div>{" "}
            <div className={"warning-item"}>
              {" "}
              <i className={"fas fa-exclamation-triangle"}></i>{" "}
              <span>
                {
                  "Sudden withdrawal from friends, family, or activities you once enjoyed"
                }
              </span>{" "}
            </div>{" "}
            <div className={"warning-item"}>
              {" "}
              <i className={"fas fa-exclamation-triangle"}></i>{" "}
              <span>{"Dramatic mood swings or personality changes"}</span>{" "}
            </div>{" "}
            <div className={"warning-item"}>
              {" "}
              <i className={"fas fa-exclamation-triangle"}></i>{" "}
              <span>
                {"Giving away belongings or saying goodbye in unusual ways"}
              </span>{" "}
            </div>{" "}
            <div className={"warning-item"}>
              {" "}
              <i className={"fas fa-exclamation-triangle"}></i>{" "}
              <span>{"Increased substance use or reckless behavior"}</span>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className={"section"}>
          {" "}
          <div className={"section-label"}>
            {" "}
            <i className={"fas fa-spa"}></i>
            {"\n        Self-Care · Distraction Techniques\n      "}
          </div>{" "}
          <h2>{"Immediate Coping Strategies"}</h2>{" "}
          <p className={"section-intro"}>
            {
              "These techniques can help manage intense emotions while you reach out for support. Try\n        what feels right for you."
            }
          </p>{" "}
          <div className={"coping-grid"}>
            {" "}
            <div className={"coping-card"}>
              {" "}
              <div className={"coping-icon"}>{"🌬️"}</div>{" "}
              <div className={"coping-title"}>{"Deep Breathing"}</div>{" "}
              <div className={"coping-desc"}>
                {"4-7-8 technique: Breathe in 4s, hold 7s, exhale 8s"}
              </div>{" "}
            </div>{" "}
            <div className={"coping-card"}>
              {" "}
              <div className={"coping-icon"}>{"🚶"}</div>{" "}
              <div className={"coping-title"}>{"Move Your Body"}</div>{" "}
              <div className={"coping-desc"}>
                {"Walk, stretch, or do light exercise to release tension"}
              </div>{" "}
            </div>{" "}
            <div className={"coping-card"}>
              {" "}
              <div className={"coping-icon"}>{"❄️"}</div>{" "}
              <div className={"coping-title"}>{"Cold Water"}</div>{" "}
              <div className={"coping-desc"}>
                {"Splash face or hold ice cube to reset nervous system"}
              </div>{" "}
            </div>{" "}
            <div className={"coping-card"}>
              {" "}
              <div className={"coping-icon"}>{"📝"}</div>{" "}
              <div className={"coping-title"}>{"Write It Out"}</div>{" "}
              <div className={"coping-desc"}>
                {"Journal your feelings without judgment"}
              </div>{" "}
            </div>{" "}
            <div className={"coping-card"}>
              {" "}
              <div className={"coping-icon"}>{"🎵"}</div>{" "}
              <div className={"coping-title"}>{"Calming Music"}</div>{" "}
              <div className={"coping-desc"}>
                {"Listen to soothing sounds or favorite songs"}
              </div>{" "}
            </div>{" "}
            <div className={"coping-card"}>
              {" "}
              <div className={"coping-icon"}>{"🧩"}</div>{" "}
              <div className={"coping-title"}>{"Distraction"}</div>{" "}
              <div className={"coping-desc"}>
                {"Puzzle, game, or mindful activity to shift focus"}
              </div>{" "}
            </div>{" "}
            <div className={"coping-card"}>
              {" "}
              <div className={"coping-icon"}>{"☕"}</div>{" "}
              <div className={"coping-title"}>{"Comfort Ritual"}</div>{" "}
              <div className={"coping-desc"}>
                {"Tea, warm blanket, favorite comfort item"}
              </div>{" "}
            </div>{" "}
            <div className={"coping-card"}>
              {" "}
              <div className={"coping-icon"}>{"🐾"}</div>{" "}
              <div className={"coping-title"}>{"Pet/Nature"}</div>{" "}
              <div className={"coping-desc"}>
                {"Spend time with animals or outdoors"}
              </div>{" "}
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className={"section"}>
          {" "}
          <div className={"section-label"}>
            {" "}
            <i className={"fas fa-question-circle"}></i>
            {"\n        Common Concerns\n      "}
          </div>{" "}
          <h2>{"Frequently Asked Questions"}</h2>{" "}
          <p className={"section-intro"}>
            {"Answers to questions you might have about reaching out for help."}
          </p>{" "}
          <div
            className={"faq-item"}
            onClick={(event) => {
              event.currentTarget.classList.toggle("active");
            }}
          >
            {" "}
            <div className={"faq-question"}>
              {
                "\n          Is calling a helpline really confidential?\n          "
              }
              <i className={"fas fa-chevron-down"}></i>{" "}
            </div>{" "}
            <div className={"faq-answer"}>
              {
                "\n          Yes, all crisis helplines maintain strict confidentiality. Your call is private, and counselors will not share\n          your information unless you're in immediate danger and need emergency services. You can also choose to remain\n          anonymous.\n        "
              }
            </div>{" "}
          </div>{" "}
          <div
            className={"faq-item"}
            onClick={(event) => {
              event.currentTarget.classList.toggle("active");
            }}
          >
            {" "}
            <div className={"faq-question"}>
              {
                '\n          What if I\'m not sure if my situation is "serious enough"?\n          '
              }
              <i className={"fas fa-chevron-down"}></i>{" "}
            </div>{" "}
            <div className={"faq-answer"}>
              {
                "\n          If you're struggling, that's serious enough. Crisis helplines are here for anyone experiencing distress, not\n          just those in immediate danger. Counselors are trained to help with a wide range of concerns, from acute\n          crisis to emotional support.\n        "
              }
            </div>{" "}
          </div>{" "}
          <div
            className={"faq-item"}
            onClick={(event) => {
              event.currentTarget.classList.toggle("active");
            }}
          >
            {" "}
            <div className={"faq-question"}>
              {
                "\n          What happens when I call a crisis helpline?\n          "
              }
              <i className={"fas fa-chevron-down"}></i>{" "}
            </div>{" "}
            <div className={"faq-answer"}>
              {
                "\n          A trained counselor will answer and listen to what you're going through without judgment. They'll help you\n          work through your feelings, develop a safety plan, and connect you with additional resources if needed. The\n          conversation is led by you—share what you're comfortable with.\n        "
              }
            </div>{" "}
          </div>{" "}
          <div
            className={"faq-item"}
            onClick={(event) => {
              event.currentTarget.classList.toggle("active");
            }}
          >
            {" "}
            <div className={"faq-question"}>
              {
                "\n          Can I text or WhatsApp instead of calling?\n          "
              }
              <i className={"fas fa-chevron-down"}></i>{" "}
            </div>{" "}
            <div className={"faq-answer"}>
              {
                "\n          Yes! Vandrevala Foundation (9999-666-555) accepts calls, SMS, and WhatsApp. KIRAN (1800-599-0019) also has\n          text options. If you're more comfortable texting, that's a completely valid way to reach out.\n        "
              }
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className={"section"}>
          {" "}
          <div className={"section-label"}>
            {" "}
            <i className={"fas fa-link"}></i>
            {"\n        Additional Resources\n      "}
          </div>{" "}
          <h2>{"Continue Your Healing Journey"}</h2>{" "}
          <p className={"section-intro"}>
            {
              "Connect with ongoing support and resources for long-term wellbeing."
            }
          </p>{" "}
          <div className={"action-buttons"}>
            {" "}
            <a href={"/counselors"} className={"action-btn primary"}>
              {" "}
              <i className={"fas fa-user-md"}></i>
              {" Find a Counselor\n        "}
            </a>{" "}
            <a href={"/journey"} className={"action-btn secondary"}>
              {" "}
              <i className={"fas fa-heart"}></i>
              {" Return to Journey\n        "}
            </a>{" "}
            <a href={"/journal"} className={"action-btn secondary"}>
              {" "}
              <i className={"fas fa-book"}></i>
              {" Journal Your Feelings\n        "}
            </a>{" "}
            <a href={"/mood-tracker"} className={"action-btn secondary"}>
              {" "}
              <i className={"fas fa-smile"}></i>
              {" Track Your Mood\n        "}
            </a>{" "}
          </div>{" "}
        </section>{" "}
        <div className={"reassurance"}>
          {" "}
          <h3>{"💚 You Matter. You Are Valued. You Are Not Alone."}</h3>{" "}
          <p>
            {
              "\n        This feeling is temporary, even though it doesn't feel that way right now.\n        You've taken a brave step by coming here. Help is available, recovery is possible,\n        and you deserve support. Your life has value, your pain is real, and reaching out\n        is a sign of strength—not weakness. This moment will pass. Please stay.\n      "
            }
          </p>{" "}
        </div>{" "}
      </main>{" "}
      <div className={"crisis-sticky-banner"}>
        {" "}
        <div className={"crisis-sticky-content"}>
          {" "}
          <span className={"crisis-sticky-text"}>
            {"🆘 In Crisis? Help is available 24/7"}
          </span>{" "}
        </div>{" "}
        <div className={"crisis-sticky-buttons"}>
          {" "}
          <a href={"tel:18005990019"} className={"crisis-call-btn"}>
            {" "}
            <i className={"fas fa-phone-alt"}></i>
            {" 1800-599-0019\n      "}
          </a>{" "}
          <a
            href={"tel:112"}
            className={"crisis-call-btn"}
            style={{ background: "#10b981", color: "white" }}
          >
            {" "}
            <i className={"fas fa-ambulance"}></i>
            {" 112\n      "}
          </a>{" "}
        </div>{" "}
      </div>{" "}
      <Controllers scripts={scripts} />
    </>
  );
}
