import { randomItemOf } from "./randomItemOf";
import { USERNAME_FIRST_WORDS } from "./USERNAME_FIRST_WORDS";
import { USERNAME_LAST_WORDS } from "./USERNAME_LAST_WORDS";
import { USERNAME_MIDDLE_WORDS } from "./USERNAME_MIDDLE_WORDS";

export function randomUsername(): string {
  return [
    randomItemOf(USERNAME_FIRST_WORDS),
    randomItemOf(USERNAME_MIDDLE_WORDS),
    randomItemOf(USERNAME_LAST_WORDS),
  ].join(" ");
}
