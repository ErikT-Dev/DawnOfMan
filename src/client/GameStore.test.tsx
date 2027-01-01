import { act, renderHook } from "@testing-library/react";
import * as v from "valibot";
import { describe, expect, it } from "vitest";
import { sampleRoom } from "../hosts/testing/sampleRoom";
import { sampleView } from "../hosts/testing/sampleView";
import { ACTION_ID_SCHEMA } from "../shared/ACTION_ID_SCHEMA";
import type { ActionId } from "../shared/ActionId";
import type { GameHost } from "../shared/GameHost";
import type { GameHostEvent } from "../shared/GameHostEvent";
import type { GameHostListener } from "../shared/GameHostListener";
import { GameStore } from "./GameStore";
import { useGameStoreState } from "./useGameStoreState";

const MOVE = { type: "move", from: "0,0", to: "1,0" } as const;

class ScriptedHost implements GameHost {
  readonly listeners: Array<GameHostListener> = [];
  sentCount = 0;

  sendIntent(): ActionId {
    this.sentCount += 1;
    return v.parse(ACTION_ID_SCHEMA, `action-${this.sentCount}`);
  }

  sendRematchIntent(): ActionId {
    return this.sendIntent();
  }

  sendChatIntent(): ActionId {
    return this.sendIntent();
  }

  requestResync(): void {
    this.sentCount += 0;
  }

  subscribe(listener: GameHostListener): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners.splice(this.listeners.indexOf(listener), 1);
    };
  }

  close(): void {
    this.listeners.splice(0);
  }

  tell(event: GameHostEvent): void {
    for (const listener of this.listeners) {
      listener(event);
    }
  }
}

function actionId(text: string): ActionId {
  return v.parse(ACTION_ID_SCHEMA, text);
}

