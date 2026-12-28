import type { SiteRequest } from "./SiteRequest.ts";
import { RELEASE_SETTINGS } from "./RELEASE_SETTINGS.ts";

export function askUntilAnswered(
  askOnce: SiteRequest,
  pause: (milliseconds: number) => Promise<void>,
): SiteRequest {
  return async (wanted) => {
    let answer = await askOnce(wanted);
    for (let attempt = 1; attempt < RELEASE_SETTINGS.requestAttempts; attempt += 1) {
      if (answer.ok || answer.error === "wrong_secret") {
        return answer;
      }
      await pause(RELEASE_SETTINGS.pauseBetweenAttemptsMs);
      answer = await askOnce(wanted);
    }
    return answer;
  };
}
