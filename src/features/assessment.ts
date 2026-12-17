import { element } from "../lib/session";
import { currentRecords } from "../lib/session";
export function mount() {
  const records = currentRecords();

  // === CLINICAL QUESTIONS (PHQ-9 + GAD-7 + extras) ===
  const clinicalQuestions = [
    // PHQ-9 Depression (Questions 1-9)
    {
      id: 1,
      text: "Little interest or pleasure in doing things",
      category: "depression",
      critical: false,
    },
    {
      id: 2,
      text: "Feeling down, depressed, or hopeless",
      category: "depression",
      critical: false,
    },
    {
      id: 3,
      text: "Trouble falling or staying asleep, or sleeping too much",
      category: "depression",
      critical: false,
    },
    {
      id: 4,
      text: "Feeling tired or having little energy",
      category: "depression",
      critical: false,
    },
    {
      id: 5,
      text: "Poor appetite or overeating",
      category: "depression",
      critical: false,
    },
    {
      id: 6,
      text: "Feeling bad about yourself — or that you are a failure or have let yourself or your family down",
      category: "self_worth",
      critical: false,
    },
    {
      id: 7,
      text: "Trouble concentrating on things, such as reading the newspaper or watching television",
      category: "depression",
      critical: false,
    },
    {
      id: 8,
      text: "Moving or speaking so slowly that other people could have noticed. Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual",
      category: "depression",
      critical: false,
    },
    {
      id: 9,
      text: "⚠️ Thoughts that you would be better off dead, or of hurting yourself in some way",
      category: "suicide_risk",
      critical: true,
    },

    // GAD-7 Anxiety (Questions 10-16)
    {
      id: 10,
      text: "Feeling nervous, anxious, or on edge",
      category: "anxiety",
      critical: false,
    },
    {
      id: 11,
      text: "Not being able to stop or control worrying",
      category: "anxiety",
      critical: false,
    },
    {
      id: 12,
      text: "Worrying too much about different things",
      category: "anxiety",
      critical: false,
    },
    { id: 13, text: "Trouble relaxing", category: "anxiety", critical: false },
    {
      id: 14,
      text: "Being so restless that it is hard to sit still",
      category: "anxiety",
      critical: false,
    },
    {
      id: 15,
      text: "Becoming easily annoyed or irritable",
      category: "anxiety",
      critical: false,
    },
    {
      id: 16,
      text: "Feeling afraid, as if something awful might happen",
      category: "anxiety",
      critical: false,
    },

    // Additional screening questions
    {
      id: 17,
      text: "How difficult have these problems made it for you to do your work, take care of things at home, or get along with other people?",
      category: "functional_impairment",
      critical: false,
    },
    {
      id: 18,
      text: "Experiencing unwanted memories, nightmares, or flashbacks of a traumatic or very stressful experience",
      category: "trauma",
      critical: false,
    },
    {
      id: 19,
      text: "Have you experienced the death of someone close to you or a major relationship breakup in the past year?",
      category: "grief_loss",
      critical: false,
    },
    {
      id: 20,
      text: "Feeling lonely or socially isolated from others",
      category: "loneliness",
      critical: false,
    },
  ];

  const optionsPHQ = [
    { v: "0", t: "Not at all" },
    { v: "1", t: "Several days" },
    { v: "2", t: "More than half the days" },
    { v: "3", t: "Nearly every day" },
  ];

  let currentQuestion = 0;
  const answers: Record<string, number> = {};
  let profession = "";
  let ageBand = "";
  let age: number | null = null;
  const categoryScores: Record<string, number> = {
    depression: 0,
    anxiety: 0,
    suicide_risk: 0,
    self_worth: 0,
    functional_impairment: 0,
    trauma: 0,
    grief_loss: 0,
    loneliness: 0,
  };

  const SAVE_KEY = "mh_assessment_state";

  function saveState() {
    const state = { currentQuestion, answers, profession, ageBand, age };
    records.setItem(SAVE_KEY, JSON.stringify(state));
  }

  function loadState() {
    try {
      const raw = records.getItem(SAVE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function clearState() {
    records.removeItem(SAVE_KEY);
  }

  // Profile section
  element<HTMLButtonElement>("profileNext").addEventListener("click", () => {
    ageBand = element<HTMLSelectElement>("ageBand").value;
    const ageVal = element<HTMLInputElement>("age").value.trim();
    profession = element<HTMLSelectElement>("profession").value;
    const err = element("profileError");

    if (!ageBand || !profession) {
      err.style.display = "block";
      return;
    }
    err.style.display = "none";

    age = ageVal ? Number(ageVal) : null;

    const profile = { ageBand, age, profession };
    records.setItem("mh_user_profile", JSON.stringify(profile));

    element("profileSection").style.display = "none";
    showQuestion(0);
  });

  function updateProgressUI() {
    const total = clinicalQuestions.length;
    const answered = Object.keys(answers).length;
    const percent = total ? Math.round((answered / total) * 100) : 0;

    element("progressFill").style.width = percent + "%";
    element("progressLabel").textContent = `Progress · ${percent}%`;

    if (currentQuestion < total) {
      element("questionCounter").textContent =
        `Question ${currentQuestion + 1} of ${total}`;
    } else {
      element("questionCounter").textContent = "Reviewing results";
    }
  }

  function showQuestion(index: number) {
    if (index >= clinicalQuestions.length) {
      showResults();
      return;
    }

    currentQuestion = index;
    const question = clinicalQuestions[index];
    const progress = ((index + 1) / clinicalQuestions.length) * 100;

    updateProgressUI();

    const container = element("questionContainer");
    container.style.display = "block";

    const html = `
        <div class="step-label">Question ${index + 1} of ${clinicalQuestions.length} · PHQ-9 & GAD-7 Clinical Screening</div>
        <h2>${question.text}</h2>
        <p class="sub">Over the last 2 weeks, how often have you been bothered by:</p>

        <div id="optionsContainer">
          ${optionsPHQ
            .map(
              (opt, i) => `
            <div class="scale-row" style="margin-bottom:8px;">
              <div class="scale-option" style="flex:initial; min-width:100%;">
                <input type="radio" name="q${question.id}" id="opt${i}" value="${opt.v}">
                <label for="opt${i}">${opt.t}</label>
              </div>
            </div>
          `,
            )
            .join("")}
        </div>

        <div id="questionError" class="error">Please select an answer.</div>

        <div class="footer-actions">
          ${index > 0 ? '<button class="btn-secondary" data-action="previousQuestion" data-index=""><i class="fas fa-arrow-left"></i> Back</button>' : '<span style="flex:1;"></span>'}
          <button class="btn-primary" data-action="nextQuestion" data-index="">Continue <i class="fas fa-arrow-right"></i></button>
        </div>
      `;

    container.innerHTML = html;

    // Restore previous answer if exists
    if (answers[question.id] !== undefined) {
      const radio = container.querySelector<HTMLInputElement>(
        `input[value="${answers[question.id]}"]`,
      )!;
      if (radio) radio.checked = true;
    }

    // Add listeners to options
    container
      .querySelectorAll<HTMLInputElement>('input[type="radio"]')
      .forEach((radio) => {
        radio.addEventListener("change", () => {
          answers[question.id] = parseInt(radio.value, 10);
          element("questionError").style.display = "none";

          if (question.critical && parseInt(radio.value, 10) >= 1) {
            window.setTimeout(() => showEmergencyModal(), 500);
          }

          saveState();
        });
      });
  }

  function nextQuestion() {
    const question = clinicalQuestions[currentQuestion];
    const err = element("questionError");

    if (answers[question.id] === undefined) {
      err.style.display = "block";
      return;
    }
    err.style.display = "none";

    showQuestion(currentQuestion + 1);
  }

  function continueJourney() {
    location.assign("/healing-journey");
  }
  function previousQuestion() {
    if (currentQuestion > 0) {
      showQuestion(currentQuestion - 1);
    }
  }

  function showEmergencyModal() {
    element("emergencyModal").classList.add("active");
  }

  function closeEmergencyModal() {
    element("emergencyModal").classList.remove("active");
  }

  function getPhq9Severity(score: number) {
    if (score <= 4) return "Minimal";
    if (score <= 9) return "Mild";
    if (score <= 14) return "Moderate";
    if (score <= 19) return "Moderately Severe";
    return "Severe";
  }

  function getGad7Severity(score: number) {
    if (score <= 4) return "Minimal";
    if (score <= 9) return "Mild";
    if (score <= 14) return "Moderate";
    return "Severe";
  }

  function classifyUser(
    phq9Score: number,
    gad7Score: number,
    categoryScores: Record<string, number>,
  ) {
    // 1. High Risk / Crisis-Sensitive (Type D)
    if (categoryScores.suicide_risk >= 1 || phq9Score >= 15 || gad7Score >= 15)
      return "high_risk";

    // 2. Moderate Clinical Symptoms (Type C)
    if (phq9Score >= 10 || gad7Score >= 10) return "moderate_clinical";

    // 3. Mild Distress / Early Warning (Type B)
    if (phq9Score >= 5 || gad7Score >= 5) return "mild_distress";

    // 4. Stable / Preventive Care (Type A)
    return "stable";
  }

  function getRecommendedTools(
    userType: string,
    isTraumaHeavy: boolean,
    isLonely: boolean,
  ) {
    const tools = [];

    // Base recommendations by profile
    if (userType === "high_risk") {
      tools.push({
        name: "Crisis Support",
        url: "sos.html",
        icon: "fa-life-ring",
        desc: "Immediate help resources",
      });
      tools.push({
        name: "Counselor Directory",
        url: "/counselors",
        icon: "fa-user-md",
        desc: "Connect with a professional",
      });
      tools.push({
        name: "Calming Music",
        url: "/music",
        icon: "fa-music",
        desc: "Soothing soundscapes",
      });
    } else if (userType === "moderate_clinical") {
      tools.push({
        name: "Find a Therapist",
        url: "/counselors",
        icon: "fa-user-md",
        desc: "Professional guidance",
      });
      tools.push({
        name: "Mood Journal",
        url: "/journal",
        icon: "fa-book-medical",
        desc: "Track your feelings",
      });
      tools.push({
        name: "Tap to Breathe",
        url: "/tap-breathe",
        icon: "fa-lungs",
        desc: "Regulate anxiety",
      });
    } else if (userType === "mild_distress") {
      tools.push({
        name: "Tap to Breathe",
        url: "/tap-breathe",
        icon: "fa-lungs",
        desc: "Quick stress relief",
      });
      tools.push({
        name: "Sand Healing",
        url: "/sand-draw",
        icon: "fa-hourglass",
        desc: "Creative distraction",
      });
      tools.push({
        name: "Yoga Flow",
        url: "/yoga",
        icon: "fa-pray",
        desc: "Gentle movement",
      });
    } else {
      // Stable
      tools.push({
        name: "Daily Journal",
        url: "/journal",
        icon: "fa-pen-fancy",
        desc: "Practice gratitude",
      });
      tools.push({
        name: "Zen Sudoku",
        url: "zen-sudoku.html",
        icon: "fa-border-all",
        desc: "Mindful focus",
      });
      tools.push({
        name: "Positivity Board",
        url: "/positivity",
        icon: "fa-sun",
        desc: "Daily inspiration",
      });
    }

    // Modifier injections (Add if space permits or swap)
    if (isLonely) {
      // Add Chatbot if not high risk (high risk needs human)
      if (userType !== "high_risk") {
        tools.unshift({
          name: "AI Companion",
          url: "/chatbot",
          icon: "fa-robot",
          desc: "Vent freely anytime",
        });
      }
    }

    if (isTraumaHeavy) {
      tools.push({
        name: "Safe Space",
        url: "/bubble-pop",
        icon: "fa-soap",
        desc: "Gentle sensory relief",
      });
    }

    // Limit to 4 max to keep UI clean
    return tools.slice(0, 4);
  }

  function showResults() {
    element("questionContainer").style.display = "none";

    // Calculate scores by category
    clinicalQuestions.forEach((q) => {
      if (answers[q.id] !== undefined) {
        categoryScores[q.category] += answers[q.id];
      }
    });

    const phq9Score =
      categoryScores.depression +
      categoryScores.self_worth +
      categoryScores.suicide_risk;
    const gad7Score = categoryScores.anxiety;
    const traumaScore = categoryScores.trauma + categoryScores.grief_loss;
    const totalScore =
      phq9Score +
      gad7Score +
      traumaScore +
      categoryScores.loneliness +
      categoryScores.functional_impairment;

    const phq9Severity = getPhq9Severity(phq9Score);
    const gad7Severity = getGad7Severity(gad7Score);

    // --- NEW CLASSIFICATION LOGIC ---
    const userType = classifyUser(phq9Score, gad7Score, categoryScores);

    // Secondary Modifiers
    const isTraumaHeavy =
      categoryScores.trauma + categoryScores.grief_loss >= 3;
    const isLonely = categoryScores.loneliness >= 2;

    // Determine primary category (legacy support)
    let primaryCategory = "depression";
    if (phq9Score >= gad7Score && phq9Score >= traumaScore) {
      primaryCategory = "depression";
    } else if (gad7Score > phq9Score && gad7Score >= traumaScore) {
      primaryCategory = "anxiety";
    } else if (traumaScore > phq9Score && traumaScore > gad7Score) {
      primaryCategory =
        categoryScores.grief_loss > categoryScores.trauma
          ? "grief_loss"
          : "trauma";
    }

    // Legacy level support
    let level = "low";
    if (userType === "high_risk" || userType === "moderate_clinical")
      level = "high";
    else if (userType === "mild_distress") level = "moderate";

    // Save comprehensive assessment data
    const assessmentData = {
      phq9Score,
      gad7Score,
      traumaScore,
      lonelinessScore: categoryScores.loneliness,
      functionalScore: categoryScores.functional_impairment,
      totalScore,
      phq9Severity,
      gad7Severity,
      level, // kept for backward compatibility
      userType, // NEW: stable, mild_distress, moderate_clinical, high_risk
      isTraumaHeavy,
      isLonely,
      primaryCategory,
      userEmail:
        records.getItem("mh_user") || sessionStorage.getItem("mh_user"),
      createdAt: new Date().toISOString(),
    };

    records.setItem("mh_stress_assessment", JSON.stringify(assessmentData));
    records.setItem("mh_user_type", userType); // Direct access for other pages
    if (isTraumaHeavy) records.setItem("mh_modifier_trauma", "true");
    if (isLonely) records.setItem("mh_modifier_loneliness", "true");

    clearState();

    // Display results
    const resultsSection = element("resultsSection");
    resultsSection.style.display = "block";

    // Dynamic Result Text Based on User Type
    let resultHeadline = "Your Wellness Profile";
    let resultDescription =
      "Here is a breakdown of your current mental well-being.";
    let resultColor = "#0369a1";

    if (userType === "high_risk") {
      resultHeadline = "Safety-Focused Care";
      resultDescription =
        "Your responses indicate you're navigating a tough moment. Prioritizing safety and support is key right now.";
      resultColor = "#dc2626";
    } else if (userType === "moderate_clinical") {
      resultHeadline = "Moderate Distress";
      resultDescription =
        "You are carrying a significant emotional load. Structured support and possibly speaking to a professional would be very beneficial.";
      resultColor = "#d97706";
    } else if (userType === "mild_distress") {
      resultHeadline = "Mild Distress";
      resultDescription =
        "You're experiencing some stress or anxiety. It's a great time to use self-care tools to prevent things from building up.";
      resultColor = "#059669";
    } else {
      resultHeadline = "Emotionally Stable";
      resultDescription =
        "You seem to be doing well! Focus on preventive care and personal growth to maintain this balance.";
      resultColor = "#047857";
    }

    // Get Recommendations
    const recommendedTools = getRecommendedTools(
      userType,
      isTraumaHeavy,
      isLonely,
    );

    resultsSection.innerHTML = `
        <div class="step-label">Assessment Complete</div>
        <h2 style="color:${resultColor}">${resultHeadline}</h2>
        <p class="sub">${resultDescription}</p>

        ${
          userType === "high_risk"
            ? `
        <div style="background:#fee2e2;border:2px solid #dc2626;border-radius:12px;padding:16px;margin:16px 0;">
          <strong style="color:#991b1b;"><i class="fas fa-exclamation-circle"></i> We recommend professional support</strong><br>
          <p style="color:#7f1d1d;margin-top:8px;font-size:0.88rem;">Your scores indicate elevated symptoms. Please consider reaching out to a mental health professional.</p>
        </div>
        `
            : ""
        }

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;margin:20px 0;">
          <div style="background:linear-gradient(135deg,${phq9Score >= 10 ? "#fee2e2,#fecaca" : "#f0f9ff,#e0f2fe"});border:2px solid ${phq9Score >= 10 ? "#f87171" : "#7dd3fc"};border-radius:16px;padding:20px;text-align:center;">
            <div style="font-size:42px;font-weight:700;color:${phq9Score >= 10 ? "#dc2626" : "#0369a1"};">${phq9Score}<span style="font-size:20px;">/27</span></div>
            <div style="font-size:12px;color:#64748b;font-weight:600;text-transform:uppercase;margin-top:4px;">PHQ-9 Depression</div>
            <div style="font-size:14px;font-weight:700;margin-top:6px;">${phq9Severity}</div>
          </div>

          <div style="background:linear-gradient(135deg,${gad7Score >= 10 ? "#fee2e2,#fecaca" : "#f0f9ff,#e0f2fe"});border:2px solid ${gad7Score >= 10 ? "#f87171" : "#7dd3fc"};border-radius:16px;padding:20px;text-align:center;">
            <div style="font-size:42px;font-weight:700;color:${gad7Score >= 10 ? "#dc2626" : "#0369a1"};">${gad7Score}<span style="font-size:20px;">/21</span></div>
            <div style="font-size:12px;color:#64748b;font-weight:600;text-transform:uppercase;margin-top:4px;">GAD-7 Anxiety</div>
            <div style="font-size:14px;font-weight:700;margin-top:6px;">${gad7Severity}</div>
          </div>
        </div>

        <div style="margin: 30px 0;">
          <h3 style="font-size:1.1rem; margin-bottom:12px; color:var(--text-dark);">Recommended Tools for You</h3>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(160px, 1fr)); gap:12px;">
            ${recommendedTools
              .map(
                (tool) => `
              <a href="${tool.url}" style="text-decoration:none; color:inherit; background:#fff; border:1px solid #e2e8f0; border-radius:12px; padding:15px; transition:transform 0.2s; display:flex; flex-direction:column; align-items:center; text-align:center;" onmouseover="this.style.transform='translateY(-3px)'" onmouseout="this.style.transform='translateY(0)'">
                <div style="width:40px; height:40px; background:var(--accent-soft); color:var(--accent); border-radius:50%; display:flex; align-items:center; justify-content:center; margin-bottom:10px;">
                  <i class="fas ${tool.icon}"></i>
                </div>
                <div style="font-weight:700; font-size:0.9rem;">${tool.name}</div>
                <div style="font-size:0.75rem; color:#64748b; margin-top:4px;">${tool.desc}</div>
              </a>
            `,
              )
              .join("")}
          </div>
        </div>

        ${isTraumaHeavy ? `<div style="padding:10px 15px; background:#f5f3ff; border:1px solid #ddd6fe; border-radius:8px; display:inline-block; font-size:0.85rem; color:#6d28d9; margin-bottom:15px;"><i class="fas fa-heart-broken"></i> Trauma-informed care recommended</div>` : ""}
        ${isLonely ? `<div style="padding:10px 15px; background:#f0f9ff; border:1px solid #bae6fd; border-radius:8px; display:inline-block; font-size:0.85rem; color:#0369a1; margin-bottom:15px;"><i class="fas fa-users"></i> Community connection recommended</div>` : ""}

        <p class="sub" style="margin:16px 0;">
          All your results are private. We've updated your healing journey based on this profile.
        </p>

        <div class="footer-actions" style="justify-content:center;">
          <button class="btn-primary" data-action="continueJourney">
            Begin My Healing Journey <i class="fas fa-arrow-right"></i>
          </button>
          
        </div>
      `;

    updateProgressUI();
  }

  // Initialize
  updateProgressUI();

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest<HTMLElement>("[data-action]");
    if (!button) return;
    switch (button.dataset.action) {
      case "previousQuestion":
        previousQuestion();
        break;
      case "nextQuestion":
        nextQuestion();
        break;
      case "continueJourney":
        continueJourney();
        break;
    }
  });
  return { closeEmergencyModal };
}
