/** A game can run visually even when the browser denies Web Audio. */
export function createToneSource() {
  let context: AudioContext | undefined;
  function audio() {
    if (!window.AudioContext) return;
    try {
      context ??= new AudioContext();
      if (context.state === "suspended") void context.resume().catch(() => {});
      return context;
    } catch {
      return;
    }
  }
  function dispose() {
    window.removeEventListener("pagehide", onHide);
    void context?.close().catch(() => {});
    context = undefined;
  }
  function onHide(event: PageTransitionEvent) {
    if (!event.persisted) dispose();
  }
  window.addEventListener("pagehide", onHide);
  return Object.assign(audio, { dispose });
}
