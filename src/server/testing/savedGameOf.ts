import { closeWhileAway } from "./closeWhileAway";
import { runningMatchOf } from "./runningMatchOf";
import type { SavedGame } from "./SavedGame";

export async function savedGameOf(names: ReadonlyArray<string>): Promise<SavedGame> {
  const game = await runningMatchOf(names);
  await closeWhileAway(game.id);
  return game;
}
