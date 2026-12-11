export const CHECK_STEPS = [
  "protected",
  "typecheck",
  "lint",
  "arch",
  "unused",
  "dupes",
  "secrets",
  "harness:check",
  "harness",
  "test",
  "size",
] as const;
