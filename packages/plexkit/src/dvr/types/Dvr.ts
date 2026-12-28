import * as v from "valibot";
import { tunerSchema } from "./Tuner.js";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _dvrSchema = v.object({
  /** What to ask for it with. */
  key: v.optional(v.string()),
  uuid: v.optional(v.string()),
  language: v.optional(v.string()),
  lineup: v.optional(v.string()),
  Device: v.optional(v.array(tunerSchema))
});

export interface Dvr extends v.InferOutput<typeof _dvrSchema> {}

/** One or more tuners, and where their TV guide comes from. */
export const dvrSchema = schema<Dvr>(_dvrSchema);

const _dvrsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    DVR: v.optional(v.array(dvrSchema)),
    /** Plex's docs describe `DVR`, and have this in their examples. */
    Dvr: v.optional(v.array(dvrSchema)),
    /** If it's there and isn't `0`, something went wrong. */
    status: v.optional(v.number()),
    /** What went wrong. */
    message: v.optional(v.string())
  })
});

export interface Dvrs extends v.InferOutput<typeof _dvrsSchema> {}

export const dvrsSchema = schema<Dvrs>(_dvrsSchema);
