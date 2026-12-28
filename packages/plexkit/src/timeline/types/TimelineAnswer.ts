import * as v from "valibot";
import { schema } from "../../validations/schema.js";

const _bandwidthSchema = v.object({
  time: v.optional(v.number()),
  /** In kbps. */
  bandwidth: v.optional(v.number()),
  resolution: v.optional(v.string())
});

export interface Bandwidth extends v.InferOutput<typeof _bandwidthSchema> {}

/** How fast something was sent from some point on. */
export const bandwidthSchema = schema<Bandwidth>(_bandwidthSchema);

const _bandwidthListSchema = v.object({
  Bandwidth: v.optional(v.array(bandwidthSchema))
});

export interface BandwidthList extends v.InferOutput<
  typeof _bandwidthListSchema
> {}

export const bandwidthListSchema = schema<BandwidthList>(_bandwidthListSchema);

const _timelineAnswerSchema = v.object({
  MediaContainer: v.object({
    size: v.optional(v.number()),
    /** There's one if the server wants it to stop. */
    terminationCode: v.optional(v.number()),
    /** Why, to show to whoever's watching. */
    terminationText: v.optional(v.string()),
    Bandwidths: v.optional(bandwidthListSchema)
  })
});

export interface TimelineAnswer extends v.InferOutput<
  typeof _timelineAnswerSchema
> {}

/** What the server has to say about something that's playing. */
export const timelineAnswerSchema = schema<TimelineAnswer>(
  _timelineAnswerSchema
);
