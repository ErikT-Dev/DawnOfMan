import type { PathProtection } from "./PathProtection.ts";

export function writeDecision(protection: PathProtection): void {
  if (protection.kind === "free") {
    return;
  }
  const decision = {
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: protection.kind,
      permissionDecisionReason: protection.reason,
    },
  };
  process.stdout.write(JSON.stringify(decision));
}
