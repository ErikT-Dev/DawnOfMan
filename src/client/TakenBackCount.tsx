import { useEffect, useRef, type ReactElement } from "react";
import { countText } from "./countText";
import styles from "./GameScreen.module.css";

type Props = {
  readonly count: number;
};

export function TakenBackCount({ count }: Props): ReactElement {
  const place = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (count > 0) {
      place.current?.scrollIntoView({ block: "nearest" });
    }
  }, [count]);
  return (
    <>
      {count > 0 ? " · " : null}
      <span ref={place} className={styles["tribeTakenBack"]} aria-live="polite">
        {count > 0 ? `Took back ${countText(count, "action", "actions")}` : null}
      </span>
    </>
  );
}
