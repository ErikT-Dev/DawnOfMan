import type { ScoutingChoice } from "./ScoutingChoice";

export function withoutTiles(scouting: ScoutingChoice): ScoutingChoice {
  const { choice } = scouting;
  return {
    ...scouting,
    choice: { ...choice, id: `${choice.id} sent`, tiles: [], closedTiles: [] },
    canCancel: false,
  };
}
