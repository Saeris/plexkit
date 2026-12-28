import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _historyItemSchema = v.object({
  /** Which entry it is, as a path. */
  historyKey: v.optional(v.string()),
  /** Not there any more once the item was deleted. */
  ratingKey: v.optional(v.string()),
  key: v.optional(v.string()),
  librarySectionID: v.optional(v.string()),
  title: v.optional(v.string()),
  type: v.optional(v.string()),
  thumb: v.optional(v.string()),
  originallyAvailableAt: v.optional(v.string()),
  /** In seconds. */
  viewedAt: v.optional(v.number()),
  accountID: v.optional(v.number()),
  deviceID: v.optional(v.number())
});

export interface HistoryItem extends v.InferOutput<typeof _historyItemSchema> {}

/** Something that someone has played. */
export const historyItemSchema = schema<HistoryItem>(_historyItemSchema);

const _historySchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Metadata: v.optional(v.array(historyItemSchema))
  })
});

export interface History extends v.InferOutput<typeof _historySchema> {}

export const historySchema = schema<History>(_historySchema);
