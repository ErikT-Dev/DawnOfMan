import { useState, type ReactElement } from "react";
import type { ForageIntent } from "../shared/ForageIntent";
import type { HexKey } from "../shared/HexKey";
import type { PlayerView } from "../shared/PlayerView";
import type { PlentyChoice } from "../shared/PlentyChoice";
import type { Resource } from "../shared/Resource";
import { ButtonText } from "./ButtonText";
import { forageOptionFields } from "./forageOptionFields";
import { GameDialog } from "./GameDialog";
import { ignoreHeldKey } from "./ignoreHeldKey";
import { needsPlentyChoice } from "./needsPlentyChoice";
import { ownGiveUp } from "./ownGiveUp";
import { OwnGiveUpChoice } from "./OwnGiveUpChoice";
import { PlentyChoiceField } from "./PlentyChoiceField";
import site from "./site.module.css";
import { withMissingFoodPrice } from "./withMissingFoodPrice";

type Props = {
  readonly view: PlayerView;
  readonly at: HexKey;
  readonly onForage: (intent: ForageIntent) => void;
  readonly onCancel: () => void;
};

export function ForageWindow({ view, at, onForage, onCancel }: Props): ReactElement {
  const [giveUp, setGiveUp] = useState<Resource | null>(null);
  const [plentyChoice, setPlentyChoice] = useState<PlentyChoice>("Food");
  const options = { makeRoom: ownGiveUp(view, giveUp), plentyChoice };
  return (
    <GameDialog title="Forage" size="narrow" closeLabel="Cancel" onClose={onCancel}>
      {needsPlentyChoice(view, at) ? (
        <PlentyChoiceField chosen={plentyChoice} onChoose={setPlentyChoice} />
      ) : null}
      {view.own.overflowingForages.includes(at) ? (
        <OwnGiveUpChoice
          view={view}
          label="Give up when foraging fills the pool"
          giveUp={giveUp}
          onChoose={setGiveUp}
        />
      ) : null}
      <button
        type="button"
        className={site["primaryButton"]}
        onKeyDown={ignoreHeldKey}
        onClick={() => {
          onForage({ type: "forage", at, ...forageOptionFields(view, at, options) });
        }}
      >
        <ButtonText text={withMissingFoodPrice(view, "Forage", { type: "forage", at })} />
      </button>
    </GameDialog>
  );
}
