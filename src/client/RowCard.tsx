import type { ReactElement } from "react";
import { cardTechsOf } from "../shared/cardTechsOf";
import styles from "./DiscoveriesWindow.module.css";
import { DiscoveryCard } from "./DiscoveryCard";
import { DiscoveryCardTech } from "./DiscoveryCardTech";
import dialog from "./GameDialog.module.css";
import { StatText } from "./icons/StatText";

type Props = {
  readonly card: number;
  readonly price: string;
  readonly canTake: boolean;
  readonly onTake: () => void;
};

export function RowCard({ card, price, canTake, onTake }: Props): ReactElement {
  const takeText = `Take · ${price}`;
  const takeButton = (
    <button
      type="button"
      className={`${dialog["button"] ?? ""} ${styles["cardAction"] ?? ""}`}
      aria-label={`${takeText}, card ${String(card)}`}
      disabled={!canTake}
      onClick={onTake}
    >
      <StatText text={takeText} tone="own-light" />
    </button>
  );
  return (
    <DiscoveryCard card={card} look="paper" action={takeButton}>
      {cardTechsOf(card).map((tech) => (
        <DiscoveryCardTech
          key={tech.name}
          card={card}
          tech={tech}
          tone="own-dark"
          isDiscovered={false}
          heading={<b>{tech.name}</b>}
        >
          {null}
        </DiscoveryCardTech>
      ))}
    </DiscoveryCard>
  );
}
