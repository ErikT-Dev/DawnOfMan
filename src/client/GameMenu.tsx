import type { ReactElement, ReactNode } from "react";
import { ACCOUNT_PAGE_HASHES } from "./ACCOUNT_PAGE_HASHES";
import { GameDialog } from "./GameDialog";
import styles from "./GameDialog.module.css";
import { RULES_PAGE_PATH } from "./RULES_PAGE_PATH";

type Props = {
  readonly isGuest: boolean;
  readonly onClose: () => void;
  readonly matchItems: ReactNode;
  readonly children: ReactNode;
};

export function GameMenu({ isGuest, onClose, matchItems, children }: Props): ReactElement {
  return (
    <GameDialog title="Game menu" size="narrow" onClose={onClose}>
      <ul className={styles["menu"]} aria-label="Game menu">
        <li>
          <a className={styles["menuLink"]} href={RULES_PAGE_PATH} target="_blank" rel="noreferrer">
            Rules
          </a>
        </li>
        {isGuest ? (
          <li>
            <a className={styles["menuLink"]} href={ACCOUNT_PAGE_HASHES.signUp} onClick={onClose}>
              Sign up
            </a>
          </li>
        ) : null}
        <li>
          <a
            className={styles["menuLink"]}
            href={ACCOUNT_PAGE_HASHES.accountSettings}
            onClick={onClose}
          >
            Account settings
          </a>
        </li>
        {matchItems}
      </ul>
      {children}
    </GameDialog>
  );
}
