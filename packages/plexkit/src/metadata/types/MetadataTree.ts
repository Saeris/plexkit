import * as v from "valibot";
import { containerEntries } from "../../validations/container.js";
import { schema } from "../../validations/schema.js";

/** An item, and what's in it. */
export interface MetadataTreeItem {
  /** The same as the `ratingKey` of a `MetadataItem`, but as a number. */
  id?: number | undefined;
  guid?: string | undefined;
  title?: string | undefined;
  parentTitle?: string | undefined;
  index?: number | undefined;
  originallyAvailableAt?: string | undefined;
  /** In seconds. */
  addedAt?: number | undefined;
  /** In seconds. */
  refreshedAt?: number | undefined;
  /** The seasons of a show, the episodes of a season and so on. */
  MetadataItem?: MetadataTreeItem[] | undefined;
}

export const metadataTreeItemSchema = schema<MetadataTreeItem>(
  v.object({
    id: v.optional(v.number()),
    guid: v.optional(v.string()),
    title: v.optional(v.string()),
    parentTitle: v.optional(v.string()),
    index: v.optional(v.number()),
    originallyAvailableAt: v.optional(v.string()),
    addedAt: v.optional(v.number()),
    refreshedAt: v.optional(v.number()),
    MetadataItem: v.optional(
      v.array(
        v.lazy((): v.GenericSchema<MetadataTreeItem> => metadataTreeItemSchema)
      )
    )
  })
);

const _metadataTreeSchema = v.object({
  MediaContainer: v.object({
    ...containerEntries,
    MetadataItem: v.optional(v.array(metadataTreeItemSchema))
  })
});

export interface MetadataTree extends v.InferOutput<
  typeof _metadataTreeSchema
> {}

export const metadataTreeSchema = schema<MetadataTree>(_metadataTreeSchema);
