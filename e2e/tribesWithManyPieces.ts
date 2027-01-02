import * as v from "valibot";
import { withFourTribes } from "./withFourTribes";

const PIECE_COUNT = 10;

const TRIBES_SCHEMA = v.looseObject({
  tribes: v.array(
    v.looseObject({ units: v.array(v.looseObject({})), settlements: v.array(v.unknown()) }),
  ),
});

type ShownView = Parameters<typeof withFourTribes>[0];

export function tribesWithManyPieces(shown: ShownView): ShownView {
  const view = v.parse(TRIBES_SCHEMA, withFourTribes(shown, []));
  const tribes = view.tribes.map((tribe) => ({
    ...tribe,
    units: Array.from({ length: PIECE_COUNT }, (unused, index) => ({
      ...tribe.units[0],
      id: index + 1,
    })),
    settlements: Array.from({ length: PIECE_COUNT }, (unused, index) => ({
      level: "settlement",
      at: tribe.units[0]?.["at"],
      id: PIECE_COUNT + index + 1,
    })),
  }));
  return { ...view, tribes };
}
