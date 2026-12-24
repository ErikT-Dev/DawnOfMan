const LINE_BREAKS_AND_CONTROLS = /[\p{Cc}\u2028\u2029]/gu;

export function cleanChatText(text: string): string {
  return text.replaceAll(LINE_BREAKS_AND_CONTROLS, " ").trim();
}
