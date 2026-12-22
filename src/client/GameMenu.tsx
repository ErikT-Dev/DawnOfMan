import type { ReactElement, ReactNode } from "react";
import { GameDialog } from "./GameDialog";
import styles from "./GameDialog.module.css";
import { RULES_PAGE_PATH } from "./RULES_PAGE_PATH";

type Props = {
  readonly onClose: () => void;
  readonly children: ReactNode;
};

export function GameMenu({ onClose, children }: Props): ReactElement {
  return (
    <GameDialog title="Game menu" size="narrow" onClose={onClose}>
      <ul className={styles["menu"]} aria-label="Game menu">
        <li>
          <a className={styles["menuLink"]} href={RULES_PAGE_PATH} target="_blank" rel="noreferrer">
            Rules
          </a>
        </li>
      </ul>
      {children}
    </GameDialog>
  );
}
