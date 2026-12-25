import { useState, type ReactElement } from "react";
import { AccountField } from "./AccountField";
import { AccountForm } from "./AccountForm";
import styles from "./AccountPanel.module.css";
import panel from "./MaintenancePanel.module.css";
import type { MaintenanceRequests } from "./MaintenanceRequests";
import { MaintenanceSwitchCard } from "./MaintenanceSwitchCard";
import site from "./site.module.css";
import { testRoomFailureText } from "./testRoomFailureText";
import { useMaintenanceControl } from "./useMaintenanceControl";

type Props = {
  readonly requests: MaintenanceRequests;
};

export function MaintenancePanel({ requests }: Props): ReactElement {
  const [secret, setSecret] = useState("");
  const control = useMaintenanceControl(requests, secret);
  const { state, failure, isSending } = control;
  return (
    <article className={`${site["panel"] ?? ""} ${panel["panel"] ?? ""}`}>
      <h1 className={site["title"]}>Maintenance</h1>
      <p className={site["text"]}>
        For the people who run the site. During maintenance every page shows a message, and nobody
        can play or log in.
      </p>
      {failure === null ? null : (
        <p className={styles["notice"]} role="alert">
          {testRoomFailureText(failure)}
        </p>
      )}
      <AccountForm
        submitText={state === null ? "Show the state" : "Show the state again"}
        isSending={isSending}
        onSubmit={() => void control.showState()}
      >
        <AccountField
          label="The site's secret"
          type="password"
          autoComplete="off"
          value={secret}
          onChange={setSecret}
        />
      </AccountForm>
      {state === null ? null : <MaintenanceSwitchCard state={state} control={control} />}
    </article>
  );
}
