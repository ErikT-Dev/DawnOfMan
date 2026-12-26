import { TRADITIONS } from "../shared/TRADITIONS";
import type { TribeView } from "../shared/TribeView";
import type { TrackRow } from "./TrackRow";

function list(name: string, items: ReadonlyArray<string | number>): ReadonlyArray<TrackRow> {
  return items.length === 0 ? [] : [{ name, value: items.map(String).join(", ") }];
}

function adoptedTraditions({ traditions }: TribeView): ReadonlyArray<string> {
  return TRADITIONS.filter((tradition) => traditions[tradition] > 0).map((tradition) =>
    traditions[tradition] === 1 ? tradition : `${tradition} ${String(traditions[tradition])} times`,
  );
}

export function trackLinesOf(tribe: TribeView): ReadonlyArray<TrackRow> {
  return [
    { name: "Exhaustion counters", value: `${String(tribe.exhaustionCounters)} in supply` },
    {
      name: "Holding places",
      value: `${String(tribe.cards.length)} of ${String(tribe.holdingPlaces)} used`,
    },
    ...list("Mastered ages", tribe.masteredAges),
    ...list("Home terrain", tribe.homeTerrain === null ? [] : [tribe.homeTerrain]),
    ...list("Unlocked", tribe.unlocked),
    ...list("Traditions", adoptedTraditions(tribe)),
    ...list("Spirit guidance", tribe.spiritGuidance),
    ...list("Lost settlements", tribe.lostSettlements),
    ...list(
      "Domesticated",
      tribe.domesticated.map(({ kind }) => kind),
    ),
  ];
}
