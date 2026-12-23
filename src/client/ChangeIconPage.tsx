import { useState, type ReactElement } from "react";
import { AccountForm } from "./AccountForm";
import { AccountPanel } from "./AccountPanel";
import styles from "./AccountSettings.module.css";
import { IconColourField } from "./IconColourField";
import { IconPictureChoice } from "./IconPictureChoice";
import type { OwnAccountPageProps } from "./OwnAccountPageProps";
import { PlayerIconImage } from "./PlayerIconImage";
import { returnToAccountSettings } from "./returnToAccountSettings";
import site from "./site.module.css";

export function ChangeIconPage({ steps, state, account }: OwnAccountPageProps): ReactElement {
  const [icon, setIcon] = useState(account.icon);
  async function change(): Promise<void> {
    if (await steps.changeIcon(icon)) {
      returnToAccountSettings();
    }
  }
  return (
    <AccountPanel title="Change icon" state={state} isPartOfSettings>
      <AccountForm
        submitText="Change icon"
        isSending={state.isSending}
        onSubmit={() => void change()}
      >
        <div className={styles["preview"]}>
          <PlayerIconImage icon={icon} size="large" />
          <IconColourField
            label="Picture colour"
            value={icon.color}
            onChange={(color) => {
              setIcon({ ...icon, color });
            }}
          />
          <IconColourField
            label="Background colour"
            value={icon.background}
            onChange={(background) => {
              setIcon({ ...icon, background });
            }}
          />
        </div>
        <IconPictureChoice
          icon={icon}
          onChoose={(picture) => {
            setIcon({ ...icon, picture });
          }}
        />
      </AccountForm>
      <p className={site["muted"]}>
        The two colours must differ clearly. A room or match you have joined goes on showing the
        icon you joined with.
      </p>
    </AccountPanel>
  );
}
