import { sampleView } from "../../hosts/testing/sampleView";
import type { OwnPiece } from "../../shared/OwnPiece";
import type { PlayerView } from "../../shared/PlayerView";
import { sampleTribe } from "../../shared/testing/sampleTribe";
import type { ShownUnit } from "./ShownUnit";
import { withTileChoices } from "./withTileChoices";

const TILES = ["0,0", "1,0", "2,0", "3,0", "4,0", "5,0"] as const;

let shownVersions = 0;

export function viewOfUnits(
  units: ReadonlyArray<ShownUnit>,
  change: Partial<PlayerView> = {},
): PlayerView {
  shownVersions += 1;
  const view = sampleView(shownVersions);
  const [forest] = view.hexes;
  const pieces: ReadonlyArray<OwnPiece> = [
    ...units.map(({ id, at }): OwnPiece => ({ kind: "unit", id, unitKind: "Human", at })),
    { kind: "settlement", id: 9, level: "village", at: "4,0" },
  ];
  const shown = withTileChoices(
    {
      ...view,
      hexes: TILES.flatMap((at) => (forest?.kind === "face_up" ? [{ ...forest, at }] : [])),
      tribes: [
        sampleTribe(
          1,
          units.map(({ at }) => at),
          { settlements: [{ at: "4,0", level: "village" }] },
        ),
        sampleTribe(2, []),
      ],
      own: { ...view.own, pieces },
      ...change,
    },
    Object.fromEntries([["units", { "0,0": { move: ["3,0"] } }]]),
  );
  const { actionChecks } = shown.own;
  const checks = actionChecks.units.map((check) => ({
    ...check,
    canAct: units.some(({ at, canAct }) => at === check.unit && canAct),
  }));
  return { ...shown, own: { ...shown.own, actionChecks: { ...actionChecks, units: checks } } };
}
