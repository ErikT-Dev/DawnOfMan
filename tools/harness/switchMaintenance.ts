import * as v from "valibot";
import { MAINTENANCE_PATH } from "../../src/shared/MAINTENANCE_PATH.ts";
import { forgetRemovedPlayers } from "./forgetRemovedPlayers.ts";
import { SITE_ORIGIN } from "./SITE_ORIGIN.ts";
import { SITE_SECRET } from "./SITE_SECRET.ts";
import type { SiteContext } from "./SiteContext.ts";

const NOT_FOUND = 404;
const MOST_STEPS = 10;

const STATE_SCHEMA = v.object({ isUnderMaintenance: v.boolean(), openRooms: v.number() });

type State = v.InferOutput<typeof STATE_SCHEMA>;

async function requestState(
  { server }: SiteContext,
  hasSecret: boolean,
  isSwitchingOn: boolean | null,
): Promise<State | null> {
  const response = await server.fetch(`${SITE_ORIGIN}${MAINTENANCE_PATH}`, {
    headers: hasSecret ? { Authorization: `Bearer ${SITE_SECRET}` } : {},
    ...(isSwitchingOn === null
      ? {}
      : { method: "POST", body: JSON.stringify({ isUnderMaintenance: isSwitchingOn }) }),
  });
  return response.status === NOT_FOUND ? null : v.parse(STATE_SCHEMA, await response.json());
}

export async function switchMaintenance(
  context: SiteContext,
  hasSecret: boolean,
): Promise<string> {
  const before = await requestState(context, true, null);
  const isSwitchingOn = before?.isUnderMaintenance !== true;
  for (let step = 0; step < MOST_STEPS; step += 1) {
    const state = await requestState(context, hasSecret, isSwitchingOn);
    if (state === null) {
      return "address_not_found";
    }
    if (state.isUnderMaintenance !== isSwitchingOn) {
      throw new Error("the site did not switch maintenance");
    }
    if (!isSwitchingOn || state.openRooms === 0) {
      await forgetRemovedPlayers(context);
      return "maintenance_switched";
    }
  }
  throw new Error("switching maintenance on left rooms open");
}
