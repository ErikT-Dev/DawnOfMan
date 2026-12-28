import { appendFileSync } from "node:fs";
import { findPassedCheck } from "./findPassedCheck.ts";
import { runCommand } from "./runCommand.ts";

const check = findPassedCheck(runCommand);
console.log(
  check.kind === "found"
    ? `This code already passed Check on ${check.commit}.`
    : "No passed Check run of this code was found, so the check runs now.",
);
const outputFile = process.env["GITHUB_OUTPUT"] ?? "";
if (outputFile !== "") {
  appendFileSync(outputFile, `already-tested=${String(check.kind === "found")}\n`);
}
