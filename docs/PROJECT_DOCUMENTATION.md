# Mindful Haven

> Historical migration snapshot. The text-only release retires the dictionary and chatbot audio. See [current behavior](GEMINI_INTEGRATION.md) and [release checks](../README.md#validation).

## 1. Title page

Mindful Haven
Browser wellness tools and a bounded AI demonstration
Engineering migration report | Development snapshot
Student ___________________   USN ___________________
Department ___________________   Guide ___________________

## 2. Abstract

This project investigates how to preserve an existing college wellness application during a move from static HTML to React. The build exposes 34 page routes. Validation separates visual evidence, local function tests and provider-dependent claims.

## 3. Introduction

A user can start as a guest, explore a dashboard and open a reflection tool. The browser is responsible for the session and most data. A separate server route handles a narrowly controlled model experiment.

## 4. Problem statement

The original scripts mix UI state, storage and authentication. Loading a single chatbot page also exposes its complete decision logic to the browser. A provider credential cannot safely be added there.

## 5. Motivation

A classroom demonstration needs repeatable results on unreliable networks. Keeping the dictionary and planner independent of generation helps a presenter explain failures as well as successful requests.

## 6. Project objectives

Retain the existing visual identity and links, move page structure to typed components, preserve local actions and evaluate server-mediated generation without billing.

## 7. Scope

The work covers the repository and its browser workflows. It excludes clinical assessment validation, an account backend and any claim of treatment effectiveness.

## 8. Existing system

The original application serves HTML files with page-specific styles and scripts. Authentication reads mh_user from browser storage. The chat dictionary matches words and offers guided activities.

## 9. Existing limitations

The original email workflow stored passwords directly. Sign-out could remove unrelated records. Google login depended on an absent configuration file. Remote assets complicate offline demonstrations.

## 10. Proposed system

Use App Router pages with original selectors, a client bootstrap for remaining scripts and a server-only SDK boundary. Migrate behavior incrementally and retain the original Git reference for comparison.

## 11. Functional requirements

Open legacy URLs, switch login modes, persist the selected session type, navigate to assessment and tools, and reply locally when a model is unavailable.

## 12. Non-functional requirements

Keep provider credentials server-side. Bound requests, avoid raw conversation logs, preserve existing content and check multiple viewport widths.

## 13. Hardware requirements

A development computer capable of running Node and a modern browser is sufficient for typed chat. Microphone and speaker hardware are needed for physical voice checks. No minimum performance benchmark was measured.

## 14. Software requirements

Use Node 24, npm, Git and current Playwright browser binaries. A secure browser context or localhost is required for password derivation.

## 15. Technology stack

Next.js 16 and React 19 render pages. TypeScript 5 checks application modules, scripts and tests. Zod validates requests. The Google Gen AI SDK runs in Node. Vitest and Playwright address different verification layers.

## 16. System architecture

Page components render the original markup. Browser logic manages local records. The API accepts a narrow JSON request and returns text with an explicit source.

Figure 1. System architecture

## 17. User flow diagram

Guests skip password entry. A matching assessment is required for the healing route. The dashboard exposes separate tools.

Figure 2. User flow diagram

## 18. Data flow diagram

Local records stay in the browser. Only a predefined fictional prompt can pass the local demonstration gate. The server discards history.

Figure 3. Data flow diagram

## 19. Authentication flow

Email registration derives a salted verifier. Returning users can migrate a matching legacy password. Guest sessions use sessionStorage. GitHub and reset links are simulations. The Firebase popup is unverified.

## 20. Module description

The journey page links to assessment, reflection, exercise and focus modules. The companion maintains pending offers, interactive exercises and planner commands. Each route still needs individual behavior review.

## 21. AI chatbot architecture

Urgent wording takes precedence over normal processing. Active activities and pending confirmations run before the planner parser. Only eligible prompts can reach generation.

## 22. Google Gemini integration

The route validates origin, content type and a 4096-byte budget. A single generation attempt has an eight-second deadline and 384 output tokens. Generation is blocked on Vercel. No live model result is claimed.

## 23. Local fallback mechanism

A disabled service, invalid key, timeout or rejected response returns control to local conversation logic. The interface inserts response content as text. Keyword matching can miss urgent language.

## 24. Data storage and management

Storage belongs to an origin and browser profile. Remember Me chooses persistent identity. Some legacy keys lack ownership information. Use separate synthetic profiles until isolation has been reviewed.

## 25. Frontend implementation

React handles markup and routes. Client effects initialize typed feature modules. Tailwind 4 utilities handle shared alignment and spacing. A CSS Module scopes the dashboard calendar. Existing page styles preserve custom motion and typography. Changes to asset loading need comparison on an online browser.

## 26. Backend implementation

POST /api/chat rejects malformed JSON and unexpected fields. Six eligible calls per minute and ten-second duplicate suppression apply per process. A restart loses these counters.

## 27. Security and privacy

PBKDF2 with a random 16-byte salt and 600,000 SHA-256 iterations reduces plaintext exposure. A user controlling the browser can still edit the identity. This implementation cannot protect real records against a local attacker.

## 28. Responsible AI

Use only fictional prompts with consenting eligible adults. Unpaid requests may be reviewed. The companion cannot diagnose or prescribe. The public deployment must retain local responses.

## 29. Testing methodology

Offline Chromium captures cover 34 source files, two theme preferences and five viewport sizes. The same matrix was captured on the first production build. The image report compares decoded RGB channels.

## 30. Test cases and results

Ten mocked route tests passed. They exercise request rejection, consent, urgent handling, duplicate suppression, provider failures and valid text. The initial Next build passed. No genuine Google authentication or live model call was tested.

## 31. Application screenshots

Figures show the initial migration build with external network requests blocked. These are engineering captures and may omit remote imagery or fonts.

Figure 4. Index

![index](assets/screenshots/after/index-light-1440.webp)

Figure 5. Journey

![journey](assets/screenshots/after/journey-light-1440.webp)

## 32. Deployment architecture

The workflow validates pull requests and main pushes. The target is a Next.js Vercel deployment with a server route. Promotion requires a working candidate and a known rollback target.

## 33. Results and discussion

The page conversion and mocked endpoint demonstrate that provider access can remain optional. Screenshots alone cannot establish correct interactions. A redirect can produce a valid image of a different page.

## 34. Limitations

Imperative DOM updates, shared browser records, network media, microphone permissions and absent Firebase settings constrain release confidence. A public deployment has not been verified.

## 35. Future scope

Review event cleanup and ownership checks, repeat comparisons after fixes, test on real voice hardware and verify the deployment domain before authenticating.

## 36. Conclusion

The build preserves a local demonstration path. Production acceptance remains conditional on interaction, privacy and visual review.

## 37. References

Next.js App Router   https://nextjs.org/docs/app
React   https://react.dev/learn
TypeScript   https://www.typescriptlang.org/docs/
Google Gen AI   https://ai.google.dev/gemini-api/docs
Gemini terms   https://ai.google.dev/gemini-api/terms
Vercel deployments   https://vercel.com/docs/deployments
Playwright   https://playwright.dev/docs/intro
Evidence   MIGRATION_INVENTORY.md and UI_COMPARISON.md