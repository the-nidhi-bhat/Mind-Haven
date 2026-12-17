# Chat API

GET /api/chat returns a no-store availability flag. It does not contact Google or verify a key. POST /api/chat accepts same-origin application/json up to 8192 bytes including history. Use the [private test procedure](GEMINI_SETUP.md).

    {"message":"Plan a fictional robot study break","adultDemoConsent":true,"history":[]}

The trimmed message has 1–500 characters. Optional history contains up to four alternating user and assistant turns, beginning with user and ending with assistant. Each content string has 1–180 characters. No extra fields are accepted.

Successful generation returns success true, source gemini and a plain text reply. Local urgent guidance uses source local. Other outcomes return success false. Status 400 indicates malformed input, 403 origin, eligibility or consent failure, 413 excess bytes, 415 unsupported content type, 422 invalid context or privacy refusal, 429 a duplicate or exhausted local budget, and 503 failed generation. The endpoint does not relay raw provider errors.
