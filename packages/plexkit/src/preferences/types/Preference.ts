import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _preferenceSchema = v.object({
  id: v.optional(v.string()),
  label: v.optional(v.string()),
  summary: v.optional(v.string()),
  /** `bool`, `int`, `text` or `double`. */
  type: v.optional(v.string()),
  /** What it is unless someone changes it. */
  default: v.optional(v.union([v.string(), v.number(), v.boolean()])),
  value: v.optional(v.union([v.string(), v.number(), v.boolean()])),
  /** Whether it isn't meant to be shown. */
  hidden: v.optional(v.boolean()),
  advanced: v.optional(v.boolean()),
  group: v.optional(v.string()),
  /** What it can be, if not everything goes: `value:name` entries with a `|` between them. */
  enumValues: v.optional(v.string())
});

export interface Preference extends v.InferOutput<typeof _preferenceSchema> {}

/** A setting of the server, of a library or of something else. */
export const preferenceSchema = schema<Preference>(_preferenceSchema);

const _preferencesSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Setting: v.optional(v.array(preferenceSchema))
  })
});

export interface Preferences extends v.InferOutput<typeof _preferencesSchema> {}

export const preferencesSchema = schema<Preferences>(_preferencesSchema);
