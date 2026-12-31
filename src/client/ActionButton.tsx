import { useId, type ReactElement, type ReactNode } from "react";
import { ButtonTooltip } from "./ButtonTooltip";
import { ignoreHeldKey } from "./ignoreHeldKey";
import { useBesideWhilePointed } from "./useBesideWhilePointed";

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
  const { button, beside, show, hide } = useBesideWhilePointed();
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
        onKeyDown={ignoreHeldKey}
        onClick={whyNot === null ? onClick : undefined}
      >
        {children}
      </button>
      {whyNot === null ? null : <ButtonTooltip id={reasonId} text={whyNot} beside={beside} />}
    </>
  );
}
