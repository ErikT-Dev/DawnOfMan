import { humanCheckSettingsOf } from "./humanCheckSettingsOf";
import { settingOf } from "./settingOf";

export function publicSettingsAt(pathname: string, env: object): object | null {
  switch (pathname) {
    case "/api/human-check":
      return humanCheckSettingsOf(env);
    case "/api/contact-address": {
      const address = settingOf(env, "CONTACT_ADDRESS");
      return address === null ? null : { address };
    }
    default:
      return null;
  }
}
