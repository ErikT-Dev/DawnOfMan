const USERNAME_PATTERN = /^[A-Za-z0-9_-](?:[A-Za-z0-9_-]| (?! ))*[A-Za-z0-9_-]$/u;
const USERNAME_LENGTH = { least: 3, most: 20 } as const;
const RESERVED_USERNAMES = ["deleted player"] as const;

export function isValidUsername(username: string): boolean {
  return (
    username.length >= USERNAME_LENGTH.least &&
    username.length <= USERNAME_LENGTH.most &&
    USERNAME_PATTERN.test(username) &&
    !RESERVED_USERNAMES.some((reserved) => reserved === username.toLowerCase())
  );
}
