import * as v from "valibot";
import { SITE_STATUS_PATH } from "../shared/SITE_STATUS_PATH";
import type { SiteStatus } from "./SiteStatus";

type StatusFetch = (url: string) => Promise<{ readonly json: () => Promise<unknown> }>;

const STATUS_SCHEMA = v.object({ isUnderMaintenance: v.boolean() });

export async function readSiteStatus(fetchStatus: StatusFetch): Promise<SiteStatus> {
  try {
    const answer = await fetchStatus(SITE_STATUS_PATH);
    return v.parse(STATUS_SCHEMA, await answer.json()).isUnderMaintenance ? "closed" : "open";
  } catch {
    return "unreachable";
  }
}
