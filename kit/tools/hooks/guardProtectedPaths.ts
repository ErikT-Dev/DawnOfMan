import { readKitSettings } from "../protection/readKitSettings.ts";
import { editedFilePath } from "./editedFilePath.ts";
import { enterProjectRoot } from "./enterProjectRoot.ts";
import { protectionOf } from "./protectionOf.ts";
import { readHookInput } from "./readHookInput.ts";
import { writeDecision } from "./writeDecision.ts";

export async function guardProtectedPaths(): Promise<void> {
  try {
    enterProjectRoot();
    const path = editedFilePath(await readHookInput());
    if (path !== undefined) {
      writeDecision(protectionOf(path, readKitSettings()));
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    writeDecision({ kind: "deny", reason: `The protected-paths guard failed: ${message}` });
  }
}

await guardProtectedPaths();
