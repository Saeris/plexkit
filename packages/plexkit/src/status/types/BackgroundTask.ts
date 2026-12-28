import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _backgroundTaskSchema = v.object({
  key: v.optional(v.string()),
  type: v.optional(v.string()),
  title: v.optional(v.string()),
  thumb: v.optional(v.string()),
  ratingKey: v.optional(v.string()),
  generatorID: v.optional(v.number()),
  targetTagID: v.optional(v.number()),
  progress: v.optional(v.number()),
  /** `1` is as fast as it plays. */
  speed: v.optional(v.number()),
  /** In seconds. */
  remaining: v.optional(v.number()),
  size: v.optional(v.number())
});

export interface BackgroundTask extends v.InferOutput<
  typeof _backgroundTaskSchema
> {}

/** Something that the server converts in the background. */
export const backgroundTaskSchema = schema<BackgroundTask>(
  _backgroundTaskSchema
);

const _backgroundTasksSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    TranscodeJob: v.optional(v.array(backgroundTaskSchema))
  })
});

export interface BackgroundTasks extends v.InferOutput<
  typeof _backgroundTasksSchema
> {}

export const backgroundTasksSchema = schema<BackgroundTasks>(
  _backgroundTasksSchema
);
