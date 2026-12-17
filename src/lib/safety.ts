export type Turn = { role: "user" | "assistant"; content: string };
export const unavailable =
  "Gemini is unavailable for this session. Try again later or type ‘breathing’ for a local exercise.";
export const privacyNotice =
  "Please use fictional, non-sensitive study examples only. No message sent to Gemini.";
export function restricted(text: string) {
  return /@|https?:|(?:\d[ .()-]*){7}|\b(?:password|api[_ ]?key|address|diagnos\w*|prescri\w*|medication|dosage|medical advice|my name is|i am (?:[0-9]|1[0-7]) years old)\b/i.test(
    text,
  );
}
export function urgent(text: string) {
  return /suicid|self[ -]?harm|kill myself|hurt myself|end my life|want to die|immediate danger|आत्महत्या|ಆತ್ಮಹತ್ಯೆ/i.test(
    text,
  );
}
export const safetyReply =
  "Your safety matters. If you might act on these thoughts or are in immediate danger, contact local emergency services now. Move away from anything dangerous and ask someone you trust to stay with you.";
