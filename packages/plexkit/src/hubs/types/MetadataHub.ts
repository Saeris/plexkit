import * as v from "valibot";
import { metadataItemSchema } from "../../metadata/types/MetadataItem.js";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

const _metadataHubSchema = v.object({
  /** What to ask for this one with. */
  hubIdentifier: v.optional(v.string()),
  /** Where all of it is. */
  key: v.optional(v.string()),
  /** Where exactly these items are, for a row that's shuffled each time. */
  hubKey: v.optional(v.string()),
  title: v.optional(v.string()),
  /** What kind of items are in it, or `mixed`. */
  type: v.optional(v.string()),
  subtype: v.optional(v.string()),
  context: v.optional(v.string()),
  size: v.optional(v.number()),
  totalSize: v.optional(v.number()),
  /** Whether there's more than came with it. */
  more: v.optional(v.boolean()),
  /** Whether it belongs on the home screen. */
  promoted: v.optional(v.boolean()),
  /** Whether it has something else in it each time. */
  random: v.optional(v.boolean()),
  /** A hint at how to show it, such as `hero` or `list`. */
  style: v.optional(v.string()),
  Metadata: v.optional(v.array(metadataItemSchema))
});

export interface MetadataHub extends v.InferOutput<typeof _metadataHubSchema> {}

/** What Plex calls a row of items, such as "Continue Watching" or "Recently Added". `Hub` is the short version, for searches. */
export const metadataHubSchema = schema<MetadataHub>(_metadataHubSchema);

const _metadataHubsSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    Hub: v.optional(v.array(metadataHubSchema))
  })
});

export interface MetadataHubs extends v.InferOutput<
  typeof _metadataHubsSchema
> {}

export const metadataHubsSchema = schema<MetadataHubs>(_metadataHubsSchema);
