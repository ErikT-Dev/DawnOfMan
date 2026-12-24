import * as v from "valibot";

export const CHAT_SCHEMA = v.array(v.object({ from: v.string(), text: v.string() }));
