# Five-minute college demo

Use a clean browser profile with fictional entries. Keep a local production server running. Test the projector, speaker volume and browser permissions before presenting.

| Time | Presenter action | Point to explain |
|---|---|---|
| 0:00–0:35 | Show the landing page and toggle the theme. | The original CSS and theme preference survive migration. |
| 0:35–1:10 | Switch between account tabs and choose Guest. | Guest identity lasts for a browser session. Password accounts are local demonstrations. |
| 1:10–2:00 | Open Journey, demonstrate assessment navigation and return. | The healing page checks for a matching assessment. Use fictional answers. |
| 2:00–2:50 | Explore the mood tracker and journal. | Entries reside in the browser. Avoid using a shared profile. |
| 2:50–3:30 | Start then pause a focus timer. | The browser handles timing independently of the model. |
| 3:30–4:35 | Open the companion. Type “show tasks” and then “hello”. | The command works locally. A general question requires Gemini. |
| 4:35–5:00 | Show the API tests and sign out. | Mocked failures demonstrate graceful fallback. Distinguish them from live generation. |

## Optional supervised demonstration

Only in an eligible adult-only local environment, try “Can you suggest a simple study routine?” or “How can a fictional student plan a revision break?” Accept processing only for fictional text. Inspect the response source in the Network panel. Follow up with “Make the second step shorter.” Explain an unavailable status honestly. Never project environment settings or real messages.

## Offline rehearsal

Run npm ci and npm run build while connected. Start npm run start and open localhost:3000. Disconnect the internet while keeping loopback available. Keep the server running, use guest access and demonstrate local exercises. Online fonts, icons, embedded media, and Firebase may fail. Leave browser network emulation online for localhost navigation. If the browser itself is offline, stay on a loaded page.

## Faculty questions

**Can this diagnose a student?** No. The project demonstrates general wellness interactions. Assessment output is not clinical evidence.

**What works offline?** Explicit commands, exercises and urgent safety guidance work locally. Free-form chat requires Gemini.

**Is user information secure on a shared device?** Browser storage is accessible to scripts and anyone using that profile. Demonstrate with fictional data only.

## Technical viva

1. **What renders the pages?** Next.js App Router maps page.tsx files to React routes.
2. **Why TypeScript?** It checks component, account and API contracts before deployment.
3. **What runs in the browser?** We write the application in TypeScript and TSX. Next.js compiles the browser code to JavaScript. CSS preserves the visual design.
4. **Why preserve CSS?** Existing selectors, breakpoints and theme variables encode the approved design.
5. **How do old links work?** Next configuration redirects legacy HTML paths.
6. **What is hydration?** React attaches behavior to the server-rendered markup.
7. **Why use effects?** Code that needs browser APIs or an existing canvas runs after the component mounts.
8. **What does Remember Me change?** It selects localStorage instead of sessionStorage for identity.
9. **How are passwords checked?** Web Crypto derives a PBKDF2 verifier using a random salt and 600,000 iterations.
10. **Why salt each verifier?** Equal passwords should produce distinct stored values.
11. **Does a session authorize API access?** No. Browser identity is editable.
12. **What validates JSON?** Zod checks message, consent and history fields.
13. **Why limit bytes before parsing?** It bounds request buffering.
14. **Where is the SDK?** A server-only module invoked by the Node route handler.
15. **What context is sent?** The current fictional prompt and up to two clipped exchanges from this page, with consent.
16. **What limits quota?** A process counter, duplicate suppression, one attempt, timeouts and a token limit.
17. **Why can limits reset?** Each server process owns its memory.
18. **How is markup handled in chat?** Text nodes display replies without executing markup.
19. **What does Vitest mock?** The Gemini SDK response and failure conditions.
20. **What does Playwright add?** It drives real browser engines through routes and forms.

## Troubleshooting

If the dashboard redirects, re-enter as Guest in the same tab. If the healing page redirects, complete a fictional assessment in that session. For blocked audio, interact with the player and check browser permissions. If styles or icons differ, check external resources. If cloud chat is unavailable, demonstrate local commands and show mocked tests.
