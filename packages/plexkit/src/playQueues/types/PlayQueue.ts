import * as v from "valibot";
import { metadataItemEntries } from "../../metadata/types/MetadataItem.js";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _playQueueItemSchema = v.object({
  ...metadataItemEntries,
  /** What to move or remove it with. A queue can have the same item more than once. */
  playQueueItemID: v.optional(v.number())
});

export interface PlayQueueItem extends v.InferOutput<
  typeof _playQueueItemSchema
> {}

export const playQueueItemSchema = schema<PlayQueueItem>(_playQueueItemSchema);

const _playQueueSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Metadata: v.optional(v.array(playQueueItemSchema)),
    /** What to ask for it with. */
    playQueueID: v.optional(v.number()),
    /** The `playQueueItemID` of what's playing. */
    playQueueSelectedItemID: v.optional(v.number()),
    playQueueSelectedItemOffset: v.optional(v.number()),
    playQueueSelectedMetadataItemID: v.optional(
      v.union([v.number(), v.string()])
    ),
    playQueueShuffled: v.optional(v.boolean()),
    playQueueSourceURI: v.optional(v.string()),
    playQueueTotalCount: v.optional(v.number()),
    /** Goes up with every change, to tell whether to get it again. */
    playQueueVersion: v.optional(v.number()),
    /** After this one, what comes next was put there by the queue and not by someone. */
    playQueueLastAddedItemID: v.optional(v.union([v.number(), v.string()]))
  })
});

export interface PlayQueue extends v.InferOutput<typeof _playQueueSchema> {}

export const playQueueSchema = schema<PlayQueue>(_playQueueSchema);
