import * as v from "valibot";
import type { HumanCheckSettings } from "../shared/HumanCheckSettings";

type SettingsFetch = (url: string) => Promise<{ readonly json: () => Promise<unknown> }>;

const HUMAN_CHECK_SETTINGS_URL = "/api/human-check";

const SETTINGS_SCHEMA = v.object({ siteKey: v.string(), scriptUrl: v.string() });

export function createHumanCheckSettingsReader(
  fetchSettings: SettingsFetch,
): () => Promise<HumanCheckSettings | null> {
  let known: HumanCheckSettings | null = null;
  return async () => {
    if (known === null) {
      try {
        const answer = await fetchSettings(HUMAN_CHECK_SETTINGS_URL);
        known = v.parse(SETTINGS_SCHEMA, await answer.json());
      } catch {
        return null;
      }
    }
    return known;
  };
}
