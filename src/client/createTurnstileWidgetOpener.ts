import type { HumanCheckSettings } from "../shared/HumanCheckSettings";
import type { HumanCheckAnswer } from "./HumanCheckAnswer";
import { loadTurnstile } from "./loadTurnstile";
import type { OpenHumanCheckWidget } from "./OpenHumanCheckWidget";

type SettingsReader = () => Promise<HumanCheckSettings | null>;

function widgetOptions(
  siteKey: string,
  onAnswer: (answer: HumanCheckAnswer) => void,
): Readonly<Record<string, unknown>> {
  function fail(): true {
    onAnswer({ kind: "failed" });
    return true;
  }
  return {
    sitekey: siteKey,
    theme: "dark",
    retry: "never",
    callback: (token: string) => {
      onAnswer({ kind: "passed", token });
    },
    "error-callback": fail,
    "unsupported-callback": fail,
  };
}

export function createTurnstileWidgetOpener(readSettings: SettingsReader): OpenHumanCheckWidget {
  return (place, onAnswer) => {
    let isClosed = false;
    let removeWidget: (() => void) | null = null;

    async function openWidget(): Promise<void> {
      const settings = await readSettings();
      const turnstile = settings === null ? null : await loadTurnstile(settings.scriptUrl);
      if (isClosed) {
        return;
      }
      if (settings === null || turnstile === null) {
        onAnswer({ kind: "failed" });
        return;
      }
      const widgetId = turnstile.render(place, widgetOptions(settings.siteKey, onAnswer));
      removeWidget = () => {
        turnstile.remove(widgetId);
      };
    }

    void openWidget();
    return () => {
      isClosed = true;
      removeWidget?.();
    };
  };
}
