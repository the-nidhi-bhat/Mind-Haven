# Production deployment

[Open Mindful Haven](https://mind-haven-rouge.vercel.app) · [GitHub main](https://github.com/the-nidhi-bhat/Mind-Haven/tree/main) · [Recovery](ROLLBACK.md)

The Vercel Hobby project mind-haven connects to the-nidhi-bhat/Mind-Haven on GitHub. The production branch is main. It uses the Next.js preset, Node 24, npm ci, npm run build and default output. Both CI and Vercel react to main pushes. Wait for pull request checks before merging. Never put a Gemini credential in client configuration.

## First verified release

The production deployment of [17d3b41](https://github.com/the-nidhi-bhat/Mind-Haven/commit/17d3b411653c4743e7548961708a09230b35d6c2) completed the Vercel build and [GitHub validation](https://github.com/the-nidhi-bhat/Mind-Haven/actions/runs/50081897672). Deployment ID dpl_5W8BJsf245dHS5sqxppsENbQBQYA is the first rollback candidate.

- All 44 Playwright cases passed against the production domain in desktop Chromium and a 390 × 844 mobile viewport. Each project opened all 34 pages. Cases include demo registration and login, guest navigation, theme, storage, games, timers, planner, media controls and text chat. Automated cases isolate third-party assets and simulate provider replies and selected media APIs.
- A separate online Chromium session exercised guest access, dashboard, unavailable chat, breathing and browser Back with no reported console or page errors. Build logs showed completion and Vercel reported no runtime errors in the initial check.
- The public availability check returned false. Same-origin POST returned 403 for unauthorized generation, 200 with local safety guidance for urgent text and 400 for empty input. Responses used no-store.
- Actual generation requires [private operator setup](GEMINI_SETUP.md). No live Gemini response was verified. Firebase Google sign-in requires project configuration and the exact live hostname on its authorized domain list. Physical playback, every external media asset and all possible interactions were outside these checks.
