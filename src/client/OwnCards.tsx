import type { ReactElement } from "react";
import { cardTechsOf } from "../shared/cardTechsOf";
import { DISCOVER_COST } from "../shared/DISCOVER_COST";
import type { GameIntent } from "../shared/GameIntent";
import type { TribeView } from "../shared/TribeView";
import styles from "./DiscoveriesWindow.module.css";
import { discoverIntent } from "./discoverIntent";
import { DiscoverButton } from "./DiscoverButton";
import { DiscoveryCard } from "./DiscoveryCard";
import { FreeHoldingPlace } from "./FreeHoldingPlace";
import dialog from "./GameDialog.module.css";
import { hexEffectText } from "./hexEffectText";
import { StatText } from "./icons/StatText";
import { OwnCardTech } from "./OwnCardTech";
import { useTechPicks } from "./useTechPicks";

type Props = {
  readonly tribe: TribeView;
  readonly gatheringOptions: ReadonlyArray<string>;
  readonly canAct: boolean;
  readonly onSend: (intent: GameIntent) => void;
};

const DISCOVER_PRICE = hexEffectText({ Idea: -DISCOVER_COST.idea, Action: -DISCOVER_COST.action });

function discoverNote(ideas: number): string {
  return `You hold ${String(ideas)} Idea · Discover: ${DISCOVER_PRICE}, 1 discovery`;
}

export function OwnCards({ tribe, gatheringOptions, canAct, onSend }: Props): ReactElement {
  const picks = useTechPicks(tribe, gatheringOptions);
  const { cards, holdingPlaces, resources } = tribe;
  const freePlaces = Array.from(
    { length: Math.max(0, holdingPlaces - cards.length) },
    (nothing, place) => place,
  );
  function discover(): void {
    if (picks.picked !== null) {
      onSend(discoverIntent(picks.picked, picks.option));
      picks.clear();
    }
  }
  return (
    <section className={styles["part"]}>
      <div className={styles["partHeader"]}>
        <h3 className={dialog["label"]}>
          Your cards · {cards.length} of {holdingPlaces} holding places
        </h3>
        <p className={dialog["note"]}>
          <StatText text={discoverNote(resources.Idea)} tone="own-light" />
        </p>
      </div>
      <ul className={styles["cards"]} aria-label="Cards held">
        {cards.map((held) => (
          <DiscoveryCard
            key={held.card}
            card={held.card}
            look="held"
            action={
              <DiscoverButton
                held={held}
                picked={picks.picked}
                canAct={canAct}
                onDiscover={discover}
              />
            }
          >
            {cardTechsOf(held.card).map((tech) => (
              <OwnCardTech
                key={tech.name}
                held={held}
                tech={tech}
                gatheringOptions={gatheringOptions}
                canPick={canAct}
                picks={picks}
              />
            ))}
          </DiscoveryCard>
        ))}
        {freePlaces.map((place) => (
          <FreeHoldingPlace key={`free-${String(place)}`} />
        ))}
      </ul>
    </section>
  );
}
