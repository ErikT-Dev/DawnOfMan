import type { ReactElement } from "react";
import { GameIcon } from "./icons/GameIcon";
import styles from "./Lobby.module.css";
import site from "./site.module.css";

type Props = {
  readonly username: string | null;
  readonly usernameInField: string;
  readonly onChooseUsername: (username: string) => void;
};

const USERNAME_MAX_LENGTH = 20;

export function LobbyPlayer({ username, usernameInField, onChooseUsername }: Props): ReactElement {
  if (username !== null) {
    return (
      <p className={`${site["text"] ?? ""} ${styles["identity"] ?? ""}`}>
        <GameIcon name="Human" label={null} tone="current" />
        <span>
          Playing as <strong className={styles["username"]}>{username}</strong>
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
