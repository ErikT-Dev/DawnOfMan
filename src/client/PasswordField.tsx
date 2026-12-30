import { useState, type ReactElement } from "react";
import { AccountField } from "./AccountField";
import boxes from "./Boxes.module.css";
import styles from "./AccountPanel.module.css";

type Props = {
  readonly label: string;
  readonly isNew: boolean;
  readonly value: string;
  readonly onChange: (value: string) => void;
};

export function PasswordField({ label, isNew, value, onChange }: Props): ReactElement {
  const [isShown, setIsShown] = useState(false);
  return (
    <>
      <AccountField
        label={label}
        type={isShown ? "text" : "password"}
        autoComplete={isNew ? "new-password" : "current-password"}
        value={value}
        {...(isNew ? { hint: "8 to 64 characters." } : {})}
        onChange={onChange}
      />
      <label className={styles["showPassword"]}>
        <input
          className={boxes["tick"]}
          type="checkbox"
          checked={isShown}
          onChange={(event) => {
            setIsShown(event.target.checked);
          }}
        />
        Show the password
      </label>
    </>
  );
}
