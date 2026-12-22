import type { ReactElement } from "react";
import type { HexKey } from "../../shared/HexKey";
import type { PlayerView } from "../../shared/PlayerView";
import type { UnitView } from "../../shared/UnitView";
import { settlementOnHex } from "../settlementOnHex";
import type { MapModel } from "./MapModel";
import type { MapModels } from "./MapModels";
import { SettlementMarker } from "./SettlementMarker";
import { UnitMarker } from "./UnitMarker";
import { unitModelNameOf } from "./unitModelNameOf";

type Props = {
  readonly view: PlayerView;
  readonly models: MapModels | null;
  readonly onChoose: (at: HexKey) => void;
};

function unitModelOf(models: MapModels | null, unit: UnitView): MapModel | null {
  return models === null ? null : (models[unitModelNameOf(unit)] ?? null);
}

export function MapPieces({ view, models, onChoose }: Props): ReactElement {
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
          <UnitMarker
            key={unit.at}
            seat={tribe.seat}
            unit={unit}
            model={unitModelOf(models, unit)}
            isBesideASettlement={settlementOnHex(view, unit.at) !== null}
            onChoose={onChoose}
          />
        )),
      )}
    </>
  );
}
