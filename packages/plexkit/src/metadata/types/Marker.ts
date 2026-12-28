import * as v from "valibot";
import { schema } from "../../validations/schema.js";

const _markerSchema = v.object({
  MediaContainer: v.object({
    id: v.optional(v.number()),
    /** `intro`, `commercial`, `bookmark`, `resume` or `credit`. */
    type: v.optional(v.string()),
    /** In milliseconds. */
    startTimeOffset: v.optional(v.number()),
    endTimeOffset: v.optional(v.number()),
    title: v.optional(v.string()),
    color: v.optional(v.string())
  })
});

export interface Marker extends v.InferOutput<typeof _markerSchema> {}

/** A place in an item, such as an intro, the credits or someone's own bookmark. */
export const markerSchema = schema<Marker>(_markerSchema);
