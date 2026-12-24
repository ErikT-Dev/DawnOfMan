import { parseSiteListMessage } from "../../src/shared/parseSiteListMessage.ts";
import type { SiteListMessage } from "../../src/shared/SiteListMessage.ts";

export type SiteListOfType<T extends SiteListMessage["type"]> = Extract<
  SiteListMessage,
  { readonly type: T }
>;

function isOfType<T extends SiteListMessage["type"]>(
  message: SiteListMessage,
  type: T,
): message is SiteListOfType<T> {
  return message.type === type;
}

export function latestListIn<T extends SiteListMessage["type"]>(
  messages: ReadonlyArray<string>,
  type: T,
): SiteListOfType<T> | null {
  const lists = messages.flatMap((text) => {
    const message = parseSiteListMessage(text);
    if (!message.ok) {
      throw new Error(`a list of the site is unreadable: ${message.error}`);
    }
    return isOfType(message.value, type) ? [message.value] : [];
  });
  return lists.at(-1) ?? null;
}
