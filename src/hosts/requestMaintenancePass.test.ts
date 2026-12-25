import { describe, expect, it } from "vitest";
import type { MaintenanceFailure } from "./MaintenanceFailure";
import { requestMaintenancePass } from "./requestMaintenancePass";

async function failureFrom(status: number): Promise<MaintenanceFailure | null> {
  return requestMaintenancePass(
    async () =>
      Promise.resolve({ ok: status === 204, status, text: async () => Promise.resolve("") }),
    "s",
  );
}

describe("requestMaintenancePass", () => {
  it("sends the secret in the header only", async () => {
    const sent: Array<unknown> = [];
    await requestMaintenancePass(async (url, init) => {
      sent.push({ url, ...init });
      return Promise.reject(new Error("offline"));
    }, "s");
    expect(sent).toEqual([
      {
        url: "/site/maintenance-pass",
        method: "POST",
        headers: { Authorization: "Bearer s" },
      },
    ]);
  });

  it("says why this browser got no pass", async () => {
    expect(await failureFrom(204)).toBeNull();
    expect(await failureFrom(404)).toBe("wrong_secret");
    expect(await failureFrom(500)).toBe("unreachable");
    expect(
      await requestMaintenancePass(async () => Promise.reject(new Error("offline")), "s"),
    ).toBe("unreachable");
  });
});
