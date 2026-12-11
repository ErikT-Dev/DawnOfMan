import { APPROVE_COMMAND } from "./APPROVE_COMMAND.ts";
import { describeChanges } from "./describeChanges.ts";
import { unapprovedChanges } from "./unapprovedChanges.ts";

const isRequired = process.argv.includes("--required");
const changes = unapprovedChanges();
if (changes.length === 0) {
  console.log("Protected files: every change is approved by the owner.");
} else if (isRequired) {
  console.log(
    `Protected files changed without the owner's approval (WF-04); nothing deploys until they are approved:\n${describeChanges(changes)}\nThe owner approves them together: \`${APPROVE_COMMAND}\`.`,
  );
  process.exitCode = 1;
} else {
  console.log(
    `Protected changes waiting for the owner's approval before the next deploy (WF-04):\n${describeChanges(changes)}`,
  );
}
