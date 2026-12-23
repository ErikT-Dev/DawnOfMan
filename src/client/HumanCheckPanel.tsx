import { useEffect, useRef, type ReactElement } from "react";
import type { HumanCheckAnswer } from "./HumanCheckAnswer";
import styles from "./HumanCheckPanel.module.css";
import type { OpenHumanCheckWidget } from "./OpenHumanCheckWidget";
import site from "./site.module.css";

type Props = {
  readonly openWidget: OpenHumanCheckWidget;
  readonly onAnswer: (answer: HumanCheckAnswer) => void;
};

export function HumanCheckPanel({ openWidget, onAnswer }: Props): ReactElement {
  const panel = useRef<HTMLElement>(null);
  const widget = useRef<HTMLDivElement>(null);
  useEffect(() => {
    panel.current?.focus();
    return widget.current === null ? undefined : openWidget(widget.current, onAnswer);
  }, [openWidget, onAnswer]);
  useEffect(() => {
    function cancel(): void {
      onAnswer({ kind: "cancelled" });
    }
    window.addEventListener("hashchange", cancel);
    return () => {
      window.removeEventListener("hashchange", cancel);
    };
  }, [onAnswer]);
  return (
    <section
      ref={panel}
      className={`${site["panel"] ?? ""} ${styles["panel"] ?? ""}`}
      aria-labelledby="human-check-heading"
      tabIndex={-1}
    >
      <h2 id="human-check-heading" className={site["subtitle"]}>
        Checking that you are a person
      </h2>
      <p className={site["text"]}>This takes a moment. If a box to tick appears here, tick it.</p>
      <div ref={widget} className={styles["widget"]} />
      <button
        type="button"
        className={site["link"]}
        onClick={() => {
          onAnswer({ kind: "cancelled" });
        }}
      >
        Cancel
      </button>
    </section>
  );
}
