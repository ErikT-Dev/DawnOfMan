import { useState, type ReactElement } from "react";
import type { GameIntent } from "../shared/GameIntent";
import type { PlayerView } from "../shared/PlayerView";
import type { Resource } from "../shared/Resource";
import type { TribeView } from "../shared/TribeView";
import { HeldCards } from "./HeldCards";
import { isFreeToAct } from "./isFreeToAct";
import { isStillPlaying } from "./isStillPlaying";
import { ownGiveUp } from "./ownGiveUp";
import { OwnGiveUpChoice } from "./OwnGiveUpChoice";
import { whyNotCard } from "./whyNotCard";

type Props = {
  readonly view: PlayerView;
  readonly tribe: TribeView;
  readonly onSend: (intent: GameIntent) => void;
};

export function StealableCards({ view, tribe, onSend }: Props): ReactElement {
  const [chosenGiveUp, setChosenGiveUp] = useState<Resource | null>(null);
  const giveUp = ownGiveUp(view, chosenGiveUp);
  function steal(card: number): void {
    onSend(
      giveUp === null
        ? { type: "steal_card", card }
        : { type: "steal_card", card, makeRoom: giveUp },
    );
  }
  return (
    <>
      {isFreeToAct(view) ? (
        <OwnGiveUpChoice
          view={view}
          label="Give up when a stolen card's bonus fills the pool"
          giveUp={giveUp}
          onChoose={setChosenGiveUp}
        />
      ) : null}
      <HeldCards
        label="Cards held"
        cards={tribe.cards}
        stealPrices={isStillPlaying(view) ? view.own.stealPrices : []}
        whyNotSteal={(card) => whyNotCard(view.own.actionChecks.stealCards, card)}
        onSteal={steal}
      />
      <HeldCards
        label="Complete cards"
        cards={tribe.complete}
        stealPrices={[]}
        whyNotSteal={() => null}
        onSteal={steal}
      />
    </>
  );
}
