import type { ReactElement } from "react";
import type { SiteView } from "../shared/SiteView";
import styles from "./Lobby.module.css";
import { PlayerIconImage } from "./PlayerIconImage";
import { PlayerNameLink } from "./PlayerNameLink";
import site from "./site.module.css";

type Props = {
  readonly view: SiteView | null;
  readonly usernameInField: string;
  readonly onChooseUsername: (username: string) => void;
};

const USERNAME_MAX_LENGTH = 20;

export function LobbyPlayer({ view, usernameInField, onChooseUsername }: Props): ReactElement {
  if (view !== null) {
    return (
      <p className={`${site["text"] ?? ""} ${styles["identity"] ?? ""}`}>
        <PlayerIconImage icon={view.icon} size="medium" />
        <span>
          Playing as{" "}
          <strong className={styles["username"]}>
            <PlayerNameLink account={view.account} username={view.username} />
          </strong>
        </span>
      </p>
    );
  }
  return (
    <label className={`${site["field"] ?? ""} ${styles["usernameField"] ?? ""}`}>
      <span className={site["label"]}>Username</span>
      <input
        className={site["input"]}
        value={usernameInField}
        maxLength={USERNAME_MAX_LENGTH}
        autoComplete="nickname"
        onChange={(event) => {
          onChooseUsername(event.target.value);
        }}
      />
    </label>
  );
}
