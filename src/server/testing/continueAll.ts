import type { SavedGame } from "./SavedGame";
import { sendAs } from "./sendAs";

export async function continueAll({
  code,
  tokens,
}: Pick<SavedGame, "code" | "tokens">): Promise<void> {
  for (const token of tokens) {
    await sendAs(token, "continue_game", { code });
  }
}
