import { useEffect, useRef, type ReactElement } from "react";
import styles from "./SiteScreens.module.css";

type Props = {
  readonly text: string;
};

export function SiteNotice({ text }: Props): ReactElement {
  const notice = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    notice.current?.scrollIntoView({ block: "nearest" });
  }, [text]);
  return (
    <p ref={notice} className={styles["notice"]} role="alert">
      {text}
    </p>
  );
}
