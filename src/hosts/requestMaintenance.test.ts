import { describe, expect, it } from "vitest";
import type { MaintenanceAnswer } from "./MaintenanceAnswer";
import { requestMaintenance } from "./requestMaintenance";

const STATE = {
  isUnderMaintenance: true,
  inProgress: 2,
  testMatchesInProgress: 1,
  openRooms: 4,
};

async function answerTo(status: number, text: string): Promise<MaintenanceAnswer> {
  return requestMaintenance(
    async () =>
      Promise.resolve({ ok: status === 200, status, text: async () => Promise.resolve(text) }),
    "s",
    null,
  );
}

describe("requestMaintenance", () => {
  it("asks for the state or switches it, with the secret in the header only", async () => {
    const sent: Array<unknown> = [];
    for (const wanted of [null, { isUnderMaintenance: true }]) {
      await requestMaintenance(
        async (url, init) => {
          sent.push({ url, ...init });
          return Promise.reject(new Error("offline"));
        },
        "s",
        wanted,
      );
    }
    const headers = { Authorization: "Bearer s" };
    expect(sent).toEqual([
      { url: "/site/maintenance", method: "GET", headers },
      {
        url: "/site/maintenance",
        method: "POST",
        headers,
        body: JSON.stringify({ isUnderMaintenance: true }),
      },
    ]);
  });

  it("gives the state, or says why there is none", async () => {
    expect(await answerTo(200, JSON.stringify(STATE))).toEqual({ ok: true, value: STATE });
    expect(await answerTo(404, "Not found")).toEqual({ ok: false, error: "wrong_secret" });
    expect(await answerTo(500, "broken")).toEqual({ ok: false, error: "unreachable" });
    expect(
      await requestMaintenance(async () => Promise.reject(new Error("offline")), "s", null),
    ).toEqual({ ok: false, error: "unreachable" });
  });
});
