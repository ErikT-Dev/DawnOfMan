import type { MaintenanceFailure } from "../../src/hosts/MaintenanceFailure.ts";

export function siteFailureText(failure: MaintenanceFailure): string {
  switch (failure) {
    case "wrong_secret":
      return "the live site refuses this secret (404): it is not the site's own.";
    case "unreachable":
      return "the live site did not give a usable answer.";
  }
}
