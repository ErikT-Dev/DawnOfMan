import * as v from "valibot";

const FIELDS_SCHEMA = v.record(v.string(), v.unknown());

export const SITE_SCENARIO_SCHEMA = v.object({
  given: FIELDS_SCHEMA,
  when: v.array(v.union([v.string(), FIELDS_SCHEMA])),
  then: FIELDS_SCHEMA,
});
