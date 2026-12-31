import { useId, type ReactElement, type ReactNode } from "react";
import styles from "./ActionButton.module.css";
import { StatText } from "./icons/StatText";
import { tooltipPlace } from "./tooltipPlace";
import { useBesideWhilePointed } from "./useBesideWhilePointed";
import { useScreenScale } from "./useScreenScale";

type Props = {
  readonly whyNot: string | null;
  readonly className: string | undefined;
  readonly label?: string;
  readonly explainedBy?: string;
  readonly isWaiting?: boolean;
  readonly onClick: () => void;
  readonly children: ReactNode;
};

export function ActionButton(props: Props): ReactElement {
  const { whyNot, className, label, explainedBy, isWaiting = false, onClick, children } = props;
  const reasonId = useId();
  const scale = useScreenScale();
  const { button, beside, show, hide } = useBesideWhilePointed();
  const screen = { width: window.innerWidth, height: window.innerHeight, scale };
  return (
    <>
      <button
        ref={button}
        type="button"
        className={className}
        aria-label={label}
        aria-disabled={whyNot !== null}
        aria-describedby={whyNot === null ? explainedBy : reasonId}
        disabled={isWaiting}
        onMouseEnter={show}
        onMouseLeave={hide}
        onFocus={show}
        onBlur={hide}
        onClick={whyNot === null ? onClick : undefined}
      >
        {children}
      </button>
      {whyNot === null ? null : (
        <span
          id={reasonId}
          role="tooltip"
          className={styles["whyNot"]}
          hidden={beside === null}
          style={beside === null ? undefined : tooltipPlace(beside, screen)}
        >
          <StatText text={whyNot} tone="own-light" />
        </span>
      )}
    </>
  );
}
