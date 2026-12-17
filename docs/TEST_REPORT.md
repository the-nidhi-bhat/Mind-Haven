# Verification results

> Historical migration snapshot. The text-only release retires the dictionary and chatbot audio. See [current behavior](GEMINI_INTEGRATION.md) and [release checks](../README.md#validation).

## Main branch cleanup

The clean install, Next type generation, strict compiler, source check, migration audit, formatting and production build passed locally. Vitest passed 16 cases. The application lint pass reported 90 warnings and no errors before the expanded game tests. The npm advisory check reported zero findings. ESLint 9 is deprecated upstream but the current Next lint plugins reject ESLint 10 as a peer. Recheck the plugin range before upgrading.

The first review run failed because a clean checkout lacked Next CSS types. After adding next typegen, the [corrected review run](https://github.com/the-nidhi-bhat/Mind-Haven/actions/runs/50074741897) passed. Local verification caught a timer hit target issue and missing Web Audio support. The targeted four-browser rerun passed eight checks. See [per-route evidence](STACK_AUDIT.md) and [current PR checks](https://github.com/the-nidhi-bhat/Mind-Haven/pull/2/checks) for expanded coverage.

The browser suite blocks remote content. Media play and pause and microphone denial are simulated. Actual audio, voice recognition, synthesis, Google sign-in, Gemini generation and public hosting have not been verified. Chromium rendered the README locally and all seven Mermaid graphs produced SVGs. GitHub-specific rendering is separate.

Run npm ci, npm run audit:migration, npm run typecheck, npm run lint, npm run format:check, npm test, npm run build, npx playwright install chromium firefox webkit and npm run test:e2e.

## Previous migration snapshot

The candidate passed strict TypeScript, the Next.js production build, 16 Vitest tests and 22 Playwright tests across desktop and mobile Chromium. ESLint reported 91 warnings and zero errors. npm audit reported no vulnerabilities during this run.

The browser suite used an isolated Chromium binary and blocked external requests. It covered page initialization, guest access, registration, returning login, local chat, home navigation and themes, stopping box breathing, wins, assessment back navigation, journal persistence and focus modes. The route sweep checks initialization, not every action. Browser downloads for Firefox and WebKit were unavailable, so their earlier results do not cover the new source.

A separate comparison captured 34 pages at five widths in light and dark preferences. All 340 captures matched the original dimensions. Pixel differences remain. The login redirect lost the test fixture’s theme query, and the landing heading wrapped differently in the offline browser. Motion, chat timing, fonts, random content and external embeds also affect comparisons. The [original comparison table](UI_COMPARISON.md) documents an earlier build. Verify with online assets before release.

Live Firebase, live Gemini, actual microphone input, hosted media and production deployment were outside this local run. See the [release checklist](MIGRATION_PROGRESS.md).

## Earlier checkpoint


| Check | Local result | Scope |
|---|---|---|
| Next production build | Passed | 37 static outputs including framework routes, dynamic /api/chat |
| TypeScript | Passed | Strict typed source and tests. Browser JavaScript controllers are outside this check. |
| ESLint | 0 errors, 66 warnings before HomeLink | Follow-up lint of HomeLink, crisis and browser tests had two warnings and no errors. Formatting passed before that change. |
| Vitest | 16 passed | Mocked SDK, storage, escaping and local dictionary |
| Playwright | 16 cases passed | Chromium, Firefox, WebKit and mobile Chromium. Guest redirect and reload, sign-up verifier, markup as chat text, dashboard return and theme toggle |
| npm audit | Zero findings at scan time | Full tree after clean install |
| Visual | 340 pairs measured | Initial build, synthetic accounts, external resources blocked |
| Documentation | Relative targets resolved | 680 comparison links. Seven Mermaid diagrams rendered locally. PDF contact sheet checked, Word pagination unverified. |

The first browser attempts included a stale request filter and startup timing races. The corrected suite uses a dedicated port and waits for initialization. Results are local. Remote Actions, real microphone input, audible synthesis, online media, full record ownership, all tool workflows, live Gemini and Firebase remain unverified.

Run npm ci, npm run typecheck, npm run lint, npm test, npm run build, npx playwright install chromium firefox webkit and npm run test:e2e. The test server binds to loopback on port 8184. Do not enter real credentials.
