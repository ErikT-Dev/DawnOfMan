import * as v from "valibot";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { GameHostEvent } from "../shared/GameHostEvent";
import { PROTOCOL_VERSION } from "../shared/PROTOCOL_VERSION";
import { SESSION_TOKEN_ENTRY } from "../shared/SESSION_TOKEN_ENTRY";
import { openRemoteGameHost } from "./openRemoteGameHost";
import { sampleView } from "./testing/sampleView";

class BrowserSocketDouble extends EventTarget {
  static readonly made: Array<BrowserSocketDouble> = [];
  readonly url: string;
  readonly protocols: ReadonlyArray<string>;
  readonly sent: Array<string> = [];
  isClosed = false;

  constructor(url: string, protocols: ReadonlyArray<string>) {
    super();
    this.url = url;
    this.protocols = protocols;
    BrowserSocketDouble.made.push(this);
  }

  send(text: string): void {
    this.sent.push(text);
  }

  close(): void {
    this.isClosed = true;
  }
}

function latestSocket(): BrowserSocketDouble {
  const socket = BrowserSocketDouble.made.at(-1);
  if (socket === undefined) {
    throw new Error("No WebSocket was made.");
  }
  return socket;
}

describe("openRemoteGameHost", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
    BrowserSocketDouble.made.splice(0);
  });

  it("connects the browser to the room of the code on the page's own site", () => {
    vi.stubGlobal("WebSocket", BrowserSocketDouble);
    vi.useFakeTimers();
    const host = openRemoteGameHost("ABC234", v.parse(SESSION_TOKEN_ENTRY, "token-one"));
    const events: Array<GameHostEvent> = [];
    host.subscribe((event) => {
      events.push(event);
    });
    const socket = latestSocket();
    expect(socket.url).toBe(`ws://${window.location.host}/api/rooms/ABC234/connect`);
    expect(socket.protocols).toEqual(["dawn-of-man", "token-one"]);
    socket.dispatchEvent(new Event("open"));
    const view = {
      type: "view",
      protocolVersion: PROTOCOL_VERSION,
      serverTime: 0,
      view: sampleView(1),
    };
    socket.dispatchEvent(new MessageEvent("message", { data: JSON.stringify(view) }));
    socket.dispatchEvent(new MessageEvent("message", { data: new ArrayBuffer(1) }));
    host.sendIntent({ type: "end_turn" });
    expect(socket.sent).toHaveLength(1);
    socket.dispatchEvent(new Event("close"));
    vi.advanceTimersByTime(1_000);
    expect(BrowserSocketDouble.made).toHaveLength(2);
    host.close();
    expect(latestSocket().isClosed).toBe(true);
    expect(events.filter(({ type }) => type === "view")).toHaveLength(1);
  });
});
