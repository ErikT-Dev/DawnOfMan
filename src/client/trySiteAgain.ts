import type { SiteStatus } from "../hosts/SiteStatus";
import type { SiteStore } from "./SiteStore";

export async function trySiteAgain(store: SiteStore): Promise<SiteStatus> {
  await store.refresh();
  const { failure, isUnderMaintenance } = store.getState();
  if (failure === "unreachable") {
    return "unreachable";
  }
  return isUnderMaintenance ? "closed" : "open";
}
