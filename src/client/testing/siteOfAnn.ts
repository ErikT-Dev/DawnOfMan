import type { SiteIntent } from "../../shared/SiteIntent";
import type { SiteView } from "../../shared/SiteView";
import type { SiteAnswer } from "../SiteAnswer";
import { ANN_TOKEN, FakeSite } from "./FakeSite";

export function siteOfAnn(view: SiteView, answer: (intent: SiteIntent) => SiteAnswer): FakeSite {
  return new FakeSite(ANN_TOKEN, (intent) => {
    if (intent.type !== "open_site") {
      return answer(intent);
    }
    return intent.token === undefined
      ? FakeSite.visitor("Swift River Hunter")
      : FakeSite.view(view);
  });
}
