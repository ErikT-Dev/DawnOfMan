import type { ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { PlayerView } from "../../shared/PlayerView";
import { SettlementMarker } from "./SettlementMarker";
import { UnitMarker } from "./UnitMarker";

type Props = {
  readonly view: PlayerView;
  readonly onChoose: (at: HexKey) => void;
};

export function MapPieces({ view, onChoose }: Props): ReactElement {
  return (
    <>
      {view.tribes.flatMap((tribe) =>
        tribe.settlements.map((settlement) => (
          <SettlementMarker
            key={settlement.at}
            seat={tribe.seat}
            level={settlement.level}
            at={settlement.at}
            onChoose={onChoose}
          />
        )),
      )}
      {view.tribes.flatMap((tribe) =>
        tribe.units.map((unit) => (
          <UnitMarker key={unit.at} seat={tribe.seat} at={unit.at} onChoose={onChoose} />
        )),
      )}
    </>
  );
}
