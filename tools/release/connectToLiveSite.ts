import { readFileSync } from "node:fs";
import { setTimeout as pause } from "node:timers/promises";
import * as v from "valibot";
import type { MaintenanceAnswer } from "../../src/hosts/MaintenanceAnswer.ts";
import { requestMaintenance } from "../../src/hosts/requestMaintenance.ts";
import type { MaintenanceSwitch } from "../../src/shared/MaintenanceSwitch.ts";
import type { Result } from "../../src/shared/Result.ts";
import { askUntilAnswered } from "./askUntilAnswered.ts";
import { readSiteSecret } from "./readSiteSecret.ts";
import { RELEASE_SETTINGS } from "./RELEASE_SETTINGS.ts";
import type { SiteRequest } from "./SiteRequest.ts";

const KIT_SETTINGS_SCHEMA = v.object({ liveUrl: v.pipe(v.string(), v.url()) });

export function connectToLiveSite(): Result<SiteRequest, string> {
  const secret = readSiteSecret();
  if (!secret.ok) {
    return secret;
  }
  const { value: siteSecret } = secret;
  const settings: unknown = JSON.parse(readFileSync("kit.json", "utf8"));
  const { liveUrl } = v.parse(KIT_SETTINGS_SCHEMA, settings);
  async function askOnce(wanted: MaintenanceSwitch | null): Promise<MaintenanceAnswer> {
    return requestMaintenance(
      async (path, request) =>
        fetch(new URL(path, liveUrl), {
          ...request,
          redirect: "error",
          signal: AbortSignal.timeout(RELEASE_SETTINGS.requestTimeoutMs),
        }),
      siteSecret,
      wanted,
    );
  }
  return {
    ok: true,
    value: askUntilAnswered(askOnce, async (milliseconds) => pause(milliseconds)),
  };
}
