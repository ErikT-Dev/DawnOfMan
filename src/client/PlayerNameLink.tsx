import type { ReactElement } from "react";
import type { AccountId } from "../shared/AccountId";
import { HISTORY_PAGE_LINKS } from "./HISTORY_PAGE_LINKS";
import styles from "./PlayerNameLink.module.css";

type Props = {
  readonly account: AccountId | null;
  readonly username: string;
};

export function PlayerNameLink({ account, username }: Props): ReactElement {
  return account === null ? (
    <>{username}</>
  ) : (
    <a
      className={styles["link"]}
      href={`${HISTORY_PAGE_LINKS.matchHistory}${account}`}
      title={`Match history of ${username}`}
    >
      {username}
    </a>
  );
}
