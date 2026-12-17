export const demoQuestions = [
  "Can you suggest a simple study routine?",
  "How can a fictional student plan a revision break?",
  "What are three ways to organize a study desk?",
] as const;
export function urgent(text: string) {
  return /suicid|self[ -]?harm|kill myself|hurt myself|end my life|want to die|immediate danger|आत्महत्या|ಆತ್ಮಹತ್ಯೆ/i.test(
    text,
  );
}
export const safetyReply =
  "Your safety matters. If you might act on these thoughts or are in immediate danger, contact local emergency services now. Move away from anything dangerous and ask someone you trust to stay with you.";
