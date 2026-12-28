import { describe, expect, it } from "vitest";
import type { MaintenanceFailure } from "../../src/hosts/MaintenanceFailure.ts";
import type { MaintenanceState } from "../../src/shared/MaintenanceState.ts";
import type { MaintenanceSwitch } from "../../src/shared/MaintenanceSwitch.ts";
import type { PushOutcome } from "./PushOutcome.ts";
import { release } from "./release.ts";

const ROOMS_PER_REQUEST = 20;

type Request = "read" | "on" | "off";

type Circumstances = {
  readonly isOnBefore?: boolean;
  readonly rooms?: number;
  readonly roomsThatStayOpen?: number;
  readonly failures?: Partial<Record<Request, MaintenanceFailure>>;
  readonly problem?: string;
  readonly pushOutcome?: PushOutcome;
  readonly stopAfterRequests?: number;
};

function requestFor(wanted: MaintenanceSwitch | null): Request {
  if (wanted === null) {
    return "read";
  }
  return wanted.isUnderMaintenance ? "on" : "off";
}

async function releaseWhen({
  isOnBefore = false,
  rooms = 0,
  roomsThatStayOpen = 0,
  failures = {},
  problem,
  pushOutcome = "pushed",
  stopAfterRequests = Infinity,
}: Circumstances): Promise<{
  readonly isReleased: boolean;
  readonly said: string;
  readonly done: ReadonlyArray<string>;
}> {
  const done: Array<string> = [];
  const said: Array<string> = [];
  let openRooms = rooms;
  let isUnderMaintenance = isOnBefore;

  function stateAfter(request: Request): MaintenanceState {
    if (request === "on") {
      openRooms = Math.max(roomsThatStayOpen, openRooms - ROOMS_PER_REQUEST);
    }
    isUnderMaintenance = request === "read" ? isUnderMaintenance : request === "on";
    return { isUnderMaintenance, inProgress: openRooms, testMatchesInProgress: 0, openRooms };
  }

  const isReleased = await release({
    say: (line) => {
      said.push(line);
    },
    findProblem: () => problem ?? null,
    askSite: async (wanted) => {
      const request = requestFor(wanted);
      done.push(request);
      const failure = failures[request];
      return Promise.resolve(
        failure === undefined
          ? { ok: true, value: stateAfter(request) }
          : { ok: false, error: failure },
      );
    },
    push: async () => {
      done.push("push");
      return Promise.resolve(pushOutcome);
    },
    isStopRequested: () => done.length >= stopAfterRequests,
  });
  return { isReleased, said: said.join("\n"), done };
}

describe("release", () => {
  it("closes every room in steps, then pushes and leaves maintenance to the deploy", async () => {
    const { isReleased, said, done } = await releaseWhen({ rooms: 45 });
    expect(isReleased).toBe(true);
    expect(done).toEqual(["read", "on", "on", "on", "push"]);
    expect(said).toContain("Closed 45 running matches");
  });

  it("leaves the site alone when something is wrong before the start", async () => {
    const withProblem = await releaseWhen({ problem: "a Deploy run has not finished" });
    expect(withProblem.done).toEqual([]);
    expect(withProblem.said).toContain("a Deploy run has not finished");
    for (const read of ["wrong_secret", "unreachable"] as const) {
      const { isReleased, done } = await releaseWhen({ failures: { read } });
      expect({ isReleased, done }).toEqual({ isReleased: false, done: ["read"] });
    }
  });

  it("switches maintenance off again when a room does not close", async () => {
    const { isReleased, said, done } = await releaseWhen({ rooms: 3, roomsThatStayOpen: 1 });
    expect(isReleased).toBe(false);
    expect(done).not.toContain("push");
    expect(done.at(-1)).toBe("off");
    expect(said).toContain("1 room does not close");
    expect(said).toContain("Maintenance is off");
  });

  it("switches off when the request to switch on gets no answer", async () => {
    const { done, said } = await releaseWhen({ failures: { on: "unreachable" } });
    expect(done).toEqual(["read", "on", "off"]);
    expect(said).toContain("Maintenance is off");
  });

  it("says that maintenance is still on when switching off fails too", async () => {
    const { isReleased, said } = await releaseWhen({
      failures: { on: "unreachable", off: "unreachable" },
    });
    expect(isReleased).toBe(false);
    expect(said).toContain("MAINTENANCE IS STILL ON");
    expect(said).toContain("npm run maintenance:off");
  });

  it("switches off when the push did not arrive", async () => {
    const { isReleased, done } = await releaseWhen({ pushOutcome: "not_pushed" });
    expect(isReleased).toBe(false);
    expect(done).toEqual(["read", "on", "push", "off"]);
  });

  it("leaves maintenance on when nobody knows whether the push arrived", async () => {
    const { isReleased, said, done } = await releaseWhen({ pushOutcome: "unknown" });
    expect(isReleased).toBe(false);
    expect(done.at(-1)).toBe("push");
    expect(said).toContain("MAINTENANCE IS STILL ON");
  });

  it("leaves maintenance on when an earlier failed deploy had left it on", async () => {
    const { said, done } = await releaseWhen({ isOnBefore: true, rooms: 1, roomsThatStayOpen: 1 });
    expect(done).not.toContain("off");
    expect(said).toContain("so it stays on");
  });

  it("stops by hand before the push and switches off", async () => {
    expect((await releaseWhen({ stopAfterRequests: 1 })).done).toEqual(["read"]);
    const whileClosing = await releaseWhen({ rooms: 45, stopAfterRequests: 2 });
    expect(whileClosing.done).toEqual(["read", "on", "off"]);
  });
});
