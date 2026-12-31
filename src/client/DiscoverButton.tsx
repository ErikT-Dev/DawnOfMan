import type { ReactElement } from "react";
import type { ActionCheck } from "../shared/ActionCheck";
import { cardTechsOf } from "../shared/cardTechsOf";
import type { HeldCard } from "../shared/HeldCard";
import { ActionButton } from "./ActionButton";
import { ButtonText } from "./ButtonText";
import styles from "./DiscoveriesWindow.module.css";
import dialog from "./GameDialog.module.css";
import { whyNotText } from "./whyNotText";

type Props = {
  readonly held: HeldCard;
  readonly picked: string | null;
  readonly check: ActionCheck;
  readonly onDiscover: () => void;
};

const NOTHING_CHOSEN = "Choose a discovery on this card first.";

export function DiscoverButton(props: Props): ReactElement | null {
  const { held, picked, check, onDiscover } = props;
  const names = cardTechsOf(held.card).map(({ name }) => name);
  if (names.every((name) => held.discovered.includes(name))) {
    return null;
  }
  const isChosenHere = names.some((name) => name === picked);
  return (
    <ActionButton
      whyNot={whyNotText(check) ?? (isChosenHere ? null : NOTHING_CHOSEN)}
      className={`${dialog["button"] ?? ""} ${styles["cardAction"] ?? ""}`}
      label={`Discover, card ${String(held.card)}`}
      onClick={onDiscover}
    >
      <ButtonText text="Discover" />
    </ActionButton>
  );
}