describe("GameStore", () => {
  it("keeps the latest view and connection status from the host", () => {
    const host = new ScriptedHost();
    const store = new GameStore(host);
    expect(store.getState()).toEqual({
      view: null,
      connection: "connecting",
      pending: [],
      isViewAwaited: false,
      acceptedOrder: null,
      rejection: null,
      rematch: { sending: null, isAsked: false, isCalledOff: false },
      clockOffsetMs: 0,
      matchNumber: 1,
    });
    host.tell({ type: "connection", status: "connected" });
    host.tell({ type: "view", view: sampleView(2), serverTime: 0 });
    expect(store.getState()).toEqual(
      expect.objectContaining({ view: sampleView(2), connection: "connected" }),
    );
  });

  it("keeps how far the server's clock is ahead of this browser's clock at each view", () => {
    const host = new ScriptedHost();
    let browserTime = 1_000;
    const store = new GameStore(host, () => browserTime);
    host.tell({ type: "view", view: sampleView(2), serverTime: 4_000 });
    expect(store.getState().clockOffsetMs).toBe(3_000);
    browserTime = 10_000;
    host.tell({ type: "view", view: sampleView(2), serverTime: 9_500 });
    expect(store.getState().clockOffsetMs).toBe(-500);
  });

  it("marks a sent intent pending until the host says it was accepted", () => {
    const host = new ScriptedHost();
    const store = new GameStore(host);
    store.sendIntent(MOVE);
    store.sendIntent({ type: "end_turn" });
    expect(store.getState().pending).toEqual([
      { actionId: actionId("action-1"), intent: MOVE, stateVersion: null },
      { actionId: actionId("action-2"), intent: { type: "end_turn" }, stateVersion: null },
    ]);
    host.tell({ type: "accepted", actionId: actionId("action-1") });
    expect(store.getState().pending).toEqual([
      { actionId: actionId("action-2"), intent: { type: "end_turn" }, stateVersion: null },
    ]);
  });

  it("keeps an accepted order of the tribe until the view that holds it arrives", () => {
    const host = new ScriptedHost();
    const store = new GameStore(host);
    host.tell({ type: "view", view: sampleView(1), serverTime: 0 });
    store.sendIntent({ type: "change_order", order: [2, 1] });
    expect(store.getState().acceptedOrder).toBeNull();
    host.tell({ type: "accepted", actionId: actionId("action-1") });
    expect(store.getState()).toMatchObject({ pending: [], acceptedOrder: [2, 1] });
    host.tell({ type: "view", view: sampleView(2), serverTime: 0 });
    expect(store.getState().acceptedOrder).toBeNull();
  });

  it("rolls a rejected intent back and keeps its reason to show until dismissed", () => {
    const host = new ScriptedHost();
    const store = new GameStore(host);
    store.sendIntent(MOVE);
    host.tell({ type: "rejected", actionId: actionId("action-1"), reason: "hex_occupied" });
    expect(store.getState().pending).toEqual([]);
    expect(store.getState().rejection).toEqual({ reason: "hex_occupied", intent: MOVE });
    host.tell({ type: "rejected", actionId: null, reason: "malformed_message" });
    expect(store.getState().rejection).toEqual({ reason: "malformed_message", intent: null });
    store.dismissRejection();
    expect(store.getState().rejection).toBeNull();
  });

  it("starts afresh with the lower state version of a rematch, and only then", () => {
    const host = new ScriptedHost();
    const store = new GameStore(host);
    host.tell({ type: "view", view: sampleView(8), serverTime: 0 });
    host.tell({ type: "view", view: { ...sampleView(9), winners: [1] }, serverTime: 0 });
    store.sendIntent(MOVE);
    expect(store.getState()).toMatchObject({ matchNumber: 1, pending: [{ intent: MOVE }] });
    host.tell({ type: "view", view: sampleView(1), serverTime: 0 });
    expect(store.getState()).toMatchObject({ matchNumber: 1, view: { stateVersion: 9 } });
    host.tell({ type: "view", view: sampleView(2), serverTime: 0 });
    host.tell({ type: "room", room: sampleRoom("running") });
    expect(store.getState()).toMatchObject({
      matchNumber: 2,
      pending: [],
      view: { stateVersion: 2 },
    });
  });

  it("waits for the seats of a rematch again after a lost connection", () => {
    const host = new ScriptedHost();
    const store = new GameStore(host);
    host.tell({ type: "view", view: { ...sampleView(9), winners: [1] }, serverTime: 0 });
    host.tell({ type: "view", view: sampleView(1), serverTime: 0 });
    host.tell({ type: "connection", status: "reconnecting" });
    host.tell({ type: "room", room: sampleRoom("running") });
    expect(store.getState()).toMatchObject({ matchNumber: 1, view: { stateVersion: 9 } });
    host.tell({ type: "view", view: sampleView(1), serverTime: 0 });
    host.tell({ type: "room", room: sampleRoom("running") });
    expect(store.getState()).toMatchObject({ matchNumber: 2, view: { stateVersion: 1 } });
  });

  it("knows a rematch step is on its way until it is answered or the connection is lost", () => {
    const host = new ScriptedHost();
    const store = new GameStore(host);
    store.sendRematch({ type: "ask_rematch" });
    expect(store.getState().rematch.sending).toBe("action-1");
    host.tell({ type: "accepted", actionId: actionId("action-1") });
    expect(store.getState().rematch.sending).toBeNull();
    store.sendRematch({ type: "ask_rematch" });
    host.tell({ type: "connection", status: "reconnecting" });
    expect(store.getState().rematch.sending).toBeNull();
  });

  it("renders a component again with each change", () => {
    const host = new ScriptedHost();
    const store = new GameStore(host);
    const { result, unmount } = renderHook(() => useGameStoreState(store));
    expect(result.current.view).toBeNull();
    act(() => {
      host.tell({ type: "view", view: sampleView(5), serverTime: 0 });
    });
    expect(result.current.view?.stateVersion).toBe(5);
    act(() => {
      host.tell({ type: "connection", status: "outdated" });
    });
    expect(result.current.connection).toBe("outdated");
    unmount();
  });
});
