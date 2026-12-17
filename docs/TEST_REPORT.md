# TypeScript conversion checks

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

Run npm ci, npm run typecheck, npm run lint, npm test, npm run build, npx playwright install chromium firefox webkit and npm run test:e2e. The test server binds to loopback on port 8164. Do not enter real credentials.
