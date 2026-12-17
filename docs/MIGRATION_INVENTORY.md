# Migration inventory

> Historical migration snapshot. The text-only release retires the dictionary and chatbot audio. See [current behavior](GEMINI_INTEGRATION.md) and [release checks](../README.md#validation).

Source commit c16c2a0f44256d95e80ea253c7c9ae68f2c2ee53. Offline Chromium baseline, five widths in both theme preferences. Redirects may show the target. External media, fonts and libraries were blocked.

|Source|Route|Title|Captures|Controller status|
|---|---|---|---|---|
|assessment.html|/assessment|Assessment — Mindful Haven|10/10|Pending interaction review|
|breathing.html|/breathing|Breathing Exercise — Mindful Haven|10/10|Pending interaction review|
|bubble-pop.html|/bubble-pop|Bubble Bliss — Mindful Haven|10/10|Pending interaction review|
|chatbot2.html|/chatbot|AI Wellness Chatbot|10/10|Pending interaction review|
|counselors.html|/counselors|Counselors & Support — Mindful Haven|10/10|Pending interaction review|
|crisis.html|/crisis|Crisis Support - You're Not Alone — Mindful Haven|10/10|Pending interaction review|
|echo-sequences.html|/echo-sequences|Echo Sequences — Mindful Haven|10/10|Pending interaction review|
|focus-dot.html|/focus-dot|Focus Dots — Mindful Haven|10/10|Pending interaction review|
|games.html|/games|Mind Games — Mindful Haven|10/10|Pending interaction review|
|healing-journey.html|/healing-journey|Healing Journey — Mindful Haven|10/10|Pending interaction review|
|index.html|/|Mindful Haven — Your Digital Sanctuary|10/10|Pending interaction review|
|journal.html|/journal|Journal & Worry Jar — Mindful Haven|10/10|Pending interaction review|
|journey.html|/journey|Mindful Haven — Dashboard|10/10|Pending interaction review|
|kindness.html|/kindness|Kindness Challenge — Mindful Haven|10/10|Pending interaction review|
|login.html|/login|Redirecting...|10/10|Pending interaction review|
|mandala-art.html|/mandala-art|Mandala Art — Mindful Haven|10/10|Pending interaction review|
|math-harmony.html|/math-harmony|Math Harmony — Mindful Haven|10/10|Pending interaction review|
|maze-runner.html|/maze-runner|Maze Runner — Mindful Haven|10/10|Pending interaction review|
|meditation.html|/meditation|Meditation & Mindfulness — Mindful Haven|10/10|Pending interaction review|
|memory-flip.html|/memory-flip|Memory Flip — Mindful Haven|10/10|Pending interaction review|
|moments.html|/moments|Happy Moments — Mindful Haven|10/10|Pending interaction review|
|mood-tracker.html|/mood-tracker|Mood Tracker — Mindful Haven|10/10|Pending interaction review|
|music.html|/music|Soothing Sounds — Mindful Haven|10/10|Pending interaction review|
|pomodoro.html|/pomodoro|Focus Timer - Pomodoro|10/10|Pending interaction review|
|positivity.html|/positivity|Positivity Hub — Mindful Haven|10/10|Pending interaction review|
|sand-draw.html|/sand-draw|Sand Draw — Mindful Haven|10/10|Pending interaction review|
|settings.html|/settings|Settings — Mindful Haven|10/10|Pending interaction review|
|sign-in.html|/sign-in|Mindful Haven — Sign In|10/10|Pending interaction review|
|tap-breathe.html|/tap-breathe|Tap & Breathe — Mindful Haven|10/10|Pending interaction review|
|wave-painter.html|/wave-painter|Wave Painter — Mindful Haven|10/10|Pending interaction review|
|wins.html|/wins|Celebrate Wins — Mindful Haven|10/10|Pending interaction review|
|word-unwind.html|/word-unwind|Word Unwind — Mindful Haven|10/10|Pending interaction review|
|yoga.html|/yoga|Yoga & Flow — Mindful Haven|10/10|Pending interaction review|
|zen-garden.html|/zen-garden|Zen Garden — Mindful Haven|10/10|Pending interaction review|

## assessment.html

- Dependencies and links — `${tool.url}`, `Counselor.html`, `auth.js`, `counselors.html`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `journal.html`, `journey.html`, `positivity.html`, `sos.html`, `tel:112`, `tel:18005990019`, `tel:9999666555`
- Functions — `classifyUser`, `clearState`, `closeEmergencyModal`, `getGad7Severity`, `getPhq9Severity`, `getRecommendedTools`, `loadState`, `nextQuestion`, `previousQuestion`, `saveState`, `showEmergencyModal`, `showQuestion`, `showResults`, `updateProgressUI`
- Listeners — `change`, `click`
- Storage — `mh_modifier_loneliness`, `mh_modifier_trauma`, `mh_stress_assessment`, `mh_user`, `mh_user_profile`, `mh_user_type`
- Controls — `age`, `ageBand`, `emergencyModal`, `optionsContainer`, `profession`, `profileError`, `profileNext`, `profileSection`, `progressFill`, `progressLabel`, `questionContainer`, `questionCounter`, `questionError`, `resultsSection`
- Browser APIs — `location`

## auth.js

- Storage — `mh_redirect`, `mh_user`
- Browser APIs — `location`, `signOut`

## breathing.css


## breathing.html

- Dependencies and links — `breathing.css`, `breathing.js`, `counselors.html`, `crisis.html`, `healing-journey.html`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `journal.html`, `mood-tracker.html`
- Controls — `breathingCircle`, `breathingText`, `instruction`, `startBtn`, `stopBtn`

## breathing.js

- Functions — `runPhase`, `startBreathing`, `stopBreathing`
- Listeners — `click`

## bubble-pop.css


## bubble-pop.html

- Dependencies and links — `auth.js`, `bubble-pop.css`, `bubble-pop.js`, `games.html`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `index.html`
- Controls — `gameArea`, `score`

## bubble-pop.js

- Functions — `createBubble`, `playPop`, `popBubble`, `spawnParticles`
- Browser APIs — `AudioContext`, `innerHeight`, `innerWidth`, `onblur`, `onfocus`, `webkitAudioContext`

## chatbot2.html

- Dependencies and links — `auth.js`, `chatlogic_v2.js`, `chatresponse.js`, `chatstyles.css`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `journey.html`
- Controls — `chat-container`, `life-popup`, `mic-btn`, `popup-habits-list`, `popup-history-list`, `popup-ideas-list`, `popup-offline-list`, `popup-planner-list`, `popup-tasks-list`, `popup-voice-list`, `send-btn`, `themeToggle`, `user-input`

## chatlogic_v2.js

- Functions — `addToHistory`, `checkForFeatureOffer`, `closePopup`, `endFeature`, `getChatbotResponse`, `getConsentQuestion`, `getNoResponse`, `handleActiveFeature`, `handleProcessInput`, `handleSendMessage`, `initTheme`, `processLifeArchitectCommand`, `renderList`, `saveLifeState`, `showLifeArchitectPopup`, `speak`, `startFeature`, `startListening`, `toggleTheme`, `updateThemeIcon`
- Listeners — `DOMContentLoaded`, `beforeunload`, `click`
- Storage — `lifeArchitectState`, `mh_theme`
- Browser APIs — `SpeechRecognition`, `addEventListener`, `onload`, `speechSynthesis`, `webkitSpeechRecognition`

## chatresponse.js


## chatstyles.css


## counselors.css


## counselors.html

- Dependencies and links — `chatbot2.html`, `counselors.css`, `counselors.html`, `counselors.js`, `crisis.html`, `games.html`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop`, `https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop`, `https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop`, `https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&h=200&fit=crop`, `journal.html`, `journey.html`, `meditation.html`
- Controls — `heartGrad`, `themeToggle`

## counselors.js

- Functions — `bookSession`, `syncTheme`
- Listeners — `click`
- Storage — `mh_theme`

## crisis.css


## crisis.html

- Dependencies and links — `counselors.html`, `crisis.css`, `crisis.js`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `https://wa.me/919999666555`, `journal.html`, `journey.html`, `mood-tracker.html`, `tel:01123389090`, `tel:02225521111`, `tel:04426564444`, `tel:04952371100`, `tel:08025497777`, `tel:112`, `tel:14416`, `tel:18001208200`, `tel:18005990019`, `tel:7893078930`, `tel:8888817666`, `tel:914842540530`, `tel:918376804102`, `tel:9820466726`, `tel:9822562522`, `tel:9830785060`, `tel:9922001122`, `tel:9999666555`

## crisis.js

- Listeners — `click`
- Browser APIs — `scrollTo`

## echo-sequences.html

- Dependencies and links — `games.html`, `https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `index.html`
- Functions — `addToSequence`, `handleInput`, `playSequence`, `startGame`, `visualPulse`
- Listeners — `mousedown`, `touchstart`
- Controls — `bgRipple`, `btn-0`, `btn-1`, `btn-2`, `btn-3`, `btn-4`, `level`, `startBtn`, `status`
- Browser APIs — `AudioContext`, `innerHeight`, `innerWidth`, `webkitAudioContext`

## focus-dot.css


## focus-dot.html

- Dependencies and links — `focus-dot.css`, `focus-dot.js`, `games.html`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`
- Controls — `btn-fast`, `btn-medium`, `btn-slow`, `gameArea`, `score`, `timer`

## focus-dot.js

- Functions — `loop`, `resetGame`, `setSpeed`, `showFloatText`, `spawnBalls`
- Listeners — `beforeunload`, `mousedown`, `resize`, `touchstart`
- Storage — `mh_theme`
- Browser APIs — `addEventListener`

## games.css


## games.html

- Dependencies and links — `auth.js`, `bubble-pop.html`, `counselors.html`, `echo-sequences.html`, `focus-dot.html`, `games.css`, `games.html`, `games.js`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `index.html`, `journal.html`, `journey.html`, `mandala-art.html`, `math-harmony.html`, `maze-runner.html`, `memory-flip.html`, `sand-draw.html`, `tap-breathe.html`, `wave-painter.html`, `word-unwind.html`, `zen-garden.html`
- Controls — `themeToggle`

## games.js

- Functions — `initTheme`
- Listeners — `click`
- Storage — `mh_theme`

## healing-journey.css


## healing-journey.html

- Dependencies and links — `#`, `assessment.html`, `auth.js?v=2`, `breathing.html`, `counselors.html`, `crisis.html`, `healing-journey.css`, `healing-journey.html`, `healing-journey.js?v=2`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `journal.html`, `journey.html`, `mood-tracker.html`
- Listeners — `DOMContentLoaded`
- Storage — `mh_stress_assessment`, `mh_user`
- Controls — `heroSubtitle`, `journalEntries`, `journeyBar`, `journeyPercent`, `levelBadge`, `moodCheckins`, `moodFeedback`, `moodTrend`, `profilePills`, `reflectionInput`, `regenPlan`, `safetyBlock`, `statsTrend`, `taskList`, `themeToggle`, `todayBar`, `todayFocus`, `todayPercent`, `totalTasks`, `weekContent`, `weekPlan`, `weekStats`, `weekToggle`
- Browser APIs — `addEventListener`, `location`

## healing-journey.js

- Dependencies and links — `${t.url}`, `games.html`
- Functions — `addPill`, `calcWeekStats`, `getLevel`, `getRecommendedTools`, `initTheme`, `loadWeeklyPlan`, `makeWeeklyPlan`, `personalise`, `renderTasks`, `renderWeeklyPlan`, `safeRead`, `safeReadArray`, `saveData`, `saveWeeklyPlan`, `updateProgress`, `updateStats`
- Listeners — `change`, `click`, `input`
- Storage — `mh_modifier_loneliness`, `mh_modifier_trauma`, `mh_reflection_today`, `mh_theme`, `mh_user_type`, `mh_week_plan`
- Browser APIs — `location`

## index.css


## index.html

- Dependencies and links — `#overview`, `#support`, `#tools`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `index.css`, `index.js`, `journey.html`, `sign-in.html`
- Controls — `hamburger`, `navSignInBtn`, `overview`, `support`, `themeToggle`, `tools`

## index.js

- Functions — `initTheme`
- Listeners — `DOMContentLoaded`, `click`
- Storage — `mh_theme`, `mh_user`

## journal.css


## journal.html

- Dependencies and links — `auth.js`, `counselors.html`, `crisis.html`, `games.html`, `healing-journey.html`, `https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `journal.css`, `journal.html`, `journal.js`, `journey.html`, `meditation.html`, `mood-tracker.html`
- Controls — `avgMood`, `burnEntry`, `entriesHistory`, `firefly-zone`, `journalMoodScale`, `journalText`, `promptBox`, `saveEntry`, `streakDays`, `theJar`, `themeToggle`, `todayPrompt`, `totalEntries`, `wordsToday`, `worryCount`, `worryInput`, `worryListArea`, `worryModal`

## journal.js

- Functions — `addWorry`, `closeWorryModal`, `frame`, `getUserKey`, `initTheme`, `newPrompt`, `openJar`, `renderEntries`, `renderFireflies`, `renderWorryList`, `safeRead`, `safeReadArray`, `saveData`, `updateStats`
- Listeners — `click`, `keypress`
- Storage — `mh_theme`, `mh_user`
- Browser APIs — `deleteEntry`, `deleteWorry`, `journalWorry`

## journey.css


## journey.html

- Dependencies and links — `#`, `auth.js`, `chatbot2.html`, `counselors.html`, `crisis.html`, `games.html`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `index.html`, `journal.html`, `journey.css`, `journey.js`, `meditation.html`, `music.html`, `pomodoro.html`, `positivity.html`, `settings.html`, `yoga.html`
- Controls — `miniCalendar`, `miniMonthLabel`, `themeLabel`, `themeToggle`
- Browser APIs — `location`

## journey.js

- Functions — `applyTheme`, `checkHealingAccess`, `renderMiniCalendar`
- Listeners — `click`
- Storage — `mh_stress_assessment`, `mh_theme`, `mh_user`
- Controls — `themeLabel`
- Browser APIs — `location`

## kindness.html

- Dependencies and links — `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap`, `journal.html`, `journey.html`, `positivity.html`, `support.html`
- Functions — `completeChallenge`, `loadDailyChallenge`, `loadStats`, `renderHistory`, `setChallenge`, `syncTheme`
- Listeners — `click`
- Storage — `mh_kindness`, `mh_theme`
- Controls — `historyList`, `streakCount`, `themeLabel`, `themeToggle`, `todayChallenge`, `totalCount`, `weekCount`
- Browser APIs — `scrollTo`

## login.html

- Dependencies and links — `sign-in.html`
- Browser APIs — `location`

## mandala-art.css


## mandala-art.html

- Dependencies and links — `games.html`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `mandala-art.css`, `mandala-art.js`
- Controls — `canvas`, `infoText`

## mandala-art.js

- Functions — `clearCanvas`, `draw`, `saveArt`, `setSymmetry`, `startDrawing`, `stopDrawing`
- Listeners — `click`, `mousedown`, `mouseleave`, `mousemove`, `mouseup`, `resize`, `touchend`, `touchmove`, `touchstart`
- Browser APIs — `addEventListener`, `innerHeight`, `innerWidth`

## math-harmony.html

- Dependencies and links — `auth.js`, `games.html`, `https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `index.html`
- Functions — `checkAnswer`, `generateProblem`, `playTone`
- Controls — `card`, `options`, `problem`, `score`
- Browser APIs — `AudioContext`, `webkitAudioContext`

## maze-runner.css


## maze-runner.html

- Dependencies and links — `games.html`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `maze-runner.css`, `maze-runner.js`
- Controls — `btnDown`, `btnLeft`, `btnRight`, `btnUp`, `canvas`, `finalTime`, `gameOver`, `levelComplete`, `levelNum`, `timer`

## maze-runner.js

- Functions — `attachControl`, `loadLevel`, `movePlayer`, `nextLevel`, `render`, `restartGame`, `showGameOver`, `showLevelComplete`, `to`, `updateTimer`
- Listeners — `click`, `keydown`, `touchstart`
- Storage — `mh_theme`

## meditation.css


## meditation.html

- Dependencies and links — `auth.js`, `games.html`, `https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `index.html`, `journal.html`, `journey.html`, `meditation.css`, `meditation.html`, `meditation.js`
- Controls — `bgMusic`, `breathingCircle`, `musicToggle`, `pauseTimer`, `quoteAuthor`, `quoteDisplay`, `startBreathing`, `startTimer`, `statMins`, `statSessions`, `statStreak`, `stopBreathing`, `themeToggle`, `timerDisplay`

## meditation.js

- Functions — `generateQuote`, `initFloatingLeaves`, `initMusic`, `initStats`, `initTheme`, `logMeditation`, `pauseTimer`, `resetTimer`, `setTimer`, `startBreathing`, `startTimer`, `stopBreathing`, `updateMusicUI`, `updateStatsUI`, `updateTimerDisplay`
- Listeners — `click`
- Storage — `mh_meditation_stats`, `mh_music_playing`, `mh_theme`

## memory-flip.css


## memory-flip.html

- Dependencies and links — `auth.js`, `games.html`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&family=Playfair+Display:wght@700&display=swap`, `journey.html`, `memory-flip.css`, `memory-flip.js`
- Controls — `finalMoves`, `gameGrid`, `messageArea`, `moveCount`, `pairsFound`, `winModal`
- Browser APIs — `location`

## memory-flip.js

- Functions — `checkMatch`, `closeModal`, `endGame`, `handleCardClick`, `initGame`, `resetTurn`
- Listeners — `DOMContentLoaded`, `click`
- Browser APIs — `closeModal`, `initGame`

## moments.html

- Dependencies and links — `${moment.image}`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap`, `journal.html`, `journey.html`, `positivity.html`, `support.html`
- Functions — `addMoment`, `compressImage`, `deleteMoment`, `loadData`, `renderMoments`, `selectEmoji`, `syncTheme`
- Listeners — `change`, `click`, `keypress`
- Storage — `mh_moments`, `mh_theme`
- Controls — `imageInput`, `imagePreview`, `momentCount`, `momentInput`, `momentsList`, `themeLabel`, `themeToggle`

## mood-tracker.css


## mood-tracker.html

- Dependencies and links — `auth.js`, `counselors.html`, `crisis.html`, `games.html`, `healing-journey.html`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `journal.html`, `journey.html`, `meditation.html`, `mood-tracker.css`, `mood-tracker.html`, `mood-tracker.js`
- Controls — `avgMood`, `bestDay`, `checkInStreak`, `energyLevel`, `exercise`, `factorsGrid`, `food`, `insightsCard`, `insightsContent`, `moodChart`, `moodHistory`, `moodNote`, `moodScale`, `saveMood`, `sleep`, `social`, `themeToggle`, `totalEntries`, `weather`, `work`

## mood-tracker.js

- Dependencies and links — `counselors.html`
- Functions — `generateInsights`, `getUserKey`, `initTheme`, `renderChart`, `renderHistory`, `safeRead`, `saveData`, `updateStats`
- Listeners — `click`
- Storage — `mh_theme`, `mh_user`
- Browser APIs — `changePeriod`

## music.css


## music.html

- Dependencies and links — `auth.js`, `counselors.html`, `crisis.html`, `games.html`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap`, `https://www.youtube.com/embed/ggfebQ-5-UE`, `journal.html`, `journey.html`, `meditation.html`, `music.css`, `music.js`
- Controls — `main-player`, `playlist-container`, `playlist-grid`, `themeLabel`, `themeToggle`, `track-artist`, `track-title`

## music.js

- Functions — `applyTheme`, `clearAppData`, `escapeStr`, `getUserKey`, `renderPlaylist`, `safeReadPlaylist`, `savePlaylist`
- Listeners — `DOMContentLoaded`, `click`
- Storage — `mh_playlist`, `mh_theme`, `mh_user`
- Controls — `themeLabel`
- Browser APIs — `addToPlaylist`, `location`, `play`, `playMusic`, `removeFromPlaylist`, `scrollTo`

## pomodoro.css


## pomodoro.html

- Dependencies and links — `https://actions.google.com/sounds/v1/alarms/beep_short.ogg`, `https://actions.google.com/sounds/v1/ambiences/fireplace.ogg`, `https://actions.google.com/sounds/v1/ambiences/forest.ogg`, `https://actions.google.com/sounds/v1/weather/rain_heavy_loud.ogg`, `https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js`, `https://cdn.jsdelivr.net/npm/chart.js`, `https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=lofi-chill-medium-version-159456.mp3`, `https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Outfit:wght@200;400;500;600;700;800&display=swap`, `journey.html`, `pomodoro.css`, `pomodoro.js`
- Controls — `activityChart`, `alarm-sound`, `btn-long`, `btn-pomo`, `btn-short`, `disp-days`, `disp-hours`, `disp-streak`, `logList`, `mainBtn`, `mainTaskInput`, `music-lofi1`, `music-lofi2`, `nature-fire`, `nature-forest`, `nature-rain`, `newTodoInput`, `playIcon`, `reportModal`, `timer`, `todoListUI`, `todoModal`, `trackSelect`, `tree-container`, `tree-icon`, `view-detail`, `view-summary`

## pomodoro.js

- Functions — `activateKaizen`, `activateShinrin`, `addTodo`, `changeBg`, `changeTrack`, `closeModals`, `completeSession`, `deleteTodo`, `logSession`, `openReport`, `openTodo`, `renderTodos`, `saveAndRenderTodos`, `setVolume`, `switchMode`, `switchView`, `toggleMusic`, `toggleNature`, `toggleTimer`, `toggleTodo`, `updateDisplay`
- Listeners — `click`, `keydown`
- Storage — `pomoBg`, `pomoUlt`

## positivity.css


## positivity.html

- Dependencies and links — `auth.js`, `counselors.html`, `crisis.html`, `games.html`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `journal.html`, `journey.html`, `meditation.html`, `positivity.css`, `positivity.js`
- Controls — `dailyQuote`, `quoteAuthor`, `themeToggle`

## positivity.js

- Functions — `loadDailyQuote`, `showQuote`, `speakAffirmation`, `syncTheme`
- Listeners — `click`
- Storage — `mh_theme`
- Browser APIs — `scrollTo`, `speechSynthesis`

## README.md

- Controls — `a8v2k`, `n2c6w`, `q7x4p`, `r3h8t`, `v9k2m`

## response.js


## sand-draw.css


## sand-draw.html

- Dependencies and links — `auth.js`, `games.html`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `sand-draw.css`, `sand-draw.js`
- Controls — `brushSize`, `canvas`

## sand-draw.js

- Functions — `clearGrid`, `gameLoop`, `handleDraw`, `initGrid`, `render`, `resizeCanvas`, `saveArt`, `update`
- Listeners — `click`, `input`, `mousedown`, `mouseleave`, `mousemove`, `mouseup`, `resize`, `touchend`, `touchmove`, `touchstart`
- Browser APIs — `addEventListener`, `innerHeight`, `innerWidth`

## settings.html

- Dependencies and links — `auth.js`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `index.html`, `journal.html`, `journey.html`
- Functions — `getUserKey`, `initTheme`
- Listeners — `click`
- Storage — `mh_journal`, `mh_moods`, `mh_theme`, `mh_user`, `mh_users_db`
- Controls — `joinDate`, `journalCount`, `moodCount`, `themeToggle`, `userEmail`, `userName`
- Browser APIs — `deleteAccount`, `exportData`

## sign-in.css


## sign-in.html

- Dependencies and links — `#`, `firebase-config.js`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `https://www.gstatic.com/firebasejs/9.23.0/firebase-analytics-compat.js`, `https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js`, `https://www.gstatic.com/firebasejs/9.23.0/firebase-auth-compat.js`, `https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg`, `index.html`, `sign-in.css`, `sign-in.js`
- Controls — `authForm`, `email`, `forgotLink`, `fullName`, `githubBtn`, `googleBtn`, `guestBtn`, `nameField`, `pageSubtitle`, `pageTitle`, `password`, `remember`, `signInOptions`, `submitBtn`, `tabSignIn`, `tabSignUp`, `themeToggle`, `toast`, `toastMsg`, `togglePassword`

## sign-in.js

- Functions — `completeLogin`, `initTheme`, `setMode`, `showToast`
- Listeners — `click`, `submit`
- Storage — `mh_stress_assessment`, `mh_theme`, `mh_user`, `mh_users_db`
- Browser APIs — `location`

## style.css


## tap-breathe.css


## tap-breathe.html

- Dependencies and links — `games.html`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `tap-breathe.css`, `tap-breathe.js`
- Controls — `breathCircle`, `breathText`, `btn-4-4-4-4`, `btn-4-7-8`, `btn-5-5`, `cycles`, `duration`, `instruction`

## tap-breathe.js

- Functions — `completeCycle`, `createRipple`, `handleTap`, `nextPhase`, `setPattern`, `startBreathing`, `stopBreathing`, `updateDuration`
- Listeners — `beforeunload`, `click`, `touchstart`
- Storage — `mh_theme`
- Browser APIs — `addEventListener`

## wave-painter.css


## wave-painter.html

- Dependencies and links — `games.html`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `wave-painter.css`, `wave-painter.js`
- Controls — `btn-calm`, `btn-energy`, `btn-flow`, `waveCanvas`

## wave-painter.js

- Functions — `animate`, `clearCanvas`, `draw`, `drawWaves`, `resizeCanvas`, `setColor`, `setMode`, `startDrawing`, `stopDrawing`
- Listeners — `mousedown`, `mouseleave`, `mousemove`, `mouseup`, `resize`, `touchend`, `touchmove`, `touchstart`
- Storage — `mh_theme`
- Browser APIs — `addEventListener`, `innerHeight`, `innerWidth`

## wins.html

- Dependencies and links — `crisis.html`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap`, `journal.html`, `journey.html`, `positivity.html`, `support.html`
- Functions — `addWin`, `deleteWin`, `renderWins`, `selectType`, `syncTheme`
- Listeners — `click`, `keypress`
- Storage — `mh_theme`, `mh_wins`
- Controls — `bigBtn`, `smallBtn`, `themeLabel`, `themeToggle`, `winCount`, `winInput`, `winsList`

## word-unwind.css


## word-unwind.html

- Dependencies and links — `auth.js`, `games.html`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&family=Playfair+Display:wght@700&display=swap`, `journey.html`, `word-unwind.css`, `word-unwind.js`
- Controls — `hintText`, `message`, `score`, `scrambleWord`, `userGuess`

## word-unwind.js

- Functions — `checkWord`, `initGame`, `nextWord`, `scramble`, `showHint`
- Listeners — `keypress`
- Browser APIs — `checkWord`, `nextWord`, `showHint`

## yoga.css


## yoga.html

- Dependencies and links — `auth.js`, `counselors.html`, `dashboard.html`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://fonts.googleapis.com`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap`, `https://fonts.gstatic.com`, `https://image2url.com/r2/default/images/1768371487711-791519f3-638c-4044-86d7-38de3a8e94f0.webp`, `https://image2url.com/r2/default/images/1768371533040-46d513c1-c282-4c1c-9ce2-9dce77f913d3.webp`, `https://image2url.com/r2/default/images/1768371703034-d16741f2-c5c4-42d0-9d85-f97c6e4619cb.webp`, `https://image2url.com/r2/default/images/1768371768086-e606f356-5740-4338-aebe-0d8eea2c4b49.jpg`, `https://image2url.com/r2/default/images/1768371801884-a9a95ab0-9d46-4c7b-9602-d27085f156eb.png`, `https://image2url.com/r2/default/images/1768371846072-134eae13-6ed2-46dc-a281-5e94b26006a5.jpg`, `https://image2url.com/r2/default/images/1768371864040-7edd8e56-b049-488e-bd57-f6c382ecd020.jpg`, `https://www.youtube.com/embed/AIOhZsdULNQ`, `https://www.youtube.com/embed/Mc-38vuwE1Y?si=Oflr4JWXEk80BBhL`, `https://www.youtube.com/embed/SLIaql7h6RQ?si=I1wGrTVqGm5HtKOV`, `https://www.youtube.com/embed/WzeefjCL0dM`, `https://www.youtube.com/embed/XUcAuYd7VU0?si=V0L2j_x__f1kLdMC`, `https://www.youtube.com/embed/Y0GDgQqt-bA?si=c8AHOv1tAMOEf1M-`, `https://www.youtube.com/embed/e1lz1arUeWc`, `journal.html`, `journey.html`, `meditation.html`, `yoga.css`, `yoga.html`, `yoga.js`
- Controls — `breathBtn`, `breathCircle`, `breathText`, `goalText`, `progFill`, `themeToggle`, `timer`, `vid-bridge`, `vid-child`, `vid-cobra`, `vid-dog`, `vid-fold`, `vid-tree`, `vid-warrior`

## yoga.js

- Functions — `resetBreath`, `startTimer`, `stopTimer`, `toggleBreath`, `toggleVideo`, `tone`, `upd`, `updateProg`
- Listeners — `change`, `click`, `error`
- Storage — `theme`
- Browser APIs — `AudioContext`, `matchMedia`, `webkitAudioContext`

## zen-garden.css


## zen-garden.html

- Dependencies and links — `games.html`, `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css`, `https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js`, `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`, `zen-garden.css`, `zen-garden.js`
- Controls — `btn-circles`, `btn-erase`, `btn-rake`, `canvas`, `gardenWrapper`

## zen-garden.js

- Functions — `clearGarden`, `doDrag`, `draw`, `eraseSand`, `initSand`, `placeElement`, `rakeCircles`, `rakeLines`, `saveGarden`, `setTool`, `startDrag`, `startDrawing`, `stopDrag`, `stopDrawing`
- Listeners — `click`, `dblclick`, `dragover`, `dragstart`, `drop`, `mousedown`, `mouseleave`, `mousemove`, `mouseup`, `touchend`, `touchmove`, `touchstart`
