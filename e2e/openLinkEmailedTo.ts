import type { APIRequestContext, Page } from "@playwright/test";
import { linkEmailedTo } from "./linkEmailedTo";
import { openLink } from "./openLink";

export async function openLinkEmailedTo(
  page: Page,
  request: APIRequestContext,
  emailed: Parameters<typeof linkEmailedTo>[1],
): Promise<void> {
  await openLink(page, await linkEmailedTo(request, emailed));
}
