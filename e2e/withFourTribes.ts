import * as v from "valibot";
import { SEATS } from "../src/shared/SEATS";
import type { Seat } from "../src/shared/Seat";

type ShownView = Readonly<Record<string, unknown>>;

const TRIBES_SCHEMA = v.looseObject({
  seat: v.picklist(SEATS),
  tribes: v.tupleWithRest([v.looseObject({})], v.looseObject({})),
});

const NOTHING_LEFT = {
  hasLeft: true,
  units: [],
  settlements: [],
  cards: [],
  food: 0,
  influenceCount: 0,
  influence: 0,
  strength: 0,
  age: 0,
};

export function withFourTribes(
  shown: ShownView,
  leavers: ReadonlyArray<Seat>,
  ownSeat: Seat = 1,
): ShownView {
  const view = v.parse(TRIBES_SCHEMA, shown);
  return {
    ...view,
    seat: ownSeat,
    turn: 2,
    waitingChoice: null,
    clock: null,
    tribes: SEATS.map((seat) => ({
      ...view.tribes[0],
      seat,
      ...(leavers.includes(seat) ? NOTHING_LEFT : {}),
    })),
  };
}
