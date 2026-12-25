import type { AccountId } from "../shared/AccountId";
import { attachmentOf } from "./attachmentOf";
import { isOpen } from "./isOpen";

export function connectedAccountsOf(
  connections: ReadonlyArray<WebSocket>,
  closing: WebSocket | null = null,
): ReadonlyArray<AccountId> {
  const open = connections.filter((connection) => connection !== closing && isOpen(connection));
  return [...new Set(open.map((connection) => attachmentOf(connection).account))];
}
