# Chat endpoint

A minimal request for local fallback is `{"message":"hello"}`. POST it to /api/chat using application/json from the same origin. The response contains success, source and reply. A failed request returns success false without provider details. Client code treats absent or invalid generated text as a signal to use the dictionary. See [limits and response codes](GEMINI_INTEGRATION.md).
