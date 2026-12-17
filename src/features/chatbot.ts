import * as safetyRules from "../lib/safety";
import { element } from "../lib/session";
import { currentRecords } from "../lib/session";
export function mount() {
  const records = currentRecords();
  const ready: Array<() => void> = [];
  // --- CONVERSATION STATE MANAGEMENT ---
  type Riddle = { q: string; a: string };
  const conversationState: {
    lastOffer: string | null;
    awaitingConsent: boolean;
    currentFeature: string | null;
    featureStep: number;
    userWriting: string | null;
    gameRiddle: Riddle | null;
  } = {
    lastOffer: null, // What was last offered (breathing, writing, grounding, etc.)
    awaitingConsent: false, // Are we waiting for yes/no?
    currentFeature: null, // Currently active feature
    featureStep: 0, // Current step in multi-step features
    userWriting: null, // Store user's writing for acknowledgment
    gameRiddle: null, // Stores current riddle for game feature
  };

  // --- THEME MANAGEMENT ---
  function initTheme() {
    const savedTheme = records.getItem("mh_theme") || "light";
    document.documentElement.setAttribute("data-theme", savedTheme);
    updateThemeIcon(savedTheme);
  }

  function toggleTheme() {
    const currentTheme =
      document.documentElement.getAttribute("data-theme") || "light";
    const newTheme = currentTheme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", newTheme);
    records.setItem("mh_theme", newTheme);
    updateThemeIcon(newTheme);
  }

  function updateThemeIcon(theme: string) {
    const themeBtn = element<HTMLButtonElement>("themeToggle");
    if (!themeBtn) return;
    const icon = themeBtn.querySelector<HTMLElement>("i")!;
    if (!icon) return;

    if (theme === "dark") {
      icon.className = "fas fa-moon";
    } else {
      icon.className = "fas fa-sun";
    }
  }

  // Add event listener for theme toggle
  ready.push(() => {
    initTheme();
    const themeBtn = element<HTMLButtonElement>("themeToggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", toggleTheme);
    }
  });

  // --- LIFE ARCHITECT STATE MANAGEMENT ---
  let lifeArchitectState: {
    tasks: { type: "goal" | "task"; content: string }[];
    planner: { content: string; completed: boolean }[];
    habits: string[];
    ideas: string[];
    offline: string[];
    history: string[];
    currentTheme: string;
  } = {
    tasks: [], // [{type: 'goal'|'task', content: '...'}]
    planner: [], // [{content: '...'}, ...]
    habits: [], // ['Drink water', 'Exercise']
    ideas: [], // ['App idea', 'Painting concept']
    offline: [], // ['Gym at 5pm', 'Doctor at 10am']
    history: [], // ['User: Hello', 'Bot: Hi'] - History Log
    currentTheme: "default", // 'theme-ocean', 'theme-forest', etc.
  };

  // Load from LocalStorage
  try {
    const savedState = records.getItem("lifeArchitectState");
    if (savedState) {
      lifeArchitectState = JSON.parse(savedState);
      // Apply saved theme on load
      if (
        lifeArchitectState.currentTheme &&
        lifeArchitectState.currentTheme !== "default"
      ) {
        document.body.className = lifeArchitectState.currentTheme;
      }
    }
  } catch (e) {}

  function saveLifeState() {
    records.setItem("lifeArchitectState", JSON.stringify(lifeArchitectState));
  }

  const yesKeywords = [
    "yes",
    "yeah",
    "yep",
    "sure",
    "okay",
    "ok",
    "yea",
    "yup",
    "please",
    "pikachu",
    "pika",
    "i'd like that",
    "let's do it",
    "sounds good",
    "alright",
    "yes please",
    "go ahead",
    "i want to",
    "haan",
    "ha",
    "theek hai",
    "chalo",
  ];
  // --- 2. FEATURE IMPLEMENTATIONS ---

  const features: Record<
    string,
    {
      name: string;

      steps?: string[];
      prompt?: string;
      content?: string[];
      riddles?: Riddle[];
      acknowledgments?: string[];
    }
  > = {
    // 🫁 BREATHING EXERCISE FEATURE
    breathing: {
      name: "Breathing Exercise",
      steps: [
        "Let's begin a calming breathing exercise 🌬️\n\nFind a comfortable position and close your eyes if you'd like...",
        "Step 1: Breathe IN slowly through your nose for 4 seconds... 1... 2... 3... 4... 🌸",
        "Step 2: HOLD your breath gently for 4 seconds... 1... 2... 3... 4... ✨",
        "Step 3: Breathe OUT slowly through your mouth for 6 seconds... 1... 2... 3... 4... 5... 6... 🍃",
        "Step 4: HOLD empty for 2 seconds... 1... 2... 💫",
        "Great! Let's repeat this cycle. Breathe IN... 1... 2... 3... 4... 🌸",
        "HOLD... 1... 2... 3... 4... ✨",
        "Breathe OUT... 1... 2... 3... 4... 5... 6... 🍃",
        "Wonderful! 🌿 You've completed the breathing exercise. How do you feel now? Take your time to respond.",
      ],
    },

    // ✍️ WRITING/JOURNALING FEATURE
    writing: {
      name: "Writing Exercise",
      prompt:
        "Let's try a gentle writing exercise 📝\n\nTake a moment and write down ONE thing you're feeling or thinking right now. It doesn't have to be perfect—just let it out. I'm here to listen without judgment 🤍",
      acknowledgments: [
        "Thank you for sharing that with me 🤍 Writing it out can help lighten the load. Your feelings are valid.",
        "I hear you 💙 Thank you for trusting me with your thoughts. Remember, it's okay to feel this way.",
        "That took courage to write 🌸 I'm grateful you shared. You're not alone in this.",
        "Thank you for opening up 🌿 Your words matter, and so do your feelings.",
        "I appreciate you sharing that 💛 Sometimes putting feelings into words helps us process them.",
      ],
    },

    // 🌿 GROUNDING FEATURE (5-4-3-2-1 Technique)
    grounding: {
      name: "Grounding Exercise",
      steps: [
        "Let's do a grounding exercise to bring you back to the present moment 🌿\n\nThis is called the 5-4-3-2-1 technique...",
        "Step 1: Look around and name 5 things you can SEE 👀\n\n(Take your time, then tell me what you see)",
        "Good! Now, name 4 things you can TOUCH or feel right now 🖐️\n\n(The texture of your clothes, the surface you're sitting on...)",
        "Great! Now, name 3 things you can HEAR 👂\n\n(Distant sounds, nearby sounds, even your own breathing...)",
        "Wonderful! Now, name 2 things you can SMELL 👃\n\n(Or 2 smells you like if you can't smell anything right now)",
        "Almost there! Finally, name 1 thing you can TASTE 👅\n\n(Or take a sip of water and notice how it feels)",
        "You did it! 🌟 The 5-4-3-2-1 grounding exercise is complete. You are HERE, in this moment, and you are SAFE. How do you feel now?",
      ],
    },

    // 🌄 VISUALIZATION FEATURE
    visualization: {
      name: "Visualization Exercise",
      steps: [
        "Let's take a peaceful journey in your mind 🌄\n\nClose your eyes and take a deep breath...",
        "Imagine yourself walking on a beautiful, quiet beach 🏖️\n\nThe sand is warm and soft under your feet...",
        "Listen to the gentle waves washing onto the shore 🌊\n\nIn... and out... like your breath...",
        "Feel the warm sunlight on your skin ☀️\n\nA gentle breeze carries away any tension you're holding...",
        "Look around this peaceful place 🌴\n\nThe sky is a beautiful blue, seagulls call in the distance...",
        "You are completely safe here 🤍\n\nThis is YOUR peaceful place. You can return here anytime you need calm...",
        "Now, slowly, gently, bring your attention back 🌸\n\nWiggle your fingers and toes... Take a deep breath... And when you're ready, open your eyes.\n\nHow do you feel?",
      ],
    },

    // 😴 SLEEP SUPPORT FEATURE
    sleepSupport: {
      name: "Sleep Support",
      steps: [
        "Let's help your mind prepare for rest 🌙\n\nGet into a comfortable position and dim the lights if you can...",
        "Close your eyes and take a slow, deep breath 💤\n\nInhale peace... exhale the day's worries...",
        "Let's do a body scan: Start at your toes 🦶\n\nFeel them relax and become heavy...",
        "Move up to your legs and thighs 🌿\n\nLet all the tension melt away...",
        "Your stomach and chest are soft and relaxed 🌸\n\nYour breathing is slow and calm...",
        "Your shoulders drop... your arms are heavy and warm 💫\n\nAll tension flows out through your fingertips...",
        "Your face is peaceful... jaw unclenched... eyes soft 😌\n\nYou are safe. You are calm. You are ready for rest...",
        "If thoughts come, let them float by like clouds ☁️\n\nYou don't need to hold onto them tonight...\n\nGoodnight 🌙 Sweet dreams.",
      ],
    },

    // 😡 ANGER RELEASE FEATURE
    angerRelease: {
      name: "Anger Release Exercise",
      steps: [
        "I hear that you're feeling intense emotions right now 😤\n\nLet's find a safe way to release some of that energy...",
        "Step 1: Physical Release 💪\n\nMake tight fists with both hands. Squeeze as hard as you can for 5 seconds... then RELEASE. Feel the difference.",
        "Step 2: Let's do that again 🔥\n\nClench your fists, tense your arms... hold for 5... and RELEASE. Let the tension flow out.",
        "Step 3: Shoulder tension 🙌\n\nRaise your shoulders up to your ears, hold tight for 5 seconds... and DROP them down. Release.",
        "Step 4: Deep breathing 🌬️\n\nNow take a deep breath in through your nose... and exhale STRONGLY through your mouth. Like you're blowing the anger out.",
        "Step 5: One more breath 🍃\n\nInhale slowly... and exhale all that heat... let it go...",
        "You've released some of that energy safely 🌿\n\nIt's okay to feel angry—it's a valid emotion. Would you like to talk about what's bothering you, or do another round?",
      ],
    },

    // 📖 STORIES FEATURE
    stories: {
      name: "Calming Stories",
      content: [
        "Once, there was a quiet little seed buried deep in the earth 🌰. It felt dark and lonely, but it waited patiently. One day, a gentle rain fell 🌧️, and the seed felt a spark of life. Slowly, it pushed its way up through the soil, reaching for the warmth of the sun ☀️. It grew into a strong, beautiful tree, providing shade and shelter for all who came near. Just like the seed, you too are growing, even when it feels dark.",
        "Imagine a small paper boat floating down a gentle stream ⛵. The water carries it effortlessly, around smooth stones and under leafy branches. The boat doesn't worry about where it's going; it just trusts the flow. It glides peacefully, rocking softly with the ripples. You can be like that boat—trusting, floating, and safe in the flow of life.",
        "High up in the mountains, there is a silent lake 🏔️. The water is so still it looks like a mirror, reflecting the blue sky and fluffy clouds. No matter how strong the wind blows, the deep water remains calm and undisturbed. Within you, there is also a place of deep stillness, a quiet lake where you can always find peace.",
      ],
    },

    // 🎮 GAMES FEATURE (Riddles)
    games: {
      name: "Mindful Riddles",
      riddles: [
        {
          q: "Pika? I have keys but no locks. I have a space but no room. You can enter, but never go outside. What am I? 🎹",
          a: "keyboard",
        },
        {
          q: "Pika pika! The more of me you take, the more you leave behind. What am I? 👣",
          a: "footsteps",
        },
        {
          q: "Chuu~ What comes once in a minute, twice in a moment, but never in a thousand years? ⏳",
          a: "m",
        },
        {
          q: "Pika! I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I? 🌬️",
          a: "echo",
        },
        {
          q: "Piiika! I am always hungry, I must always be fed. The finger I touch, will soon turn red. What am I? 🔥",
          a: "fire",
        },
      ],
    },

    // 🧘 YOGA FEATURE
    yoga: {
      name: "Yoga Session",
      steps: [
        "Pika Pika! Let's stretch together! 🧘‍♂️\n\nFind a comfy spot on the floor... Chuu~",
        "Step 1: Mountain Pose 🏔️\nStand tall, feet together, shoulders back. Breathe deep... Pika...",
        "Step 2: Tree Pose 🌳\nLift one foot and place it on your other leg. Balance! Pika pika!",
        "Step 3: Cat-Cow 🐈🐄\nOn hands and knees... Look up (Moo!), then look down (Meow!)... Just kidding, Pika!",
        "Step 4: Child's Pose 👶\nSit back on your heels, joyful stretch forward... Relax... Chuu~",
        "Great job! You are flexible like a Pikachu! ⚡ How do you feel?",
      ],
    },

    // 🏃 EXERCISE FEATURE
    exercise: {
      name: "Quick Workout",
      steps: [
        "Pika! Time to get moving! ⚡ Let's get energized!",
        "Step 1: 10 Jumping Jacks! 🌟\nJump up! Pika! Jump! Pika! (Count to 10)",
        "Step 2: High Knees! 🦵\nMarch in place, knees high! 1, 2, 1, 2... Pika Pika!",
        "Step 3: Arm Circles 🙆‍♂️\nSpin your arms forward... now backward... Feel the power! ⚡",
        "Step 4: Deep Squats 🏋️\nDown... and Up! Strong legs like Pikachu! Chuu~",
        "Pikaaaa! You did it! So strong! 💪 How's your energy now?",
      ],
    },
  };

  function startFeature(featureName: string) {
    const feature = features[featureName];
    if (!feature) {
      conversationState.awaitingConsent = false;
      return "Pika? I don't know that one yet! ⚡";
    }

    conversationState.awaitingConsent = false;
    conversationState.currentFeature = featureName;
    conversationState.featureStep = 0;

    // For writing feature, just return the prompt
    if (featureName === "writing") {
      return feature.prompt!;
    }

    // For stories, just return one story
    if (featureName === "stories") {
      const story =
        feature.content![Math.floor(Math.random() * feature.content!.length)];
      return (
        story +
        "\n\nI hope that brought you a moment of peace 🌿. Would you like another one, or something else?"
      );
    }

    // For games, start a riddle
    if (featureName === "games") {
      const riddle =
        feature.riddles![Math.floor(Math.random() * feature.riddles!.length)];
      conversationState.gameRiddle = riddle;
      return (
        "Pika! Here is your riddle: \n\n" +
        riddle.q +
        "\n\n(Guess it! Or say 'give up')"
      );
    }

    // For step-based features, return first step
    if (feature.steps && feature.steps.length > 0) {
      return (
        feature.steps[0] +
        "\n\n(Say 'next' or 'continue' when ready, or 'stop' to end)"
      );
    }

    return "Pika! Let's start... ⚡";
  }

  // --- HANDLE ACTIVE FEATURE ---
  function handleActiveFeature(userInput: string) {
    const cleanInput = userInput.toLowerCase().trim();
    const feature = features[conversationState.currentFeature ?? ""];

    // Check for stop/exit commands
    if (
      cleanInput.includes("stop") ||
      cleanInput.includes("exit") ||
      cleanInput.includes("quit") ||
      cleanInput.includes("end")
    ) {
      return endFeature("Pika! Stopped! I'm here whenever you need me 🌿");
    }

    // Handle Writing Feature (special case - user writes something)
    if (conversationState.currentFeature === "writing") {
      // User has written something - acknowledge it
      const acknowledgment =
        feature.acknowledgments![
          Math.floor(Math.random() * feature.acknowledgments!.length)
        ];
      return endFeature(
        acknowledgment +
          "\n\nIs there anything else you'd like to share or talk about?",
      );
    }

    // Handle Stories (User might ask for another)
    if (conversationState.currentFeature === "stories") {
      if (
        cleanInput.includes("yes") ||
        cleanInput.includes("another") ||
        cleanInput.includes("more")
      ) {
        const story =
          feature.content![Math.floor(Math.random() * feature.content!.length)];
        return story + "\n\n(Say 'stop' when you're done reading)";
      }
      return endFeature(
        "Pika! I'm glad you read along. How do you feel now? 🌸",
      );
    }

    // Handle Games (Riddles)
    if (conversationState.currentFeature === "games") {
      const currentRiddle = conversationState.gameRiddle;
      if (!currentRiddle) return startFeature("games");

      if (
        cleanInput.includes("give up") ||
        cleanInput.includes("dunno") ||
        cleanInput.includes("tell me")
      ) {
        const answer =
          "The answer was: " +
          currentRiddle.a +
          " 🌟\n\nWould you like another riddle? (Yes / No)";
        // We stay in the feature, but wait for yes/no for NEXT riddle in this same block?
        // Actually, simplest is to reset riddle state or ask for next.
        // Let's reset riddle so next input checks for 'yes'
        conversationState.gameRiddle = null;
        return answer;
      }

      // Check if user is answering a riddle
      if (currentRiddle) {
        if (cleanInput.includes(currentRiddle.a)) {
          conversationState.gameRiddle = null;
          return (
            "Pika! Correct! 🎉 The answer is " +
            currentRiddle.a +
            ". ⚡\n\nWant another riddle? (Yes / No)"
          );
        } else {
          return "Pika... not quite! 🧐 Try again, or say 'give up'.";
        }
      } else {
        // User entered something after finishing a riddle (expecting yes/no for another)
        if (yesKeywords.some((w) => cleanInput.includes(w))) {
          const riddle =
            feature.riddles![
              Math.floor(Math.random() * feature.riddles!.length)
            ];
          conversationState.gameRiddle = riddle;
          return "Pika! Here's the next one: \n\n" + riddle.q;
        } else {
          return endFeature(
            "Pika! That was fun! 🎮 Let's play again later. Chuu~",
          );
        }
      }
    }

    // Handle Step-based Features
    if (feature.steps) {
      // Check for next/continue commands
      const continueKeywords = [
        "next",
        "continue",
        "okay",
        "ok",
        "done",
        "ready",
        "go",
        "yes",
        "proceed",
      ];
      const shouldContinue =
        continueKeywords.some((word) => cleanInput.includes(word)) ||
        cleanInput.length < 30;

      if (shouldContinue || conversationState.featureStep === 0) {
        conversationState.featureStep++;

        if (conversationState.featureStep >= feature.steps.length) {
          // Feature complete
          return endFeature(feature.steps[feature.steps.length - 1]);
        }

        const isLastStep =
          conversationState.featureStep === feature.steps.length - 1;
        const stepContent = feature.steps[conversationState.featureStep];

        if (isLastStep) {
          return endFeature(stepContent);
        }

        return stepContent + "\n\n(Say 'next' when ready, or 'stop' to end)";
      }

      // User said something else during the feature - acknowledge and continue
      return (
        "I hear you 🌿 " +
        feature.steps[conversationState.featureStep] +
        "\n\n(Say 'next' when ready, or 'stop' to end)"
      );
    }

    return endFeature("Pika! Exercise complete! 🌟 How do you feel now? Chuu~");
  }

  // --- END FEATURE ---
  function endFeature(message: string) {
    conversationState.currentFeature = null;
    conversationState.featureStep = 0;
    conversationState.lastOffer = null;
    conversationState.gameRiddle = null;
    return message;
  }

  let busy = false;
  async function handleProcessInput(userText: string) {
    const container = element("chat-container");
    if (!container || busy) return;
    busy = true;
    function bubble(user: boolean, text: string) {
      const div = document.createElement("div"),
        label = document.createElement("b");
      div.className = user ? "user-msg" : "bot-msg";
      label.textContent = user ? "You:" : "Bot:";
      div.style.whiteSpace = "pre-wrap";
      div.append(label, " " + text);
      container.append(div);
      container.scrollTop = container.scrollHeight;
      return div;
    }
    bubble(true, userText);
    const typing = bubble(false, "…");
    try {
      let reply: string | null = null;
      const command = userText.trim().toLowerCase();
      const aliases: Record<string, string> = {
        "6": "breathing",
        "2": "stories",
        "3": "games",
        "4": "yoga",
        "5": "exercise",
        "7": "grounding",
        "8": "writing",
        breathe: "breathing",
        "breathing exercises": "breathing",
        journaling: "writing",
        journal: "writing",
        story: "stories",
        "read stories": "stories",
        "play games": "games",
        "do yoga": "yoga",
        "sleep support": "sleepSupport",
        "anger release": "angerRelease",
      };
      const activity = Object.hasOwn(aliases, command)
        ? aliases[command]
        : command;
      if (safetyRules.urgent(userText)) {
        history = [];
        reply = safetyRules.safetyReply;
      } else if (conversationState.currentFeature)
        reply = handleActiveFeature(userText);
      else if (Object.hasOwn(features, activity))
        reply = startFeature(activity);
      else if (
        /^(?:add |put |track |book |save idea |show tasks$|task manager$|my schedule$|day planner$|habit tracker$|offline section$|offline booking$|idea vault$|dashboard$|show all$)/i.test(
          command,
        )
      )
        reply = processLifeArchitectCommand(userText);
      if (!reply) reply = await ask(userText.trim());
      bubble(false, reply);
    } finally {
      typing.remove();
      busy = false;
    }
  }
  let history: safetyRules.Turn[] = [];
  async function ask(message: string) {
    if (!navigator.onLine)
      return "Offline. Reconnect and resend to try Gemini. Activities still work here.";
    if (safetyRules.restricted(message)) return safetyRules.privacyNotice;
    try {
      const options = {
        cache: "no-store" as const,
        redirect: "error" as const,
      };
      const status = await fetch("/api/chat", {
        ...options,
        signal: AbortSignal.timeout(6000),
      });
      if (!status.ok || !(await status.json()).available)
        return safetyRules.unavailable;
      if (
        !confirm(
          "Private developer demo only. Confirm you are 18+, in India, and using fictional, non-sensitive text. Send this message and up to two recent Gemini exchanges to Google? Free-tier content may be reviewed by people and used to improve products. Cancel to keep it local.",
        )
      ) {
        history = [];
        return "Nothing sent to Gemini.";
      }
      const res = await fetch("/api/chat", {
        ...options,
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(12000),
        body: JSON.stringify({ message, history, adultDemoConsent: true }),
      });
      if (res.status === 429)
        return "Request limit reached. Wait a minute and resend.";
      const data = await res.json();
      if (
        res.ok &&
        data.source === "gemini" &&
        typeof data.reply === "string"
      ) {
        history.push(
          { role: "user", content: message.slice(0, 180) },
          { role: "assistant", content: data.reply.slice(0, 180) },
        );
        history = history.slice(-4);
        return data.reply as string;
      }
    } catch {}
    return safetyRules.unavailable;
  }
  window.addEventListener("pagehide", () => {
    history = [];
  });
  function processLifeArchitectCommand(input: string) {
    const cleanInput = input.trim();
    const lowerInput = cleanInput.toLowerCase();

    // 2. TASK MANAGER / BUCKET LIST
    // Trigger: "Add [X] to my bucket list"
    if (lowerInput.includes("add") && lowerInput.includes("bucket list")) {
      const item = cleanInput
        .replace(/add/i, "")
        .replace(/to my bucket list/i, "")
        .replace(/to bucket list/i, "")
        .trim();
      if (item) {
        lifeArchitectState.tasks.push({ type: "goal", content: item });
        saveLifeState();
        return `✅ Added **"${item}"** to your **Bucket List** (Long-Term Goals).\n\nAnything else?`;
      }
    }

    // Trigger: "Task Manager"
    if (lowerInput === "task manager" || lowerInput === "show tasks") {
      if (lifeArchitectState.tasks.length === 0) {
        return "📁 **Task Manager**\n\nYour list is empty. Start by saying 'Add [Goal] to my bucket list'.";
      }
      const goals = lifeArchitectState.tasks
        .filter((t) => t.type === "goal")
        .map((t) => `• 🌟 ${t.content}`)
        .join("\n");
      const tasks = lifeArchitectState.tasks
        .filter((t) => t.type === "task")
        .map((t) => `• ☑️ ${t.content}`)
        .join("\n");

      let msg = "📁 **Task Manager**\n\n";
      if (goals) msg += "**Bucket List:**\n" + goals + "\n\n";
      if (tasks) msg += "**Tasks:**\n" + tasks;

      return msg.trim();
    }

    // 3. DAY PLANNER
    // Trigger: "Put [X] on my schedule" / "Add [X] to my planner"
    if (
      (lowerInput.includes("put") && lowerInput.includes("schedule")) ||
      (lowerInput.includes("add") && lowerInput.includes("planner"))
    ) {
      const item = cleanInput
        .replace(/put/i, "")
        .replace(/on my schedule/i, "")
        .replace(/add/i, "")
        .replace(/to my planner/i, "")
        .replace(/to planner/i, "")
        .trim();
      if (item) {
        lifeArchitectState.planner.push({ content: item, completed: false });
        saveLifeState();
        return `📅 Added **"${item}"** to your **Day Planner**.\n\nAnything else?`;
      }
    }

    // Trigger: "Day Planner"
    if (lowerInput === "day planner" || lowerInput === "my schedule") {
      if (lifeArchitectState.planner.length === 0) {
        return "📅 **Day Planner**\n\nYour schedule is clear. Add items by saying 'Put [Meeting] on my schedule'.";
      }
      const schedule = lifeArchitectState.planner
        .map((t, i) => `• ${t.content}`)
        .join("\n");
      return `📅 **Day Planner**\n\n${schedule}`;
    }

    // 4. HABIT TRACKER
    if (
      lowerInput === "habit tracker" ||
      (lowerInput.includes("track") && lowerInput.includes("habit"))
    ) {
      return "🔄 **Habit Tracker**\n\n(This is a simple placeholder. Tell me a habit to track like 'Add Drink Water to habits')";
    }
    if (lowerInput.includes("add") && lowerInput.includes("habit")) {
      const item = cleanInput
        .replace(/add/i, "")
        .replace(/to habits/i, "")
        .replace(/habit/i, "")
        .trim();
      lifeArchitectState.habits.push(item);
      saveLifeState();
      return `🔄 Added **"${item}"** to your **Habit Tracker**.\n\nAnything else?`;
    }

    // 5. OFFLINE SECTION
    if (
      lowerInput.includes("offline section") ||
      lowerInput.includes("offline booking")
    ) {
      return "🏋️ **Offline Section**\n\nUse this for gym times, doctor visits, etc. Just say 'Book [Event]'.";
    }
    if (lowerInput.startsWith("book ")) {
      const item = cleanInput.replace(/book/i, "").trim();
      lifeArchitectState.offline.push(item);
      saveLifeState();
      return `📍 Booked **"${item}"** in your **Offline Section**.\n\nAnything else?`;
    }

    // 6. IDEA VAULT
    if (lowerInput.includes("idea vault") || lowerInput.includes("save idea")) {
      if (lowerInput.includes("save idea")) {
        const item = cleanInput.replace(/save idea/i, "").trim();
        lifeArchitectState.ideas.push(item);
        saveLifeState();
        return `💡 Saved to **Idea Vault**: "${item}".\n\nAnything else?`;
      }
      if (lifeArchitectState.ideas.length === 0)
        return "💡 **Idea Vault** is empty. Say 'Save idea [My Idea]'.";
      return (
        "💡 **Idea Vault**\n\n" +
        lifeArchitectState.ideas.map((i) => `• ${i}`).join("\n")
      );
    }

    // 8. SHOW DASHBOARD / POPUP
    if (
      lowerInput.includes("task manager") ||
      lowerInput.includes("dashboard") ||
      lowerInput.includes("show all")
    ) {
      showLifeArchitectPopup();
      return "📲 I've opened your Life Architect Dashboard! You can see all your lists there.";
    }

    return null; // Passes control back to the emotional bot
  }

  // --- POPUP UI LOGIC ---
  function showLifeArchitectPopup() {
    const popup = element("life-popup");
    if (!popup) return;

    // Populate Lists
    renderList(
      "popup-planner-list",
      lifeArchitectState.planner.map((i) => i.content),
    );

    // Combine Goals and Tasks for the main view
    const allTasks = lifeArchitectState.tasks.map(
      (t) => (t.type === "goal" ? "🌟 " : "☑️ ") + t.content,
    );
    renderList("popup-tasks-list", allTasks);

    renderList("popup-habits-list", lifeArchitectState.habits);
    renderList("popup-ideas-list", lifeArchitectState.ideas);
    renderList("popup-offline-list", lifeArchitectState.offline);

    popup.classList.remove("hidden");
  }

  function closePopup() {
    const popup = element("life-popup");
    if (popup) popup.classList.add("hidden");
  }

  function renderList(elementId: string, items: string[]) {
    const list = element(elementId);
    if (!list) return;
    list.innerHTML = "";

    if (items.length === 0) {
      list.innerHTML =
        "<li style='color:#ccc; font-style:italic;'>Empty...</li>";
      return;
    }

    items.forEach((item, index) => {
      const li = document.createElement("li");
      li.textContent = `${index + 1}. ${item}`;
      list.appendChild(li);
    });
  }

  // Button Trigger
  function handleSendMessage() {
    const inputField = element<HTMLInputElement>("user-input");
    if (busy || !inputField || inputField.value.trim() === "") return;
    handleProcessInput(inputField.value);
    inputField.value = "";
  }

  ready.push(function () {
    const chatContainer = element("chat-container");
    if (chatContainer) {
      // Initial Greeting & Menu
      const greeting =
        "Pika Pika! 👋 I am Pikachu! How are you feeling today? ✨";
      const menu =
        "Here is what we can do together:\n\n1. 💬 **Chat with me**\n2. 📖 **Read Stories**\n3. 🎮 **Play Games**\n4. 🧘 **Do Yoga**\n5. 🏃 **Exercise**\n6. 🌬️ **Breathing Exercises**\n7. 🌿 **Grounding**\n8. ✍️ **Journaling**\n\nJust type what you want! Chuu~";

      // Display in Chat
      // We use innerHTML += to append, ensuring we catch the user's eye
      chatContainer.insertAdjacentHTML(
        "beforeend",
        `<div class="bot-msg"><b>Bot:</b> ${greeting}</div>`,
      );

      // Slight delay for the menu to appear 'naturally' or just append it immediately.
      window.setTimeout(() => {
        const formattedMenu = menu.replace(/\n/g, "<br>");
        chatContainer.insertAdjacentHTML(
          "beforeend",
          `<div class="bot-msg"><b>Bot:</b> ${formattedMenu}</div>`,
        );
        chatContainer.scrollTop = chatContainer.scrollHeight;
      }, 500);
    }

    // Theme Init
    initTheme();
  });

  ready.forEach((fn) => fn());
  return { closePopup, handleSendMessage };
}
