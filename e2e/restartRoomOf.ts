import { expect, type APIRequestContext, type Page } from "@playwright/test";
import { readSiteSecret } from "./readSiteSecret";

export async function restartRoomOf(
  code: string,
  connected: ReadonlyArray<Page>,
  request: APIRequestContext,
): Promise<void> {
  const reconnections = connected.map(async (page) => page.waitForEvent("websocket"));
  const response = await request.post(`/site/room-codes/${code}/restart`, {
    headers: { Authorization: `Bearer ${readSiteSecret()}` },
  });
  expect(response.status()).toBe(204);
  await Promise.all(reconnections);
}
