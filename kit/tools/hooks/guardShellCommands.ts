import { isRecord } from "../protection/isRecord.ts";
import { unapprovedChanges } from "../protection/unapprovedChanges.ts";
import { enterProjectRoot } from "./enterProjectRoot.ts";
import { readHookInput } from "./readHookInput.ts";
import { shellCommandProtection } from "./shellCommandProtection.ts";
import { writeDecision } from "./writeDecision.ts";

export async function guardShellCommands(): Promise<void> {
  try {
    enterProjectRoot();
    const input = await readHookInput();
    const toolInput = input["tool_input"];
    const command = isRecord(toolInput) ? toolInput["command"] : undefined;
    if (typeof command === "string") {
      writeDecision(shellCommandProtection(command, unapprovedChanges));
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    writeDecision({ kind: "deny", reason: `The shell-command guard failed: ${message}` });
  }
}

await guardShellCommands();
