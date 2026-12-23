import { characterCount } from "./characterCount";

const PASSWORD_LENGTH = { least: 8, most: 64 } as const;

export function isValidPassword(password: string): boolean {
  const length = characterCount(password);
  return length >= PASSWORD_LENGTH.least && length <= PASSWORD_LENGTH.most;
}
