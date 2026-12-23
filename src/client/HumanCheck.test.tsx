import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { HumanCheckSettings } from "../shared/HumanCheckSettings";
import { createTurnstileWidgetOpener } from "./createTurnstileWidgetOpener";
import { HumanCheck } from "./HumanCheck";
import { HumanCheckDesk } from "./HumanCheckDesk";

type RenderOptions = Readonly<Record<string, (value: string) => unknown>>;

const HEADING = { name: "Checking that you are a person" };
const SETTINGS: HumanCheckSettings = { siteKey: "key", scriptUrl: "https://check.test/api.js" };

class FakeTurnstile {
  readonly options: Array<RenderOptions> = [];
  readonly removed: Array<unknown> = [];

  readonly render = (place: HTMLElement, options: RenderOptions): string => {
    this.options.push(options);
    return `widget-${String(this.options.length)}`;
  };

  readonly remove = (id: unknown): void => {
    this.removed.push(id);
  };
}

function scriptElement(): HTMLScriptElement | null {
  return document.head.querySelector("script");
}

function openDesk(settings: HumanCheckSettings | null = SETTINGS): HumanCheckDesk {
  const desk = new HumanCheckDesk();
  const openWidget = createTurnstileWidgetOpener(async () => Promise.resolve(settings));
  render(<HumanCheck desk={desk} openWidget={openWidget} />);
  return desk;
}

function ask(desk: HumanCheckDesk): ReturnType<HumanCheckDesk["ask"]> {
  const answers: Array<ReturnType<HumanCheckDesk["ask"]>> = [];
  act(() => {
    answers.push(desk.ask());
  });
  const [answer] = answers;
  if (answer === undefined) {
    throw new Error("no human check was asked for");
  }
  return answer;
}

describe("HumanCheck", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    scriptElement()?.remove();
  });

  it("shows nothing and loads no script until a check is asked for", () => {
    openDesk();
    expect(screen.queryByRole("region", HEADING)).toBeNull();
    expect(scriptElement()).toBeNull();
  });

  it("loads the script, hands out a fresh token for each check and then closes", async () => {
    const turnstile = new FakeTurnstile();
    const desk = openDesk();
    const first = ask(desk);
    expect(screen.getByRole("region", HEADING).matches(":focus")).toBe(true);
    await waitFor(() => {
      expect(scriptElement()?.src).toBe(SETTINGS.scriptUrl);
    });
    vi.stubGlobal("turnstile", turnstile);
    scriptElement()?.dispatchEvent(new Event("load"));
    await waitFor(() => {
      expect(turnstile.options).toHaveLength(1);
    });
    act(() => {
      turnstile.options[0]?.["callback"]?.("token-1");
    });
    expect(await first).toEqual({ kind: "passed", token: "token-1" });
    expect(screen.queryByRole("region", HEADING)).toBeNull();
    expect(turnstile.removed).toEqual(["widget-1"]);

    const second = ask(desk);
    await waitFor(() => {
      expect(turnstile.options).toHaveLength(2);
    });
    act(() => {
      turnstile.options[1]?.["callback"]?.("token-2");
    });
    expect(await second).toEqual({ kind: "passed", token: "token-2" });
  });

  it("fails when the widget reports an error", async () => {
    const turnstile = new FakeTurnstile();
    vi.stubGlobal("turnstile", turnstile);
    const answer = ask(openDesk());
    await waitFor(() => {
      expect(turnstile.options).toHaveLength(1);
    });
    act(() => {
      turnstile.options[0]?.["error-callback"]?.("300010");
    });
    expect(await answer).toEqual({ kind: "failed" });
  });

  it("fails when the script cannot be loaded and tries it again the next time", async () => {
    const desk = openDesk();
    const answer = ask(desk);
    await waitFor(() => {
      expect(scriptElement()).not.toBeNull();
    });
    await act(async () => {
      scriptElement()?.dispatchEvent(new Event("error"));
      expect(await answer).toEqual({ kind: "failed" });
    });
    expect(scriptElement()).toBeNull();
    void ask(desk);
    await waitFor(() => {
      expect(scriptElement()).not.toBeNull();
    });
  });

  it("fails when the site gives no settings", async () => {
    const answer = ask(openDesk(null));
    await waitFor(() => {
      expect(screen.queryByRole("region", HEADING)).toBeNull();
    });
    expect(await answer).toEqual({ kind: "failed" });
  });

  it("is cancelled with its button", async () => {
    const answer = ask(openDesk());
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(await answer).toEqual({ kind: "cancelled" });
    expect(screen.queryByRole("region", HEADING)).toBeNull();
  });

  it("is cancelled when the player goes to another screen", async () => {
    const answer = ask(openDesk());
    fireEvent(window, new HashChangeEvent("hashchange"));
    expect(await answer).toEqual({ kind: "cancelled" });
    expect(screen.queryByRole("region", HEADING)).toBeNull();
  });
});
