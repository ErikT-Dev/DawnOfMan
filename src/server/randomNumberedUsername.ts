import { USERNAME_LAST_WORDS } from "./USERNAME_LAST_WORDS";

const NUMBER_VALUES = 1_000_000_000;

export function randomNumberedUsername(): string {
  const [word = 0, number = 0] = crypto.getRandomValues(new Uint32Array(2));
  const lastWord = USERNAME_LAST_WORDS[word % USERNAME_LAST_WORDS.length] ?? "Hunter";
  return `${lastWord} ${String(number % NUMBER_VALUES)}`;
}
