import type { FaceUpHexView } from "../shared/FaceUpHexView";
import { PLENTY_CHOICES } from "../shared/PLENTY_CHOICES";

export function withPlentyChoice<T extends object>(
  hex: FaceUpHexView | undefined,
  intent: T,
): T | (T & { readonly choice: string }) {
  if (hex?.needsPlentyChoice !== true) {
    return intent;
  }
  const choice = PLENTY_CHOICES[hex.hex % PLENTY_CHOICES.length] ?? PLENTY_CHOICES[0];
  return { ...intent, choice };
}
