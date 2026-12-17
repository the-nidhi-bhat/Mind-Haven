# Test report

| Check | Local result | Scope |
|---|---|---|
| Next production build | Passed | 37 static outputs including framework routes, dynamic /api/chat |
| TypeScript | Passed | Strict typed source and tests. Browser JavaScript controllers are outside this check. |
| ESLint | 0 errors, 66 warnings | Intermediate route build. Repeat after the latest controller changes. |
| Vitest | 10 passed | Mocked SDK, including failures and consent |
| Playwright | 12 cases passed | Chromium, Firefox, WebKit and mobile Chromium. Guest redirect and reload, sign-up verifier, markup as chat text |
| npm audit | Zero findings at scan time | Full tree after adding offline libraries, before the final type package |
| Visual | 340 pairs measured | Initial build, synthetic accounts, external resources blocked |
| Documentation | Relative targets resolved | 680 comparison links. Mermaid rendering and report layout review pending. |

The first browser attempts included a stale request filter and startup timing races. The corrected suite uses a dedicated port and waits for initialization. Results are local. Remote Actions, real microphone input, audible synthesis, online media, full record ownership, all tool workflows, live Gemini and Firebase remain unverified.

Run npm ci, npm run typecheck, npm run lint, npm test, npm run build, npx playwright install chromium firefox webkit and npm run test:e2e. The test server binds to loopback on port 8164. Do not enter real credentials.
