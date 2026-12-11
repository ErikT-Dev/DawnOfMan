import { writeFileSync } from "node:fs";
import { APPROVAL_FILE } from "./APPROVAL_FILE.ts";
import { currentFingerprints } from "./currentFingerprints.ts";
import { describeChanges } from "./describeChanges.ts";
import { phaseArgument } from "./phaseArgument.ts";
import { unapprovedChanges } from "./unapprovedChanges.ts";

const phase = phaseArgument(process.argv.slice(2).join(" "));
const changes = unapprovedChanges();
const record = {
  ...(phase === undefined ? {} : { phase }),
  approvedOn: new Date().toISOString().slice(0, 10),
  approved: currentFingerprints(),
};
writeFileSync(APPROVAL_FILE, `${JSON.stringify(record, undefined, 2)}\n`);
console.log(
  changes.length === 0
    ? "Protected files: nothing was waiting for approval."
    : `The owner approved these protected changes:\n${describeChanges(changes)}`,
);
