import { useId, type ComponentProps, type ReactElement } from "react";
import styles from "./GameScreen.module.css";
import { TribesList } from "./TribesList";

type Props = ComponentProps<typeof TribesList>;

export function TribesPanel(props: Props): ReactElement {
  const headingId = useId();
  return (
    <section className={styles["tribesPanel"]} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles["panelTitle"]}>
        Tribes
      </h2>
      <TribesList {...props} />
    </section>
  );
}
