import * as v from "valibot";
import { schema } from "../../validations/schema.js";

const _releaseSchema = v.object({
  key: v.optional(v.string()),
  version: v.optional(v.string()),
  added: v.optional(v.string()),
  fixed: v.optional(v.string()),
  /** `available`, `downloading`, `downloaded`, `installing`, `tonight`, `skipped`, `error`, `notify` or `done`. */
  state: v.optional(v.string()),
  /** Can have a token in it, so don't log it. */
  downloadURL: v.optional(v.string())
});

export interface Release extends v.InferOutput<typeof _releaseSchema> {}

/** A version of the server. */
export const releaseSchema = schema<Release>(_releaseSchema);

const _updateStatusSchema = v.object({
  MediaContainer: v.object({
    size: v.optional(v.number()),
    /** Whether the server can update itself. */
    canInstall: v.optional(v.boolean()),
    autoUpdateVersion: v.optional(v.number()),
    checkedAt: v.optional(v.number()),
    /** `0` if nothing went wrong. */
    status: v.optional(v.number()),
    /** Can have a token in it, so don't log it. */
    downloadURL: v.optional(v.string()),
    Release: v.optional(v.array(releaseSchema))
  })
});

export interface UpdateStatus extends v.InferOutput<
  typeof _updateStatusSchema
> {}

/** Whether there's a newer version of the server. */
export const updateStatusSchema = schema<UpdateStatus>(_updateStatusSchema);
