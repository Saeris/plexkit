import * as v from "valibot";

/** What to set, by name. Something that's on or off can be a boolean. */
export const valuesSchema = v.record(
  v.string(),
  v.union([v.string(), v.number(), v.boolean()])
);

export type Values = v.InferOutput<typeof valuesSchema>;
