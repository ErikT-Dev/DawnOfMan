import { USERNAME_FIRST_WORDS } from "./USERNAME_FIRST_WORDS";
import { USERNAME_LAST_WORDS } from "./USERNAME_LAST_WORDS";
import { USERNAME_MIDDLE_WORDS } from "./USERNAME_MIDDLE_WORDS";

function randomWordOf(words: ReadonlyArray<string>): string {
  const random = crypto.getRandomValues(new Uint32Array(1))[0] ?? 0;
  return words[random % words.length] ?? "";
}

export function randomUsername(): string {
  return [USERNAME_FIRST_WORDS, USERNAME_MIDDLE_WORDS, USERNAME_LAST_WORDS]
    .map(randomWordOf)
    .join(" ");
}
