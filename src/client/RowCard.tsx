import type { ReactElement } from "react";
import { cardTechsOf } from "../shared/cardTechsOf";
import { ActionButton } from "./ActionButton";
import { ButtonText } from "./ButtonText";
import styles from "./DiscoveriesWindow.module.css";
import { DiscoveryCard } from "./DiscoveryCard";
import { DiscoveryCardTech } from "./DiscoveryCardTech";
import dialog from "./GameDialog.module.css";

type Props = {
  readonly card: number;
  readonly price: string;
  readonly whyNot: string | null;
  readonly onTake: () => void;
};

export function RowCard({ card, price, whyNot, onTake }: Props): ReactElement {
  const takeText = `Take · ${price}`;
  const takeButton = (
    <ActionButton
      whyNot={whyNot}
      className={`${dialog["button"] ?? ""} ${styles["cardAction"] ?? ""}`}
      label={`${takeText}, card ${String(card)}`}
      onClick={onTake}
    >
      <ButtonText text={takeText} />
    </ActionButton>
  );
  return (
    <DiscoveryCard card={card} look="paper" action={takeButton}>
      {cardTechsOf(card).map((tech) => (
        <DiscoveryCardTech
          key={tech.name}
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
