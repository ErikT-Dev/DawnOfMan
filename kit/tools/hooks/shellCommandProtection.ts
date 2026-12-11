import { APPROVAL_FILE } from "../protection/APPROVAL_FILE.ts";
import type { ProtectedChange } from "../protection/ProtectedChange.ts";
import { describeChanges } from "../protection/describeChanges.ts";
import { phaseArgument } from "../protection/phaseArgument.ts";
import { isGitOnly } from "./isGitOnly.ts";
import type { PathProtection } from "./PathProtection.ts";

const APPROVE_TOOL = "approveProtectedTool";

function approvalQuestion(command: string, changes: ReadonlyArray<ProtectedChange>): string {
  const phase = phaseArgument(command);
  const decisions =
    phase === undefined
      ? ""
      : `Approve phase ${phase} before its deploy (WF-19): the decisions under "For the owner's approval" in its phase file, as listed in the chat.\n`;
  const files =
    changes.length === 0
      ? "No protected file changed."
      : `Protected changes (WF-04):\n${describeChanges(changes)}`;
  return `${decisions}${files}`;
}

export function shellCommandProtection(
  command: string,
  waiting: () => ReadonlyArray<ProtectedChange>,
): PathProtection {
  if (command.includes(APPROVE_TOOL)) {
    return { kind: "ask", reason: approvalQuestion(command, waiting()) };
  }
  if (command.includes(APPROVAL_FILE) && !isGitOnly(command)) {
    return {
      kind: "deny",
      reason: `${APPROVAL_FILE} is written only by the approval command (kit/rules/workflow.md WF-04).`,
    };
  }
  return { kind: "free" };
}
