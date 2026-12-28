import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _levelSchema = v.object({
  /** In dB. */
  v: v.optional(v.number())
});

export interface Level extends v.InferOutput<typeof _levelSchema> {}

/** How loud it is for a tenth of a second. */
export const levelSchema = schema<Level>(_levelSchema);

const _levelsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Level: v.optional(v.array(levelSchema)),
    /** How many there are altogether. It's a number, sent as text. */
    totalSamples: v.optional(v.string())
  })
});

export interface Levels extends v.InferOutput<typeof _levelsSchema> {}

export const levelsSchema = schema<Levels>(_levelsSchema);
