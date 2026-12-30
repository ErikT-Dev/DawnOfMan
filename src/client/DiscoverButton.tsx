import type { ReactElement } from "react";
import { cardTechsOf } from "../shared/cardTechsOf";
import type { HeldCard } from "../shared/HeldCard";
import { ButtonText } from "./ButtonText";
import styles from "./DiscoveriesWindow.module.css";
import dialog from "./GameDialog.module.css";

type Props = {
  readonly held: HeldCard;
  readonly text: string;
  readonly picked: ReadonlyArray<string>;
  readonly canAct: boolean;
  readonly onDiscover: () => void;
};

export function DiscoverButton(props: Props): ReactElement | null {
  const { held, text, picked, canAct, onDiscover } = props;
  const names = cardTechsOf(held.card).map(({ name }) => name);
  if (names.every((name) => held.discovered.includes(name))) {
    return null;
  }
  return (
    <button
      type="button"
      className={`${dialog["button"] ?? ""} ${styles["cardAction"] ?? ""}`}
      aria-label={`${text}, card ${String(held.card)}`}
      disabled={!canAct || !names.some((name) => picked.includes(name))}
      onClick={onDiscover}
    >
      <ButtonText text={text} />
    </button>
  );
}
