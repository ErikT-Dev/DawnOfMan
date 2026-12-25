import * as v from "valibot";
import { ACCOUNT_ID_SCHEMA } from "../shared/ACCOUNT_ID_SCHEMA";
import type { ConnectionAttachment } from "./ConnectionAttachment";
import { SESSION_TOKEN_SCHEMA } from "./SESSION_TOKEN_SCHEMA";

export const CONNECTION_ATTACHMENT_SCHEMA: v.GenericSchema<unknown, ConnectionAttachment> =
  v.object({
    account: ACCOUNT_ID_SCHEMA,
    token: SESSION_TOKEN_SCHEMA,
    hasMaintenancePass: v.optional(v.boolean(), false),
    rejectedAt: v.optional(v.array(v.number()), []),
    mutedAt: v.optional(v.nullable(v.number()), null),
    rematchAskedAt: v.optional(v.nullable(v.number()), null),
  });
