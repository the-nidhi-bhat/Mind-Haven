# Mindful Haven

*A little space to pause, reflect and reconnect.*

Mindful Haven brings journaling, focus timers, games and guided activities together in 34 Next.js pages. Explore as a guest using fictional data. The text companion runs activities locally and reserves Gemini conversations for eligible private developer tests.

[Open the live demo](https://mind-haven-rouge.vercel.app) · [Setup](#getting-started) · [Documentation](docs/README.md) · [Demo](docs/DEMO_GUIDE.md) · [Recovery](docs/ROLLBACK.md)

## Application screenshots

Offline captures may omit external fonts, icons and images. [Compare all pages](docs/UI_COMPARISON.md).

| Landing | Journey |
|---|---|
| ![Landing](docs/assets/screenshots/after/index-light-1440.webp) | ![Journey](docs/assets/screenshots/after/journey-dark-1440.webp) |
| ![Companion](docs/assets/screenshots/after/chat-text.webp) | ![Mood tracker](docs/assets/screenshots/after/mood-tracker-light-1440.webp) |
| ![Journal](docs/assets/screenshots/after/journal-light-1440.webp) | ![Breathing](docs/assets/screenshots/after/breathing-light-1440.webp) |

## Application

| Area | What to explore | Implementation |
|---|---|---|
| Account | Sign up, remember me, guest access | Browser demo, Web Crypto, optional Firebase Google popup |
| Journey | Assessment and weekly activities | Browser records and ownership check |
| Reflection | Journal, worries, moods, wins and moments | Browser storage |
| Practice | Breathing, yoga, meditation, music and focus | Timers, media and external content |
| Games | Memory, drawing, puzzles and attention | Browser controls and canvas |
| Companion | Text exercises, planning and private multi-turn demos | Explicit commands and server-side Gemini |

## Architecture

```mermaid
flowchart TD
 U[User] --> B[Browser]
 B --> N[Next.js App Router]
 N --> R[React pages]
 R --> A[Demo auth or Firebase popup]
 R --> W[Wellness tools]
 W --> S[Browser storage]
 A --> S
 R --> L[Activity and privacy checks]
 L -->|Eligible developer| P[POST /api/chat]
 P --> G[Gemini SDK]
 P -->|Unavailable| L
```

## User journey

```mermaid
flowchart LR
 Home --> Login
 Login --> SignUp --> Journey
 Login --> Guest --> Journey
 Login --> Journey
 Journey --> Assessment --> Healing
 Journey --> Tools
 Journey --> Companion
 Journey --> Settings --> Logout --> Login
```

## Companion

```mermaid
sequenceDiagram
 actor User
 participant UI as Chatbot UI
 participant Local as Local logic
 participant API as Next.js API
 participant Google as Google Gemini
 User->>UI: Submit text
 UI->>Local: Check safety, exercises and commands
 alt Eligible fictional prompt and adult consent
 Local->>API: Send prompt and up to two recent exchanges
 API->>API: Validate origin, size, schema and limits
 opt Authorized private session
 API->>Google: Generate bounded reply
 Google-->>API: Text or failure
 end
 API-->>Local: Source or safe failure
 end
 Local-->>UI: Generated text or availability notice
 UI-->>User: Display as text
```

## Getting started

Use Node 24 and npm in PowerShell.

```powershell
git clone https://github.com/the-nidhi-bhat/Mind-Haven.git
cd Mind-Haven
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Open http://localhost:3000. Leave Gemini disabled. Use fictional information only. This is an educational application, unsuitable for clinical decisions or emergencies.

| Layer | Tools |
|---|---|
| UI | Next.js 16, React 19, TypeScript 5, Tailwind CSS 4 utilities, CSS Modules and page styles |
| Browser behavior | Typed feature modules, React event handlers and browser APIs |
| Server | Node 24, Zod 4, Google Gen AI SDK 3 |
| Checks | Vitest, Playwright, ESLint, Prettier, GitHub Actions |

The 34 pages use TSX. Routes and the chat API live in `src/app`. Page interactions live in `src/features`, and shared session, storage and chat logic lives in `src/lib`. The original styles remain in `public`. Old HTML bookmarks redirect to App Router routes. See the [migration report](docs/MIGRATION_REPORT.md) for the source audit and the [recovery guide](docs/ROLLBACK.md) for the original site.

## Gemini configuration

Use an ignored local environment file or the Vercel production environment settings. Keep all four variables server-side. See [setup](docs/GEMINI_SETUP.md), [request contract](docs/API_REFERENCE.md) and [privacy limits](docs/GEMINI_INTEGRATION.md).

| Variable | Purpose |
|---|---|
| GEMINI_ENABLED | Disabled by default. Set to true only for an eligible test. |
| GEMINI_MODEL | gemini-3.1-flash-lite |
| GEMINI_API_KEY | Private, restricted Google developer credential |
| GEMINI_OPERATOR_SHA256 | Digest of the private operator cookie required on Vercel |

Chat has no microphone, speech synthesis or dictionary replies. Type **breathing**, **games** or **show tasks** to use local tools. If Gemini is unavailable, the companion displays a status message. To retry, resend the question. Never enter real health or identifying information.

## Validation

The [main release run](https://github.com/the-nidhi-bhat/Mind-Haven/actions/runs/50081897672) passed on [17d3b41](https://github.com/the-nidhi-bhat/Mind-Haven/commit/17d3b411653c4743e7548961708a09230b35d6c2). The matching local build passed 17 unit and API cases and 88 browser cases across Chromium, Firefox, WebKit and mobile Chromium. ESLint reported 88 warnings and zero errors.

All 34 routes mounted in desktop and mobile Chromium against the production site. [Live verification and deployment details](docs/DEPLOYMENT.md) distinguish provider mocks from live checks. Google sign-in and actual Gemini generation remain unverified.

Run `npm run audit:migration` or `npm run check:source` to detect legacy files or references. Run `npm run typecheck`, `npm run lint`, `npm test` and `npm run build`. Use `npm run start` for production-mode browsing. Install browsers with `npx playwright install chromium firefox webkit`, then run `npm run test:e2e`. Use `npm run format:check` to inspect formatting and `npm run format` to apply it.

## Release and privacy

Pull requests and main pushes trigger validation. The Vercel Hobby project tracks main and builds with Node 24, npm ci and npm run build. Review checks before merging because a main push also triggers deployment. [Rollback instructions](docs/ROLLBACK.md).

Email accounts are local demonstrations. GitHub and reset links simulate success. Google requires a configured Firebase project. Storage is origin-specific, editable and unsuitable for sensitive records. New tool data is scoped by account. Ambiguous older records remain untouched. Use separate browser profiles. See [Gemini boundaries](docs/GEMINI_INTEGRATION.md).

## Styling and navigation

Dashboard and games navigation use prefixed Tailwind utilities. The dashboard calendar uses a CSS Module. Preflight is omitted to preserve existing browser defaults. Route styles in `public` still define the original gradients, motion, spacing and breakpoints. The Google popup loads the modular Firebase SDK only when requested and configured.

## Credits and license

See [repository contributors](https://github.com/the-nidhi-bhat/Mind-Haven/graphs/contributors). The [MIT license](LICENSE) covers original college project code that contributors have authority to license. Third-party media, fonts, libraries, marks and hosted services remain subject to their own terms. The separate startup implementation is outside this repository.

[Contributing](CONTRIBUTING.md) · [Report a security issue](SECURITY.md) · [Testing notes](docs/TEST_REPORT.md)
