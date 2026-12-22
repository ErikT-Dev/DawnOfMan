import { DOMESTICATION_COST } from "../shared/DOMESTICATION_COST";
import { DOMESTICATION_EXTRAS } from "../shared/DOMESTICATION_EXTRAS";
import { DOMESTICATIONS } from "../shared/DOMESTICATIONS";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { TribeView } from "../shared/TribeView";
import { canPayKeepingHealth } from "./canPayKeepingHealth";
import { faceUpHexAt } from "./faceUpHexAt";

export function domesticateIntents(view: PlayerView, tribe: TribeView): ReadonlyArray<GameIntent> {
  if (
    !tribe.unlocked.includes("domestication") ||
    !canPayKeepingHealth(tribe, [DOMESTICATION_COST])
  ) {
    return [];
  }
  const kinds = DOMESTICATIONS.filter(
    (kind) => !tribe.domesticated.some((done) => done.kind === kind),
  );
  return tribe.units
    .filter((unit) => unit.kind === "Human")
    .flatMap((unit) =>
      kinds
        .filter((kind) => faceUpHexAt(view, unit.at)?.extra === DOMESTICATION_EXTRAS[kind])
        .map((kind): GameIntent => ({ type: "domesticate", kind, unit: unit.at, at: unit.at })),
    );
}
