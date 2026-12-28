import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _activitySchema = v.object({
  uuid: v.optional(v.string()),
  type: v.optional(v.string()),
  title: v.optional(v.string()),
  subtitle: v.optional(v.string()),
  /** In percent, or `-1` if there's no telling. */
  progress: v.optional(v.number()),
  cancellable: v.optional(v.boolean()),
  userID: v.optional(v.number()),
  Context: v.optional(v.record(v.string(), v.unknown())),
  Response: v.optional(v.record(v.string(), v.unknown()))
});

export interface Activity extends v.InferOutput<typeof _activitySchema> {}

/** Something that the server is busy with. */
export const activitySchema = schema<Activity>(_activitySchema);

const _activitiesSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Activity: v.optional(v.array(activitySchema))
  })
});

export interface Activities extends v.InferOutput<typeof _activitiesSchema> {}

export const activitiesSchema = schema<Activities>(_activitiesSchema);
