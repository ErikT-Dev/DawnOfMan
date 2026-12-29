import type { ReactElement } from "react";
import buttons from "./Buttons.module.css";
import { StatText } from "./icons/StatText";

type Props = {
  readonly text: string;
};

const FROM_FIRST_AMOUNT = /[+−-]?\d.*$/u;

export function ButtonText({ text }: Props): ReactElement {
  const amounts = FROM_FIRST_AMOUNT.exec(text)?.[0] ?? "";
  const words = text.slice(0, text.length - amounts.length).trimEnd();
  return (
    <span>
      {words === "" ? null : <StatText text={words} tone="own-light" />}
      {words === "" || amounts === "" ? null : " "}
      {amounts === "" ? null : (
        <span className={buttons["figures"]}>
          <StatText text={amounts} tone="own-light" />
        </span>
      )}
    </span>
  );
}
