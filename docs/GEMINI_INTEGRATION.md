# Gemini processing boundaries

The text companion checks urgent wording before all other actions. Local commands such as “show tasks”, “breathing”, “stories”, “games” and “journaling” never need Gemini. Ordinary conversation has exactly one generator, the Google Gen AI SDK in the Node route. No dictionary answers are used. An unconfigured, offline, denied or failed request produces an availability notice. Resend manually to retry.

## Eligibility

[Google terms](https://ai.google.dev/gemini-api/terms) restrict age, geography, purposes and sensitive data. The public wellness demo has no general Gemini access. Never offer the API to minors, a consumer audience, a service likely to be accessed by minors, or for clinical use. Only conduct a closed professional developer evaluation with fictional text. Do not enable if the deployment or audience is ineligible. A guest login or consent alone cannot unlock hosted generation.

The hosted test requires a private operator credential, Vercel production and an India country header. India is a conservative deployment choice. IP geography cannot establish eligibility or identity. Confirm actual location and audience separately. Local testing requires an isolated loopback server. [Available regions](https://ai.google.dev/gemini-api/docs/available-regions)

## Privacy and failure modes

Each generation requires confirmation. The provider can process the current message and up to two recent successful exchanges, clipped to 180 characters per turn. Free-tier input and output may be reviewed by humans and used by Google to improve products. No journal, mood record, planner, password or saved chat is read into the request. Context lives in page memory and clears on departure, declined consent or an urgent message. Pattern checks catch some personal information and urgent language. They cannot guarantee redaction, safety or crisis detection in any language.

The server limits generation to six calls per minute per warm instance, suppresses matching prompts for ten seconds, allows one attempt, times out after eight seconds and caps output at 384 tokens. Cold starts and multiple instances reset or split these limits. Use an unbilled project with provider quotas. Failed or incomplete output is discarded. Neither API errors nor credentials are displayed.
