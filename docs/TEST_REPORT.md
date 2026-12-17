# Test report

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
