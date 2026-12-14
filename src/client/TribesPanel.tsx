import { useState, type ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { Seat } from "../shared/Seat";
import { TribeBoard } from "./TribeBoard";
import { TribesList } from "./TribesList";

type Props = {
  readonly view: PlayerView;
  readonly players: ReadonlyArray<string>;
  readonly onSend: (intent: GameIntent) => void;
};

export function TribesPanel({ view, players, onSend }: Props): ReactElement {
  const [chosenSeat, setChosenSeat] = useState<Seat>(view.seat);
  const shownSeat = view.tribes.some((tribe) => tribe.seat === chosenSeat) ? chosenSeat : view.seat;
  return (
    <>
      <TribesList view={view} players={players} shownSeat={shownSeat} onShowBoard={setChosenSeat} />
      <TribeBoard view={view} seat={shownSeat} players={players} onSend={onSend} />
    </>
  );
}
