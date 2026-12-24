import type { ActionId } from "./ActionId";
import type { MessageEnvelope } from "./MessageEnvelope";
import type { RematchIntent } from "./RematchIntent";

export type RematchMessage = RematchIntent & MessageEnvelope & { readonly actionId: ActionId };
