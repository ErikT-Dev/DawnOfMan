import * as v from "valibot";
import { SERVER_ACTION_ID_PREFIX } from "./SERVER_ACTION_ID_PREFIX";

export const CLIENT_ACTION_ID_SCHEMA = v.pipe(
  v.string(),
  v.minLength(1),
  v.check((actionId) => !actionId.startsWith(SERVER_ACTION_ID_PREFIX)),
  v.brand("ActionId"),
);
