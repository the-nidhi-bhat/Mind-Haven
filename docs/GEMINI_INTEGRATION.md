# Restricted Gemini demonstration

| Variable | Default | Purpose |
|---|---|---|
| GEMINI_ENABLED | false | Server switch |
| GEMINI_API_KEY | empty | Server-only credential |
| GEMINI_MODEL | empty | Operator-verified stable Flash model |

Leave all three at their defaults on Vercel. The server refuses generation there. The original app is publicly accessible and cannot establish an adult-only audience. Review [terms](https://ai.google.dev/gemini-api/terms), [regions](https://ai.google.dev/gemini-api/docs/available-regions) and [pricing](https://ai.google.dev/gemini-api/docs/pricing) before any isolated adult demo. Confirm free access for the intended account. No live model has been validated.

For a supervised eligible local demo only, bind the server to loopback and use ignored .env.local. Never send private or identifiable content. Unpaid prompts may be reviewed. The client asks per approved question. Only exact questions in src/lib/safety.ts can reach generation. No history, planner or account fields are forwarded.

POST /api/chat expects same-origin JSON with a trimmed message of 1–500 characters, optional adultDemoConsent boolean and optional history of up to four user or assistant entries of 1–300 characters each. The route validates and discards history. The byte cap is 4096. Errors include 400, 403, 413, 415 and 429. A 200 response carries success, reply and source. Only source gemini indicates generation. The browser uses its own local engine otherwise.

Generation has an eight-second timeout, one attempt and a 384-token cap. A process allows six eligible attempts per minute and suppresses identical prompts for ten seconds. Restarts and parallel instances defeat shared accounting. Host headers and browser flags cannot authenticate a person. Never expose the local demo through a tunnel. Local urgent matching is incomplete and cannot assess risk.
