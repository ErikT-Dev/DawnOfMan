import { useEffect, useState, type ReactElement, type ReactNode } from "react";
import type { SiteStatus } from "../hosts/SiteStatus";
import { MaintenanceMessage } from "./MaintenanceMessage";
import styles from "./SiteScreens.module.css";

type Props = {
  readonly readStatus: () => Promise<SiteStatus>;
  readonly children: ReactNode;
};

type Shown = "opening" | "page" | "maintenance";

export function PageOutsideMaintenance({ readStatus, children }: Props): ReactElement {
  const [shown, setShown] = useState<Shown>("opening");
  useEffect(() => {
    async function openPage(): Promise<void> {
      setShown((await readStatus()) === "closed" ? "maintenance" : "page");
    }
    void openPage();
  }, [readStatus]);
  async function tryAgain(): Promise<SiteStatus> {
    const status = await readStatus();
    if (status === "open") {
      setShown("page");
    }
    return status;
  }
  switch (shown) {
    case "opening":
      return <p className={styles["opening"]}>Opening.</p>;
    case "maintenance":
      return <MaintenanceMessage onTryAgain={tryAgain} />;
    case "page":
      return <>{children}</>;
    default: {
      const unhandled: never = shown;
      throw new Error(`Unhandled page state ${String(unhandled)}`);
    }
  }
}
