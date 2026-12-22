import type { ReactElement, ReactNode } from "react";
import { GameDialog } from "./GameDialog";
import styles from "./GameDialog.module.css";

type Props = {
  readonly onClose: () => void;
  readonly children: ReactNode;
};

export function GameMenu({ onClose, children }: Props): ReactElement {
  return (
    <GameDialog title="Game menu" size="narrow" onClose={onClose}>
      <ul className={styles["menu"]} aria-label="Game menu">
        <li>
          <a className={styles["menuLink"]} href="/rules/" target="_blank" rel="noreferrer">
            Rules
          </a>
        </li>
      </ul>
      {children}
    </GameDialog>
  );
}
