# Main branch stack audit

> Historical migration snapshot. The text-only release retires the dictionary and chatbot audio. See [current behavior](GEMINI_INTEGRATION.md) and [release checks](../README.md#validation).

The review branch starts at [merge 72f9b1e](https://github.com/the-nidhi-bhat/Mind-Haven/commit/72f9b1e089e1cbd19a1a721c686040629fc89bf3). The source audit examines the current working files. The original site is recoverable from the backup branch.

| Scope | TS | TSX | Physical lines | Nonblank |
|---|---:|---:|---:|---:|
| src | 37 | 37 | 18,469 | 17,469 |
| All tracked TypeScript including tests, scripts and configuration | 46 | 37 | 19,137 | 18,135 |

Counts use UTF-8 splitlines, including comments and blank lines in the physical total. The only JavaScript files are eslint.config.mjs and postcss.config.mjs for linting and stylesheet compilation. No standalone HTML files, controller directory, application script injection or TypeScript suppression directives were found. There is one typed API route. Generated browser JavaScript is excluded.

The calendar uses scoped classes and six prefixed Tailwind utilities handle navigation and calendar layout. No Preflight reset is included. Original page CSS preserves theme variables, responsive breakpoints and animation. The unreferenced public/style.css was removed. Typed feature modules still contain imperative browser operations and event listeners. This is a source language audit, not proof that all rendering is declarative or that every listener has teardown.

## Route evidence

All 34 routes passed the browser initialization sweep in Chromium, Firefox, WebKit and mobile Chromium after the Web Audio correction. The interaction column records the scope of the accompanying Playwright checks. It does not imply every control was tested.

The last column reports the maximum mean absolute RGB channel difference across the five widths and two theme preferences compared with the original offline Chromium reference. All 340 dimensions matched. The comparison used the initial styling build before the later hit-testing, audio and event-target fixes. Network resources were blocked. An unseeded healing page redirects to assessment for the images, whereas the interaction test uses a matching assessment. The login alias also redirects. Dynamic imagery, time, motion and random game states can produce differences. These metrics are not visual approval.

| Route | Interaction scope | Maximum difference out of 255 |
|---|---|---:|
| / | Home return and theme switching | 0.00 |
| /assessment | Advance and return to a saved answer | 0.00 |
| /breathing | Stop cancels phase transition | 0.00 |
| /bubble-pop | Score after a pop without Web Audio | 1.53 |
| /chatbot | Escaped chat, denied microphone, task listing | 10.91 |
| /counselors | Theme toggle | 0.09 |
| /crisis | Telephone anchor present, no calls placed | 0.00 |
| /echo-sequences | Start sequence without Web Audio | 0.00 |
| /focus-dot | Change speed | 5.51 |
| /games | Theme, flex layout and spacing | 0.24 |
| /healing-journey | Weekly panel toggle with matching assessment | 14.14 |
| /journal | Escaped text persists after reload | 0.33 |
| /journey | Calendar layout, theme, sign-out and home | 0.00 |
| /kindness | Complete challenge and check counter | 0.00 |
| /login | Signed-in redirect through sign-in | 0.16 |
| /mandala-art | Select symmetry | 0.00 |
| /math-harmony | Solve arithmetic prompt without audio | 2.64 |
| /maze-runner | Arrow key changes player canvas tile | 0.40 |
| /meditation | Mocked media play and pause | 0.04 |
| /memory-flip | Flip generated card | 0.00 |
| /moments | Add a synthetic moment | 0.00 |
| /mood-tracker | Saved note and reload | 0.00 |
| /music | Select track and check title | 0.00 |
| /pomodoro | Short and long durations | 0.00 |
| /positivity | Theme toggle | 0.54 |
| /sand-draw | Change material | 0.00 |
| /settings | Guest identity display | 0.00 |
| /sign-in | Guest, registration, salted verifier and returning login | 0.39 |
| /tap-breathe | Select pattern | 0.00 |
| /wave-painter | Change painting mode | 0.09 |
| /wins | Save, reload and delete | 0.04 |
| /word-unwind | Reveal a hint | 6.54 |
| /yoga | Start breathing exercise | 0.00 |
| /zen-garden | Select eraser | 0.32 |

## Boundaries

The SDK is server-only. Vercel generation is disabled. The loopback demo sends only approved fictional questions after consent. See [restrictions](GEMINI_INTEGRATION.md). Firebase popup authentication requires [web configuration and an approved domain](ARCHITECTURE.md#demo-authentication). Browser identity alone cannot authorize server data.

GitHub identifies the [license](../LICENSE) as MIT with collective contributor attribution. Author history cannot establish permission for every contributed work. Third-party assets and branding require separate rights. Pattern scans of tracked files and static browser chunks found no matching credential signatures. This does not certify all media, history or externally managed settings.

See [test evidence](TEST_REPORT.md), [prior screenshot pairs](UI_COMPARISON.md) and [review PR](https://github.com/the-nidhi-bhat/Mind-Haven/pull/2).
