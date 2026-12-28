import * as v from "valibot";

/** What every list from a media server comes with. The list itself isn't there at all when there's nothing in it. */
export const containerEntries = {
  size: v.optional(v.number()),
  offset: v.optional(v.number()),
  /** How many there are altogether, if only some were asked for. */
  totalSize: v.optional(v.number())
};
