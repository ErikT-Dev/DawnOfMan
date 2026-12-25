import { useEffect, useRef, type ReactElement } from "react";
import { MatchNotice } from "./MatchNotice";
import styles from "./SiteScreens.module.css";

type Props = {
  readonly text: string | null;
  readonly onDismiss: (() => void) | null;
};

export function SiteNotice({ text, onDismiss }: Props): ReactElement | null {
  const notice = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    notice.current?.scrollIntoView({ block: "nearest" });
  }, [text]);
  if (text === null) {
    return null;
  }
  return onDismiss === null ? (
    <p ref={notice} className={styles["notice"]} role="alert">
      {text}
    </p>
  ) : (
    <MatchNotice text={text} onDismiss={onDismiss} />
  );
}
