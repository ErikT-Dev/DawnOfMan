import { useState } from "react";
import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";

export type ShownTribe = {
  readonly shownSeat: Seat;
  readonly showTribe: (seat: Seat) => void;
};

export function useShownTribe(view: PlayerView): ShownTribe {
  const [chosenSeat, setChosenSeat] = useState<Seat>(view.seat);
  const shownSeat = view.tribes.some((tribe) => tribe.seat === chosenSeat) ? chosenSeat : view.seat;
  return { shownSeat, showTribe: setChosenSeat };
}
