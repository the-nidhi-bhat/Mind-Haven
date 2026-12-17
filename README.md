# Mindful Haven

*A little space to pause, reflect and reconnect.*

A college engineering project exploring browser-based wellness tools and a local conversational companion. The application uses typed feature modules and React pages. Production and live Gemini have not been verified.

[Setup](#getting-started) · [Documentation](docs/README.md) · [Demo](docs/DEMO_GUIDE.md) · [Recovery](docs/ROLLBACK.md)

## Preview of the first local build

Offline captures may omit external fonts, icons and images. [Compare all pages](docs/UI_COMPARISON.md).

| Landing | Journey |
|---|---|
| ![Landing](docs/assets/screenshots/after/index-light-1440.webp) | ![Journey](docs/assets/screenshots/after/journey-dark-1440.webp) |
| ![Companion](docs/assets/screenshots/after/chatbot2-light-1440.webp) | ![Mood tracker](docs/assets/screenshots/after/mood-tracker-light-1440.webp) |
| ![Journal](docs/assets/screenshots/after/journal-light-1440.webp) | ![Breathing](docs/assets/screenshots/after/breathing-light-1440.webp) |

## Application

| Area | What to explore | Implementation |
|---|---|---|
| Account | Sign up, remember me, guest access | Browser demo, Web Crypto, optional Firebase Google popup |
| Journey | Assessment and weekly activities | Browser records and ownership check |
| Reflection | Journal, worries, moods, wins and moments | Browser storage |
| Practice | Breathing, yoga, meditation, music and focus | Timers, media and external content |
| Games | Memory, drawing, puzzles and attention | Browser controls and canvas |
| Companion | Exercises, voice, planning and local replies | Dictionary and an optional restricted server demo |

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
 R --> L[Local chat engine]
 L -->|Eligible local demo| P[POST /api/chat]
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
 Local->>API: Send current prompt only
 API->>API: Validate origin, size, schema and limits
 opt Configured local demo
 API->>Google: Generate bounded reply
 Google-->>API: Text or failure
 end
 API-->>Local: Source or safe failure
 end
 Local-->>UI: Provider text or dictionary reply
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

## Validation

Run `npm run audit:migration` or `npm run check:source` to detect legacy files or references. Run `npm run typecheck`, `npm run lint`, `npm test` and `npm run build`. Use `npm run start` for production-mode browsing. Install browsers with `npx playwright install chromium firefox webkit`, then run `npm run test:e2e`. Use `npm run format:check` to inspect formatting and `npm run format` to apply it.

## Release and privacy

Pull requests and main pushes trigger validation. Use the Next.js Vercel preset with npm ci, npm run build and default output. Preview before promotion. [Rollback instructions](docs/ROLLBACK.md).

Email accounts are local demonstrations. GitHub and reset links simulate success. Google requires a configured Firebase project. Storage is origin-specific, editable and unsuitable for sensitive records. New tool data is scoped by account. Ambiguous older records remain untouched. Use separate browser profiles. See [Gemini boundaries](docs/GEMINI_INTEGRATION.md).

## Styling and navigation

Dashboard and games navigation use prefixed Tailwind utilities. The dashboard calendar uses a CSS Module. Preflight is omitted to preserve existing browser defaults. Route styles in `public` still define the original gradients, motion, spacing and breakpoints. The Google popup loads the modular Firebase SDK only when requested and configured.

## Credits and license

See [repository contributors](https://github.com/the-nidhi-bhat/Mind-Haven/graphs/contributors). The [MIT license](LICENSE) covers original college project code that contributors have authority to license. Third-party media, fonts, libraries, marks and hosted services remain subject to their own terms. The separate startup implementation is outside this repository.

[Contributing](CONTRIBUTING.md) · [Report a security issue](SECURITY.md) · [Testing notes](docs/TEST_REPORT.md)
