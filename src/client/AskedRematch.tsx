import type { ComponentProps, ReactElement } from "react";
import styles from "./EndOfMatch.module.css";
import { Rematch } from "./Rematch";

export function AskedRematch(props: ComponentProps<typeof Rematch>): ReactElement | null {
  return props.room.rematchQuestionEndsAt === null ? null : (
    <div className={styles["asked"]}>
      <Rematch {...props} />
    </div>
  );
}
